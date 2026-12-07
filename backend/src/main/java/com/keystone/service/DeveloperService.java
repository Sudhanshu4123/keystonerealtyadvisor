package com.keystone.service;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.keystone.dto.request.DeveloperRequest;
import com.keystone.dto.response.DeveloperResponse;
import com.keystone.dto.response.ProjectSummaryResponse;
import com.keystone.entity.Developer;
import com.keystone.entity.Project;
import com.keystone.entity.ProjectStatus;
import com.keystone.exception.BadRequestException;
import com.keystone.exception.ResourceNotFoundException;
import com.keystone.mapper.ProjectMapper;
import com.keystone.repository.DeveloperRepository;
import com.keystone.repository.ProjectRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;

import java.text.Normalizer;
import java.util.*;
import java.util.regex.Pattern;
import java.util.stream.Collectors;

@Service
public class DeveloperService {

    private static final Pattern NONLATIN = Pattern.compile("[^\\w-]");
    private static final Pattern WHITESPACE = Pattern.compile("[\\s]");

    private static final List<ProjectStatus> PUBLIC_PROJECT_STATUSES = List.of(
            ProjectStatus.PUBLISHED,
            ProjectStatus.NEW_LAUNCH,
            ProjectStatus.UNDER_CONSTRUCTION,
            ProjectStatus.READY_TO_MOVE,
            ProjectStatus.COMPLETED,
            ProjectStatus.SOLD_OUT
    );

    private final DeveloperRepository developerRepository;
    private final ProjectRepository projectRepository;
    private final ProjectMapper projectMapper;
    private final FileStorageService fileStorageService;
    private final ObjectMapper objectMapper;

    public DeveloperService(DeveloperRepository developerRepository,
                            ProjectRepository projectRepository,
                            ProjectMapper projectMapper,
                            FileStorageService fileStorageService,
                            ObjectMapper objectMapper) {
        this.developerRepository = developerRepository;
        this.projectRepository = projectRepository;
        this.projectMapper = projectMapper;
        this.fileStorageService = fileStorageService;
        this.objectMapper = objectMapper;
    }

    public String generateSlug(String input) {
        if (input == null) return "";
        String nowhitespace = WHITESPACE.matcher(input.trim()).replaceAll("-");
        String normalized = Normalizer.normalize(nowhitespace, Normalizer.Form.NFD);
        String slug = NONLATIN.matcher(normalized).replaceAll("");
        return slug.toLowerCase(Locale.ENGLISH).replaceAll("-+", "-").replaceAll("^-|-$", "");
    }

    @Transactional(readOnly = true)
    public List<DeveloperResponse> getPublicDevelopers() {
        List<Developer> devs = developerRepository.findByIsActiveTrueOrderByDisplayOrderAscNameAsc();
        Map<Long, Long> projectCounts = getPublicProjectCountMap();
        return devs.stream()
                .map(dev -> toResponse(dev, projectCounts.getOrDefault(dev.getId(), 0L), false))
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public DeveloperResponse getPublicDeveloperBySlug(String slugOrAlias) {
        Developer dev = findBySlugOrAlias(slugOrAlias, true);
        long count = projectRepository.findByDeveloperIdOrderByCreatedAtDesc(dev.getId()).stream()
                .filter(p -> PUBLIC_PROJECT_STATUSES.contains(p.getStatus()))
                .count();
        return toResponse(dev, count, true);
    }

    @Transactional(readOnly = true)
    public List<DeveloperResponse> getAdminDevelopers() {
        List<Developer> devs = developerRepository.findAllByOrderByDisplayOrderAscNameAsc();
        Map<Long, Long> projectCounts = getProjectCountMap();
        return devs.stream()
                .map(dev -> toResponse(dev, projectCounts.getOrDefault(dev.getId(), 0L), false))
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public DeveloperResponse getAdminDeveloperById(Long id) {
        Developer dev = developerRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Developer not found with id: " + id));
        long count = projectRepository.findByDeveloperIdOrderByCreatedAtDesc(dev.getId()).size();
        return toResponse(dev, count, false);
    }

    @Transactional
    public DeveloperResponse createDeveloper(DeveloperRequest request) {
        Developer dev = new Developer();
        String baseSlug = StringUtils.hasText(request.getSlug())
                ? generateSlug(request.getSlug())
                : generateSlug(request.getName());
        if (baseSlug.isEmpty()) baseSlug = "developer";

        String uniqueSlug = baseSlug;
        int counter = 1;
        while (developerRepository.existsBySlug(uniqueSlug)) {
            uniqueSlug = baseSlug + "-" + counter++;
        }
        dev.setSlug(uniqueSlug);
        applyRequest(dev, request);

        Developer saved = developerRepository.save(dev);
        linkMatchingProjects(saved);
        return toResponse(saved, 0L, false);
    }

    @Transactional
    public DeveloperResponse updateDeveloper(Long id, DeveloperRequest request) {
        Developer dev = developerRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Developer not found with id: " + id));

        if (StringUtils.hasText(request.getSlug())) {
            String candidateSlug = generateSlug(request.getSlug());
            developerRepository.findBySlug(candidateSlug).ifPresent(existing -> {
                if (!existing.getId().equals(id)) {
                    throw new BadRequestException("Developer slug '" + candidateSlug + "' already exists.");
                }
            });
            if (!candidateSlug.isEmpty()) {
                dev.setSlug(candidateSlug);
            }
        }

        applyRequest(dev, request);
        Developer saved = developerRepository.save(dev);
        linkMatchingProjects(saved);
        long count = projectRepository.findByDeveloperIdOrderByCreatedAtDesc(saved.getId()).size();
        return toResponse(saved, count, false);
    }

    @Transactional
    public DeveloperResponse uploadLogo(Long id, MultipartFile file) {
        Developer dev = developerRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Developer not found with id: " + id));
        String fileUrl = fileStorageService.storeFile(file, "developers");
        dev.setLogoUrl(fileUrl);
        Developer saved = developerRepository.save(dev);
        long count = projectRepository.findByDeveloperIdOrderByCreatedAtDesc(saved.getId()).size();
        return toResponse(saved, count, false);
    }

    @Transactional
    public void deleteDeveloper(Long id) {
        Developer dev = developerRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Developer not found with id: " + id));

        List<Project> linkedProjects = projectRepository.findByDeveloperIdOrderByCreatedAtDesc(id);
        for (Project project : linkedProjects) {
            project.setDeveloper(null);
        }
        if (!linkedProjects.isEmpty()) {
            projectRepository.saveAll(linkedProjects);
        }
        developerRepository.delete(dev);
    }

    @Transactional
    public List<DeveloperResponse> seedDefaultDevelopers(List<DeveloperRequest> incoming) {
        List<DeveloperRequest> items = (incoming != null && !incoming.isEmpty())
                ? incoming
                : buildCoreSeedDefaults();

        int order = 1;
        for (DeveloperRequest req : items) {
            if (req == null || !StringUtils.hasText(req.getName())) continue;
            String slug = StringUtils.hasText(req.getSlug()) ? generateSlug(req.getSlug()) : generateSlug(req.getName());
            if (!StringUtils.hasText(slug)) continue;
            Optional<Developer> existingOpt = developerRepository.findBySlug(slug);
            Developer dev = existingOpt.orElseGet(Developer::new);
            dev.setSlug(slug);
            if (req.getDisplayOrder() == null || req.getDisplayOrder() == 0) {
                req.setDisplayOrder(order);
            }
            applyRequest(dev, req);
            Developer saved = developerRepository.save(dev);
            linkMatchingProjects(saved);
            order++;
        }

        return getAdminDevelopers();
    }

    @Transactional
    public void ensureSeededIfEmpty() {
        if (developerRepository.count() == 0) {
            seedDefaultDevelopers(null);
        }
    }

    private Developer findBySlugOrAlias(String slugOrAlias, boolean activeOnly) {
        if (!StringUtils.hasText(slugOrAlias)) {
            throw new ResourceNotFoundException("Developer not found");
        }
        String clean = slugOrAlias.trim().toLowerCase(Locale.ENGLISH);
        Optional<Developer> direct = developerRepository.findBySlug(clean);
        if (direct.isPresent() && (!activeOnly || Boolean.TRUE.equals(direct.get().getIsActive()))) {
            return direct.get();
        }
        List<Developer> candidates = activeOnly
                ? developerRepository.findByIsActiveTrueOrderByDisplayOrderAscNameAsc()
                : developerRepository.findAllByOrderByDisplayOrderAscNameAsc();
        for (Developer dev : candidates) {
            List<String> aliases = parseJsonList(dev.getAliasesJson(), new TypeReference<>() {});
            boolean matchedAlias = aliases.stream().anyMatch(a -> a != null && a.equalsIgnoreCase(clean));
            boolean matchedShort = dev.getShortName() != null && generateSlug(dev.getShortName()).equalsIgnoreCase(clean);
            if (matchedAlias || matchedShort) {
                return dev;
            }
        }
        throw new ResourceNotFoundException("Developer not found with slug: " + slugOrAlias);
    }

    private Map<Long, Long> getProjectCountMap() {
        Map<Long, Long> map = new HashMap<>();
        for (Object[] row : projectRepository.countProjectsGroupedByDeveloper()) {
            if (row[0] instanceof Long devId && row[1] instanceof Long cnt) {
                map.put(devId, cnt);
            }
        }
        return map;
    }

    private Map<Long, Long> getPublicProjectCountMap() {
        Map<Long, Long> map = new HashMap<>();
        for (Object[] row : projectRepository.countProjectsGroupedByDeveloperByStatus(PUBLIC_PROJECT_STATUSES)) {
            if (row[0] instanceof Long devId && row[1] instanceof Long cnt) {
                map.put(devId, cnt);
            }
        }
        return map;
    }

    private void linkMatchingProjects(Developer dev) {
        if (dev == null || !StringUtils.hasText(dev.getName())) return;
        List<Project> allProjects = projectRepository.findAll();
        List<Project> toUpdate = new ArrayList<>();
        String devNameLower = dev.getName().trim().toLowerCase(Locale.ENGLISH);
        String shortLower = StringUtils.hasText(dev.getShortName())
                ? dev.getShortName().trim().toLowerCase(Locale.ENGLISH)
                : "";
        for (Project p : allProjects) {
            if (p.getDeveloper() == null && StringUtils.hasText(p.getBuilderName())) {
                String builderLower = p.getBuilderName().trim().toLowerCase(Locale.ENGLISH);
                if (builderLower.equals(devNameLower)
                        || (!shortLower.isEmpty() && builderLower.contains(shortLower))
                        || devNameLower.contains(builderLower)) {
                    p.setDeveloper(dev);
                    toUpdate.add(p);
                }
            }
        }
        if (!toUpdate.isEmpty()) {
            projectRepository.saveAll(toUpdate);
        }
    }

    private String sanitizeSafeUrl(String raw) {
        if (!StringUtils.hasText(raw)) return null;
        String trimmed = raw.trim();
        String lower = trimmed.toLowerCase(Locale.ENGLISH);
        if (lower.startsWith("http://") || lower.startsWith("https://") || (trimmed.startsWith("/") && !trimmed.startsWith("//"))) {
            return trimmed;
        }
        throw new BadRequestException("Invalid URL scheme. Only http(s) or relative paths are allowed.");
    }

    private void applyRequest(Developer dev, DeveloperRequest req) {
        dev.setName(req.getName().trim());
        dev.setShortName(StringUtils.hasText(req.getShortName()) ? req.getShortName().trim() : req.getName().trim());
        String logo = StringUtils.hasText(req.getLogoUrl()) ? sanitizeSafeUrl(req.getLogoUrl())
                : (StringUtils.hasText(req.getLogo()) ? sanitizeSafeUrl(req.getLogo()) : dev.getLogoUrl());
        dev.setLogoUrl(logo);
        dev.setTagline(req.getTagline());
        dev.setEstablished(req.getEstablished());
        dev.setHeadquarters(req.getHeadquarters());
        dev.setStockTicker(req.getStockTicker());
        dev.setWebsiteUrl(sanitizeSafeUrl(req.getWebsiteUrl()));
        if (req.getAbout() != null) dev.setAbout(toJson(req.getAbout()));
        if (req.getAliases() != null) dev.setAliasesJson(toJson(req.getAliases()));
        if (req.getStats() != null) dev.setStatsJson(toJson(req.getStats()));
        if (req.getHighlights() != null) dev.setHighlightsJson(toJson(req.getHighlights()));
        if (req.getAwards() != null) dev.setAwardsJson(toJson(req.getAwards()));
        if (req.getOperatingCorridors() != null) dev.setOperatingCorridorsJson(toJson(req.getOperatingCorridors()));
        if (req.getFaqs() != null) dev.setFaqsJson(toJson(req.getFaqs()));
        if (req.getIsFeatured() != null) dev.setIsFeatured(req.getIsFeatured());
        if (req.getIsActive() != null) dev.setIsActive(req.getIsActive());
        if (req.getDisplayOrder() != null) dev.setDisplayOrder(req.getDisplayOrder());
    }

    private DeveloperResponse toResponse(Developer dev, long projectsCount, boolean includeProjects) {
        DeveloperResponse res = new DeveloperResponse();
        res.setId(dev.getId());
        res.setSlug(dev.getSlug());
        res.setName(dev.getName());
        res.setShortName(dev.getShortName());
        res.setLogo(dev.getLogoUrl());
        res.setLogoUrl(dev.getLogoUrl());
        res.setTagline(dev.getTagline());
        res.setEstablished(dev.getEstablished());
        res.setHeadquarters(dev.getHeadquarters());
        res.setStockTicker(dev.getStockTicker());
        res.setWebsiteUrl(dev.getWebsiteUrl());
        res.setAbout(parseJsonList(dev.getAbout(), new TypeReference<>() {}));
        res.setAliases(parseJsonList(dev.getAliasesJson(), new TypeReference<>() {}));
        res.setStats(parseJsonMap(dev.getStatsJson()));
        res.setHighlights(parseJsonList(dev.getHighlightsJson(), new TypeReference<>() {}));
        res.setAwards(parseJsonList(dev.getAwardsJson(), new TypeReference<>() {}));
        res.setOperatingCorridors(parseJsonList(dev.getOperatingCorridorsJson(), new TypeReference<>() {}));
        res.setFaqs(parseJsonFaqs(dev.getFaqsJson()));
        res.setIsFeatured(Boolean.TRUE.equals(dev.getIsFeatured()));
        res.setIsActive(Boolean.TRUE.equals(dev.getIsActive()));
        res.setDisplayOrder(dev.getDisplayOrder() != null ? dev.getDisplayOrder() : 0);
        res.setProjectsCount(projectsCount);
        res.setCreatedAt(dev.getCreatedAt());
        res.setUpdatedAt(dev.getUpdatedAt());

        if (includeProjects) {
            List<ProjectSummaryResponse> projList = projectRepository.findByDeveloperIdOrderByCreatedAtDesc(dev.getId())
                    .stream()
                    .filter(p -> PUBLIC_PROJECT_STATUSES.contains(p.getStatus()))
                    .map(projectMapper::toSummaryResponse)
                    .collect(Collectors.toList());
            res.setProjects(projList);
        }
        return res;
    }

    private String toJson(Object value) {
        try {
            return objectMapper.writeValueAsString(value);
        } catch (Exception e) {
            return null;
        }
    }

    private <T> List<T> parseJsonList(String raw, TypeReference<List<T>> typeRef) {
        if (!StringUtils.hasText(raw)) return Collections.emptyList();
        try {
            return objectMapper.readValue(raw, typeRef);
        } catch (Exception e) {
            return Collections.emptyList();
        }
    }

    private Map<String, String> parseJsonMap(String raw) {
        if (!StringUtils.hasText(raw)) return Collections.emptyMap();
        try {
            return objectMapper.readValue(raw, new TypeReference<>() {});
        } catch (Exception e) {
            return Collections.emptyMap();
        }
    }

    private List<Map<String, String>> parseJsonFaqs(String raw) {
        if (!StringUtils.hasText(raw)) return Collections.emptyList();
        try {
            return objectMapper.readValue(raw, new TypeReference<>() {});
        } catch (Exception e) {
            return Collections.emptyList();
        }
    }

    private List<DeveloperRequest> buildCoreSeedDefaults() {
        return List.of(
                seedEntry("signature-global-india-limited", "Signature Global India Limited", "Signature Global", "/developers/signature.svg",
                        "BSE & NSE Listed | India's Leading Edge-Certified Real Estate Developer", "2014", "Gurugram, Haryana",
                        "NSE: SIGNATURE | BSE: 543990", List.of("signature-global", "signature", "signature-global-developers"), true, 1),
                seedEntry("conscient-infrastructure", "Conscient Infrastructure Pvt. Ltd.", "Conscient", "/developers/conscient.svg",
                        "Design-First Boutique Luxury Residential Developments across Delhi NCR", "1986", "Gurugram, Haryana",
                        null, List.of("conscient", "conscient-infrastructure", "conscient-infrastructures"), true, 2),
                seedEntry("dlf-limited", "DLF Limited", "DLF", "/developers/dlf.svg",
                        "India's Largest Publicly Listed Real Estate Enterprise", "1946", "Gurugram, Haryana",
                        "NSE: DLF | BSE: 532868", List.of("dlf", "dlf-homes"), true, 3),
                seedEntry("godrej-properties", "Godrej Properties Limited", "Godrej Properties", "/developers/godrej.svg",
                        "India's Most Trusted National Developer | Godrej Group Legacy", "1990", "Mumbai & Delhi NCR",
                        "NSE: GODREJPROP | BSE: 533150", List.of("godrej", "godrej-properties"), true, 4),
                seedEntry("elan-group", "Elan Group", "Elan", "/developers/elan.svg",
                        "Flagship Luxury Commercial & Uber-Luxury Residential Landmarks", "2013", "Gurugram, Haryana",
                        null, List.of("elan", "elan-limited"), true, 5),
                seedEntry("m3m-india", "M3M India", "M3M", "/developers/m3m.svg",
                        "Magnificence in the Trinity of Men, Materials & Money", "2010", "Gurugram, Haryana",
                        null, List.of("m3m", "m3m-india"), true, 6),
                seedEntry("smartworld-developers", "Smartworld Developers", "Smartworld", "/developers/smartworld.svg",
                        "Next-Generation Real Estate Developer backed by International Investors", "2021", "Gurugram, Haryana",
                        null, List.of("smartworld", "smartworld-developers", "smart-world-developers"), false, 7),
                seedEntry("emaar-india", "Emaar India", "Emaar", "/developers/emaar.svg",
                        "Global Master Developer Behind Iconic Urban Communities", "2005", "Gurugram, Haryana",
                        null, List.of("emaar", "emaar-india"), false, 8),
                seedEntry("sobha-limited", "Sobha Limited", "Sobha", "/developers/sobha.svg",
                        "Backward-Integrated Quality Craftsmanship in Luxury Real Estate", "1995", "Bengaluru & Delhi NCR",
                        "NSE: SOBHA | BSE: 532784", List.of("sobha", "sobha-limited"), false, 9),
                seedEntry("tata-housing", "Tata Housing Development Co.", "Tata Housing", "/developers/tata.svg",
                        "Tata Group Trust & Sustainable Architectural Excellence", "1984", "Mumbai & Delhi NCR",
                        null, List.of("tata", "tata-housing", "tata-realty"), false, 10)
        );
    }

    private DeveloperRequest seedEntry(String slug, String name, String shortName, String logoUrl,
                                       String tagline, String established, String headquarters,
                                       String stockTicker, List<String> aliases, boolean featured, int order) {
        DeveloperRequest r = new DeveloperRequest();
        r.setSlug(slug);
        r.setName(name);
        r.setShortName(shortName);
        r.setLogoUrl(logoUrl);
        r.setTagline(tagline);
        r.setEstablished(established);
        r.setHeadquarters(headquarters);
        r.setStockTicker(stockTicker);
        r.setAliases(aliases);
        r.setIsFeatured(featured);
        r.setIsActive(true);
        r.setDisplayOrder(order);
        return r;
    }
}
