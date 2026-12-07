package com.keystone.config;

import com.keystone.entity.*;
import com.keystone.repository.ProjectRepository;
import com.keystone.repository.PropertyRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.Optional;

@Component
@Order(3)
public class PropertyDataInitializer implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(PropertyDataInitializer.class);

    private final PropertyRepository propertyRepository;
    private final ProjectRepository projectRepository;

    @Autowired
    public PropertyDataInitializer(PropertyRepository propertyRepository, ProjectRepository projectRepository) {
        this.propertyRepository = propertyRepository;
        this.projectRepository = projectRepository;
    }

    @Override
    @Transactional
    public void run(String... args) {
        try {
            if (propertyRepository.count() == 0) {
                log.info("Seeding initial verified properties into database...");
                seedProperties();
                log.info("Successfully seeded {} verified properties.", propertyRepository.count());
            }
        } catch (Exception e) {
            log.error("Failed to seed initial property data: {}", e.getMessage(), e);
        }
    }

    private void seedProperties() {
        Optional<Project> conscientOpt = projectRepository.findBySlug("conscient-parq-sector-80-gurgaon");
        Optional<Project> sigGlobalOpt = projectRepository.findBySlug("signature-global-city-63a-sector-63a-gurgaon");

        // 1. 3 BHK Luxury Apartment in Conscient Parq (Buy, Apartment, 3 BHK, 3.40 Cr, Ready to Move)
        createProperty(
            "3 BHK Luxury Apartment in Conscient Parq, Sector 80, Gurgaon",
            "3-bhk-luxury-apartment-in-conscient-parq-sector-80-gurgaon",
            "Exclusive 3 BHK luxury residence in Conscient Parq featuring expansive living and dining area, master bedroom with private balcony, Italian marble flooring, and panoramic central greens view.",
            1537.0, 3, 3, "Gurgaon", "Sector 80, New Gurgaon",
            new BigDecimal("34000000.00"),
            PropertyType.APARTMENT, ListingType.SALE, FurnishedStatus.SEMI_FURNISHED, PropertyStatus.AVAILABLE,
            "Conscient Parq", "Ready to Move", "0-1 years", true,
            "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80",
            conscientOpt.orElse(null)
        );

        // 2. 4 BHK Ultra-Luxury Apartment in Signature Global Titanium (Buy, Apartment, 4 BHK, 4.25 Cr, Ready to Move)
        createProperty(
            "4 BHK Ultra-Luxury Apartment in Signature Global Titanium SPR, Sector 71, Gurgaon",
            "4-bhk-ultra-luxury-apartment-signature-global-titanium-spr-sector-71",
            "Spacious 4 BHK ultra-luxury residence with private elevator lobby, wraparound sundecks, double-height ceiling living room, and club lifestyle on Southern Peripheral Road.",
            2250.0, 4, 4, "Gurgaon", "Sector 71, Southern Peripheral Road",
            new BigDecimal("42500000.00"),
            PropertyType.APARTMENT, ListingType.SALE, FurnishedStatus.FULLY_FURNISHED, PropertyStatus.AVAILABLE,
            "Signature Global Titanium SPR", "Ready to Move", "New Construction", true,
            "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
            sigGlobalOpt.orElse(null)
        );

        // 3. 3 BHK Independent Builder Floor in Sector 63A (Buy, Builder Floor, 3 BHK, 2.10 Cr, Ready to Move)
        createProperty(
            "3 BHK Premium Builder Floor in Sector 63A, Golf Course Ext Road, Gurgaon",
            "3-bhk-premium-builder-floor-sector-63a-golf-course-ext-road",
            "Independent builder floor with stilt parking and dedicated elevator. Gated society security, modular kitchen with chimney, false ceiling, and separate servant quarter.",
            1800.0, 3, 3, "Gurgaon", "Sector 63A, Golf Course Ext Road",
            new BigDecimal("21000000.00"),
            PropertyType.INDEPENDENT_FLOOR, ListingType.SALE, FurnishedStatus.SEMI_FURNISHED, PropertyStatus.AVAILABLE,
            "Signature Global City 63A", "Ready to Move", "1-2 years", true,
            "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
            null
        );

        // 4. 4 BHK Independent Luxury Villa in Sector 72 (Buy, Villa, 4 BHK, 5.50 Cr, Ready to Move)
        createProperty(
            "4 BHK Independent Luxury Villa in Tata Primanti, Sector 72, SPR, Gurgaon",
            "4-bhk-independent-luxury-villa-tata-primanti-sector-72-spr",
            "Grand European architectural villa with private landscaped garden, home theatre room, rooftop deck, 2 car parking, and 24/7 security concierge.",
            3500.0, 5, 4, "Gurgaon", "Sector 72, Southern Peripheral Road",
            new BigDecimal("55000000.00"),
            PropertyType.VILLA, ListingType.SALE, FurnishedStatus.FULLY_FURNISHED, PropertyStatus.AVAILABLE,
            "Tata Primanti", "Ready to Move", "2-3 years", true,
            "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80",
            null
        );

        // 5. 5 BHK Duplex Penthouse in M3M Golfestate (Buy, Penthouse, 5 BHK, 8.50 Cr, Ready to Move)
        createProperty(
            "5 BHK Duplex Penthouse in M3M Golfestate, Sector 65, Golf Course Ext Road",
            "5-bhk-duplex-penthouse-m3m-golfestate-sector-65",
            "Iconic double-height golf-facing penthouse with private infinity plunge pool, smart home automation, servant suite, and 7-star resort clubhouse amenities.",
            5200.0, 6, 5, "Gurgaon", "Sector 65, Golf Course Ext Road",
            new BigDecimal("85000000.00"),
            PropertyType.PENTHOUSE, ListingType.SALE, FurnishedStatus.FULLY_FURNISHED, PropertyStatus.AVAILABLE,
            "M3M Golfestate", "Ready to Move", "3-5 years", true,
            "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
            null
        );

        // 6. 2 BHK Modern High-Rise in Godrej Aristocrat (Buy, Apartment, 2 BHK, 1.85 Cr, Under Construction)
        createProperty(
            "2 BHK Modern High-Rise in Godrej Aristocrat, Sector 49, Golf Course Ext Road",
            "2-bhk-modern-high-rise-godrej-aristocrat-sector-49",
            "Forest-themed residential community with air purifying plants, Olympic sized swimming pool, Miyawaki forest, and clubhouse in Sector 49 Gurgaon.",
            1250.0, 2, 2, "Gurgaon", "Sector 49, Golf Course Ext Road",
            new BigDecimal("18500000.00"),
            PropertyType.APARTMENT, ListingType.SALE, FurnishedStatus.UNFURNISHED, PropertyStatus.UNDER_OFFER,
            "Godrej Aristocrat", "Under Construction", "Under Construction", false,
            "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80",
            null
        );

        // 7. Residential Plot in Sohna Road (Buy, Plot, 1.45 Cr, Ready to Move)
        createProperty(
            "Residential Plot 300 Sq.Yd. in Gated Township, Sohna Road, Gurugram",
            "residential-plot-300-sq-yd-gated-township-sohna-road",
            "Freehold residential plot inside HMDA/RERA approved gated enclave. Wide 60-feet internal roads, underground electrical cabling, and 100% boundary wall security.",
            2700.0, 0, 0, "Gurgaon", "Sohna Road, Gurugram",
            new BigDecimal("14500000.00"),
            PropertyType.PLOT, ListingType.SALE, FurnishedStatus.UNFURNISHED, PropertyStatus.AVAILABLE,
            "Green Valley Township", "Ready to Move", "Immediate Possession", false,
            "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80",
            null
        );

        // 8. 1 RK Studio Apartment in Cyber City (Buy, Studio, 1 BHK, 75 Lac, Ready to Move)
        createProperty(
            "1 RK Studio Luxury Apartment in DLF Cyber City Hub, Gurgaon",
            "1-rk-studio-luxury-apartment-dlf-cyber-city-hub",
            "High-rental yield compact studio apartment located walking distance from DLF Cyber City metro station. Fully furnished with appliances, WiFi and 24/7 power backup.",
            550.0, 1, 1, "Gurgaon", "DLF Cyber City, Sector 24",
            new BigDecimal("7500000.00"),
            PropertyType.STUDIO, ListingType.SALE, FurnishedStatus.FULLY_FURNISHED, PropertyStatus.AVAILABLE,
            "Cyber Suites Hub", "Ready to Move", "2-3 years", false,
            "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80",
            null
        );

        // 9. Luxury Farm House in Sultanpur (Buy, Farm House, 4 BHK, 12.50 Cr, Ready to Move)
        createProperty(
            "Luxury Farm House across 1.5 Acres in Sultanpur, MG Road, Gurgaon",
            "luxury-farm-house-1-5-acres-sultanpur-mg-road",
            "Lush green sprawling farm estate with Olympic swimming pool, tennis court, fruit orchard, caretaker quarters, and complete boundary fencing.",
            6500.0, 5, 4, "Gurgaon", "Sultanpur, MG Road",
            new BigDecimal("125000000.00"),
            PropertyType.FARM_HOUSE, ListingType.SALE, FurnishedStatus.FULLY_FURNISHED, PropertyStatus.AVAILABLE,
            "Sultanpur Greens", "Ready to Move", "Well Maintained", true,
            "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80",
            null
        );

        // 10. 3 BHK Flat for Rent in DLF Phase 5 (Rent, Apartment, 3 BHK, 85k/mo, Ready to Move)
        createProperty(
            "3 BHK Luxury Society Flat for Rent in DLF Phase 5, Golf Course Road, Gurgaon",
            "3-bhk-luxury-society-flat-for-rent-dlf-phase-5-golf-course-road",
            "Prime 3 BHK fully furnished apartment with imported modular kitchen, air-conditioned rooms, wooden flooring, and covered reserved car parking.",
            1950.0, 3, 3, "Gurgaon", "DLF Phase 5, Golf Course Road",
            new BigDecimal("85000.00"),
            PropertyType.APARTMENT, ListingType.RENT, FurnishedStatus.FULLY_FURNISHED, PropertyStatus.AVAILABLE,
            "The Pinnacle DLF Phase 5", "Ready to Move", "3-5 years", false,
            "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80",
            null
        );

        // 11. 4 BHK Villa for Rent in Garden Villas (Rent, Villa, 4 BHK, 1.5 Lac/mo, Ready to Move)
        createProperty(
            "4 BHK Independent Villa for Rent in Garden Villas, DLF Phase 4, Gurgaon",
            "4-bhk-independent-villa-for-rent-garden-villas-dlf-phase-4",
            "Spacious independent duplex villa with private lawn, servant room, solar power backup, and gated society security in DLF Phase 4.",
            3200.0, 4, 4, "Gurgaon", "DLF Phase 4, Gurgaon",
            new BigDecimal("150000.00"),
            PropertyType.VILLA, ListingType.RENT, FurnishedStatus.SEMI_FURNISHED, PropertyStatus.AVAILABLE,
            "Garden Villas DLF", "Ready to Move", "5-10 years", false,
            "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
            null
        );

        // 12. 4 BHK Luxury Residence in DLF Privana (Buy, Apartment, 4 BHK, 7.20 Cr, Under Construction)
        createProperty(
            "4 BHK Luxury Residence in DLF Privana, Sector 76-77, SPR, Gurgaon",
            "4-bhk-luxury-residence-dlf-privana-sector-76-77-spr",
            "High-rise luxury living by DLF overlooking Aravalli greens. Features 10-ft floor-to-ceiling windows, VRV climate control, and clubhouse concierge.",
            3577.0, 4, 4, "Gurgaon", "Sector 76-77, SPR",
            new BigDecimal("72000000.00"),
            PropertyType.APARTMENT, ListingType.SALE, FurnishedStatus.SEMI_FURNISHED, PropertyStatus.UNDER_OFFER,
            "DLF Privana", "Under Construction", "Under Construction", true,
            "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
            null
        );
    }

    private void createProperty(
        String title, String slug, String description,
        Double area, Integer bathrooms, Integer bedrooms, String city, String location,
        BigDecimal price, PropertyType propertyType, ListingType listingType,
        FurnishedStatus furnished, PropertyStatus status,
        String societyName, String constructionStatus, String propertyAge, boolean isFeatured,
        String imageUrl, Project project
    ) {
        Property property = new Property();
        property.setTitle(title);
        property.setSlug(slug);
        property.setDescription(description);
        property.setArea(area);
        property.setBathrooms(bathrooms);
        property.setBedrooms(bedrooms);
        property.setCity(city);
        property.setLocation(location);
        property.setPrice(price);
        property.setPropertyType(propertyType);
        property.setListingType(listingType);
        property.setFurnished(furnished);
        property.setStatus(status);
        property.setSocietyName(societyName);
        property.setConstructionStatus(constructionStatus);
        property.setPropertyAge(propertyAge);
        property.setPropertyCategory("Residential");
        property.setProject(project);

        PropertyImage primaryImg = new PropertyImage(property, imageUrl, true);
        property.getImages().add(primaryImg);

        propertyRepository.save(property);
    }
}
