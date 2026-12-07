package com.keystone.config;

import com.keystone.entity.*;
import com.keystone.repository.ProjectRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

@Component
@Order(2)
public class ProjectDataInitializer implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(ProjectDataInitializer.class);

    private final ProjectRepository projectRepository;

    @Autowired
    public ProjectDataInitializer(ProjectRepository projectRepository) {
        this.projectRepository = projectRepository;
    }

    @Override
    @Transactional
    public void run(String... args) {
        long existingCount = projectRepository.count();
        if (existingCount > 0) {
            log.info("Projects table already contains {} record(s). Skipping ProjectDataInitializer to preserve live data.", existingCount);
            return;
        }
        initializeConscientParq();
        initializeSignatureGlobalCity63A();
    }

    private void initializeConscientParq() {
        String slug = "conscient-parq-sector-80-gurgaon";
        Optional<Project> existingOpt = projectRepository.findBySlug(slug);

        Project project = existingOpt.orElseGet(Project::new);

        // 1. Basic Project Information
        project.setName("Conscient Parq");
        project.setSlug(slug);
        project.setBuilderName("Conscient Infrastructures");
        project.setProjectType(ProjectType.RESIDENTIAL);
        project.setStatus(ProjectStatus.PUBLISHED);
        project.setReraNumber("GGM/818/550/2024/45");
        project.setLaunchDate("May 2024");
        project.setPossessionDate("February 2030");
        project.setAddress("Naurangpur Rd, Sector 80, New Gurgaon, Gurgaon");
        project.setLocality("Sector 80");
        project.setCity("Gurgaon");
        project.setState("Haryana");
        project.setCountry("India");
        project.setPincode("122001");
        project.setIsFeatured(true);

        // 2. Pricing Information
        project.setMinPrice(new BigDecimal("34000000.00")); // ₹3.4 Cr
        project.setMaxPrice(new BigDecimal("49100000.00")); // ₹4.91 Cr
        project.setPricePerSqft(new BigDecimal("31980.00")); // ₹31.98K/sq.ft.
        project.setPriceType("₹3.4 Cr - ₹4.91 Cr");
        project.setBookingAmount("10% on Booking");
        project.setMaintenanceCharges("As per standard society handover norms");

        // 3. Descriptions & Details
        project.setShortDescription("Conscient Parq in Sector 80, Gurgaon by Conscient Infrastructures offers luxury 3 & 4 BHK apartments across 5.6 acres with a 50,000 sq.ft. clubhouse, 2.2-acre central greens, and possession starting February 2030.");
        
        project.setDescription(
            "Conscient Parq is a premier luxury residential development by Conscient Infrastructures located on Naurangpur Rd, Sector 80, New Gurgaon, Gurgaon.\n\n" +
            "Spread across 5.6 Acres, the project features 4 high-rise residential towers (40 floors per tower) comprising a total of 448 meticulously crafted 3 BHK and 4 BHK luxury apartments with sizes ranging from 1063 to 1537 sq.ft.\n\n" +
            "The master layout incorporates a 2.2 Acre central green zone, surrounded by 300 acres of Karma Lake and 2700 acres of protected NSG green area with breathtaking views of the Aravalli Hills. The project features an iconic 50,000 sq.ft. clubhouse, elevated meandering walkways connecting residential towers directly to clubhouse lobbies, segregated pedestrian and vehicular movement, two levels of green spaces, and IGBC Platinum green building certification."
        );

        // 4. SEO Fields
        project.setSeoTitle("Conscient Parq Sector 80 Gurgaon | 3 & 4 BHK Apartments");
        project.setSeoDescription("Conscient Parq in Sector 80, Gurgaon by Conscient Infrastructures offers 3 & 4 BHK apartments with premium amenities, 5.6-acre development, 50,000 sq.ft. clubhouse and possession starting February 2030.");
        project.setCoverImageUrl("/uploads/projects/conscient-parq-cover.jpg");

        // Clear existing child collections if updating
        if (existingOpt.isPresent()) {
            project.getConfigurations().clear();
            project.getFloorPlans().clear();
            project.getHighlights().clear();
            project.getAmenities().clear();
            project.getSpecifications().clear();
        }

        // 5. Configurations
        addConfig(project, "3 BHK Apartment (Type A)", 3, 3, 1063.4, new BigDecimal("34000000.00"), "Available", "3 BHK luxury apartment with expansive living/dining, entrance foyer, utility and balconies.", 1);
        addConfig(project, "3 BHK Apartment (Type B)", 3, 3, 1253.0, new BigDecimal("37500000.00"), "Available", "3 BHK premium layout with spacious master suite and dressing area.", 2);
        addConfig(project, "3 BHK Apartment (Type C)", 3, 3, 1276.0, new BigDecimal("39000000.00"), "Available", "3 BHK luxury residence with dedicated utility and panoramic green views.", 3);
        addConfig(project, "3 BHK Apartment (Type D)", 3, 3, 1288.0, new BigDecimal("41200000.00"), "Available", "3 BHK grand corner apartment with large wrap-around balconies.", 4);
        addConfig(project, "4 BHK Apartment", 4, 4, 1537.0, new BigDecimal("49100000.00"), "Available", "4 BHK ultra-luxury apartment with 4 en-suite bathrooms, grand living room and panoramic Aravalli views.", 5);

        // 6. Floor Plans
        addFloorPlan(project, "3 BHK Luxury Floor Plan", "3 BHK Apartment", 1063.4, 
            "Bedroom 1, Bedroom 2, Bedroom 3, Drawing/Living Room, Attached Bathroom with Bedroom 2, Attached Bathroom with Bedroom 1, Dressing Room, Common Bathroom, Kitchen, Entrance Foyer, Passage, Kitchen & Utility, Attached Balcony with Bedroom 2, Balcony", 1);
        addFloorPlan(project, "4 BHK Luxury Floor Plan", "4 BHK Apartment", 1537.0, 
            "4 Bedrooms, Drawing/Living Room, Attached Bathrooms with Bedrooms, Dressing Room, Common Bathroom, Kitchen & Utility, Entrance Foyer, Extended Balconies", 2);

        // 7. Project Highlights
        addHighlight(project, "2.2 Acre Central Green Area", "Expansive central landscape offering lush green views and open recreational spaces.", 1);
        addHighlight(project, "Airport Distance - 32 km", "Direct highway connectivity to Indira Gandhi International Airport (IGI).", 2);
        addHighlight(project, "Close to NH48 & Dwarka Expressway", "Immediate access to Delhi-Jaipur Expressway (NH48) and Southern Peripheral Road.", 3);
        addHighlight(project, "Upcoming Greater SPR & Cyber City II", "Located right next to Gurgaon's upcoming high-growth commercial and IT corridors.", 4);
        addHighlight(project, "Surrounded by 300 Acres Karma Lake", "Serene natural waterbody backdrop providing pristine living environment.", 5);
        addHighlight(project, "Surrounded by 2700 Acres NSG Green Area", "Permanent uninterrupted green buffer ensuring clean air and open horizons.", 6);
        addHighlight(project, "Panoramic Aravalli Hills Views", "Unobstructed vistas towards the south and east across ancient Aravalli ranges.", 7);
        addHighlight(project, "50,000 sq.ft. Clubhouse", "Grand world-class clubhouse with indoor heated pool, spa, fitness and banqueting.", 8);
        addHighlight(project, "Segregated Pedestrian & Vehicular Movement", "Zero-vehicle movement at ground level ensuring child and senior citizen safety.", 9);
        addHighlight(project, "Elevated Meandering Walkway", "Connected sky walk linking all 4 residential towers directly to the club and lobbies.", 10);
        addHighlight(project, "Grand Double-Height Entrance Lobbies", "Luxurious air-conditioned arrival experience with dedicated drop-off zones.", 11);
        addHighlight(project, "Units Begin ~30 ft Above Ground Level", "Ground floor is free of residences, creating elevated privacy and natural airflow.", 12);
        addHighlight(project, "IGBC Platinum Certified Green Building", "Highest standard of sustainability, solar power, and rainwater harvesting.", 13);
        addHighlight(project, "Developed by Conscient (12,000+ Homes Delivered)", "Reputed institutional developer with over 4 decades of excellence.", 14);
        addHighlight(project, "4 Towers - 40 Floors - 448 Units", "Low-density development on 5.6 Acres with only 4 towers.", 15);
        addHighlight(project, "Unique Sky Walk, Pet Park & Padel Ball Court", "State-of-the-art sports and wellness amenities distributed across the podium.", 16);
        addHighlight(project, "Two Levels of Green Spaces", "Multi-tiered landscaped gardens at ground level and elevated podium.", 17);

        // 8. Amenities
        addAmenity(project, "Swimming Pool", AmenityCategory.RECREATION, "Droplets", 1);
        addAmenity(project, "Kid's Pool", AmenityCategory.RECREATION, "Smile", 2);
        addAmenity(project, "Gymnasium", AmenityCategory.FITNESS, "Dumbbell", 3);
        addAmenity(project, "Open Gym", AmenityCategory.FITNESS, "Activity", 4);
        addAmenity(project, "Sauna Bath", AmenityCategory.RECREATION, "Flame", 5);
        addAmenity(project, "Skating Rink", AmenityCategory.RECREATION, "Compass", 6);
        addAmenity(project, "50,000 sq.ft. Clubhouse", AmenityCategory.COMMUNITY, "Building2", 7);
        addAmenity(project, "Padel Ball Court", AmenityCategory.FITNESS, "Trophy", 8);
        addAmenity(project, "Pet Park", AmenityCategory.OUTDOOR, "Heart", 9);
        addAmenity(project, "Landscaping & Tree Planting", AmenityCategory.OUTDOOR, "Trees", 10);
        addAmenity(project, "Flower Garden", AmenityCategory.OUTDOOR, "Flower2", 11);
        addAmenity(project, "Closed Car Parking", AmenityCategory.PARKING, "Car", 12);
        addAmenity(project, "Fire Fighting System", AmenityCategory.SECURITY, "ShieldAlert", 13);
        addAmenity(project, "Internet / Wi-Fi", AmenityCategory.UTILITIES, "Wifi", 14);

        // 9. Specifications
        addSpec(project, SpecificationCategory.FLOORING, "Living / Dining Flooring", "Imported Marble Flooring", 1);
        addSpec(project, SpecificationCategory.FLOORING, "Master Bedroom Flooring", "Imported Marble Flooring", 2);
        addSpec(project, SpecificationCategory.FLOORING, "Other Bedrooms Flooring", "Imported Marble Flooring", 3);
        addSpec(project, SpecificationCategory.FLOORING, "Kitchen Flooring", "Marble Flooring", 4);
        addSpec(project, SpecificationCategory.FLOORING, "Toilets Flooring", "Marble Flooring", 5);
        addSpec(project, SpecificationCategory.FLOORING, "Balcony Flooring", "Anti Skid Tiles", 6);
        addSpec(project, SpecificationCategory.BATHROOM, "Toilets Fittings", "CP fittings, Branded Sanitary Fittings", 7);
        addSpec(project, SpecificationCategory.KITCHEN, "Kitchen Fittings", "Modular Kitchen with Chimney, HOB & Exhaust Fan", 8);
        addSpec(project, SpecificationCategory.DOORS_WINDOWS, "Doors", "Decorative Main Door", 9);
        addSpec(project, SpecificationCategory.STRUCTURE, "Interior Walls", "Acrylic Emulsion Paint", 10);
        addSpec(project, SpecificationCategory.STRUCTURE, "Exterior Finish", "Gypsum Finish", 11);
        addSpec(project, SpecificationCategory.KITCHEN, "Kitchen Walls", "Ceramic Tiles", 12);
        addSpec(project, SpecificationCategory.BATHROOM, "Toilets Walls", "Ceramic Tiles", 13);

        projectRepository.save(project);
        log.info("Successfully initialized Conscient Parq project (ID: {}, Slug: {})", project.getId(), project.getSlug());

        // Safely deactivate older demo projects without triggering foreign key violations
        try {
            List<Project> allProjects = projectRepository.findAll();
            for (Project p : allProjects) {
                if (!slug.equals(p.getSlug()) && (p.getName() != null && (p.getName().contains("Grand View") || p.getName().contains("Sample") || p.getName().contains("Demo")))) {
                    log.info("Deactivating demo project: {}", p.getName());
                    p.setStatus(ProjectStatus.DRAFT);
                    p.setIsFeatured(false);
                    projectRepository.save(p);
                }
            }
        } catch (Exception ex) {
            log.warn("Could not archive demo projects: {}", ex.getMessage());
        }
    }

    private void initializeSignatureGlobalCity63A() {
        String slug = "signature-global-city-63a-sector-63a-gurgaon";
        Optional<Project> existingOpt = projectRepository.findBySlug(slug);

        Project project = existingOpt.orElseGet(Project::new);

        // 1. Basic Project Information
        project.setName("Signature Global City 63A");
        project.setSlug(slug);
        project.setBuilderName("Signatureglobal (India) Limited");
        project.setProjectType(ProjectType.RESIDENTIAL);
        project.setStatus(ProjectStatus.PUBLISHED);
        project.setReraNumber("RC/REP/HARERA/GGM/619/351/2022/94 & RC/REP/HARERA/GGM/546/278/2022/21");
        project.setLaunchDate("2022");
        project.setPossessionDate("1 Phase Ready • Feb 2025");
        project.setAddress("Sector 63A, Golf Course Extension Road, Gurugram");
        project.setLocality("Sector 63A");
        project.setCity("Gurgaon");
        project.setState("Haryana");
        project.setCountry("India");
        project.setPincode("122002");
        project.setIsFeatured(true);

        // 2. Pricing Information
        project.setMinPrice(new BigDecimal("20000000.00")); // ₹2.00 Cr
        project.setMaxPrice(new BigDecimal("40300000.00")); // ₹4.03 Cr
        project.setPricePerSqft(new BigDecimal("18400.00")); // ₹18.40K/sq.ft.
        project.setPriceType("₹2.00 Cr - ₹4.03 Cr");
        project.setBookingAmount("10% on Booking");
        project.setMaintenanceCharges("As per standard society handover norms");

        // 3. Descriptions & Details
        project.setShortDescription("Signature Global City 63A in Sector 63A, Gurugram offers EDGE-certified DDJAY Stilt + 4 independent luxury floors designed by Padma Bhushan Architect Hafeez Contractor & Interior Designer Sonali Bhagwati, alongside Signum Plaza 63A retail hub.");

        project.setDescription(
            "Signature Global City 63A is a premium DDJAY (Deen Dayal Jan Awas Yojana) low-rise independent floors township spread across 5.0125 acres in Sector 63A, right off Golf Course Extension Road, Gurugram.\n\n" +
            "Master-planned by Padma Bhushan awardee Architect Hafeez Contractor with bespoke interior styling by Sonali Bhagwati, the gated community comprises 72 plots across 4 residential blocks (Tulip, Jasmine, Lotus, and Rose) in a Stilt + 4 Floors format with dedicated lift (1600x1800), basement areas, stilt parking, and private terrace spaces.\n\n" +
            "Certified as an EDGE Green Building, every residence integrates operational energy savings, natural ventilation, reflective roofs, water-saving fixtures, and rainwater harvesting. Residents also benefit from Signum Plaza 63A (\"The Retail Hub\") within the township, smart home automation & FTTH readiness, a Virtual Concierge App, EV charging stations, and a sprawling central clubhouse with fine dining, VR zone, terrace lounge bar, salon, spa, resident doctor, e-library, and swimming pool."
        );

        // 4. SEO Fields
        project.setSeoTitle("Signature Global City 63A Sector 63A Gurgaon | 2 & 3 BHK Floors");
        project.setSeoDescription("Signature Global City 63A in Sector 63A, Gurgaon by Signature Global offers 2 & 3 BHK luxury independent floors on Golf Course Ext Road with EDGE green certification, Signum Plaza 63A and ready possession.");
        project.setCoverImageUrl("/uploads/projects/signature-global-city-63a/aerial-master-plan.jpg");
        project.setBrochureUrl("/uploads/projects/signature-global-city-63a/signature-global-city-63a-brochure.pdf");

        // Clear existing child collections if updating
        if (existingOpt.isPresent()) {
            project.getImages().clear();
            project.getConfigurations().clear();
            project.getFloorPlans().clear();
            project.getHighlights().clear();
            project.getAmenities().clear();
            project.getSpecifications().clear();
        }

        // 4b. Gallery Images from Official Brochure
        addImage(project, "/uploads/projects/signature-global-city-63a/aerial-master-plan.jpg", "Aerial Township View & Signum Plaza 63A", ProjectImageType.COVER, true, 1);
        addImage(project, "/uploads/projects/signature-global-city-63a/grand-entrance-gate.jpg", "Grand Entry Portal with Smart Visitor Security", ProjectImageType.GALLERY, false, 2);
        addImage(project, "/uploads/projects/signature-global-city-63a/streetscape-independent-floors.jpg", "Stilt + 4 Low-Rise Independent Floors Streetscape", ProjectImageType.GALLERY, false, 3);
        addImage(project, "/uploads/projects/signature-global-city-63a/landscaped-greens-gazebo.jpg", "Fragrance & Butterfly Garden with Gazebo Seating", ProjectImageType.GALLERY, false, 4);
        addImage(project, "/uploads/projects/signature-global-city-63a/swimming-pool-timber-deck.jpg", "Swimming Pool, Bubbler Deck & Poolside Loungers", ProjectImageType.GALLERY, false, 5);
        addImage(project, "/uploads/projects/signature-global-city-63a/clubhouse-evening-view.jpg", "Opulent Clubhouse & Poolside Evening Elevation", ProjectImageType.GALLERY, false, 6);
        addImage(project, "/uploads/projects/signature-global-city-63a/kids-play-area-clubhouse.jpg", "Kids Play Area, Basketball Court & Clubhouse", ProjectImageType.GALLERY, false, 7);
        addImage(project, "/uploads/projects/signature-global-city-63a/site-plan-layout.jpg", "Official Site Plan (Tulip, Jasmine, Lotus & Rose Blocks)", ProjectImageType.SITE_PLAN, false, 8);

        // 5. Configurations (Official Brochure Types A, B & C)
        addConfig(project, "Type A — 3 BHK + 3 Toilets + Pooja Room", 3, 3, 1450.0, new BigDecimal("25500000.00"), "Available", "Plot Size 149.741 sq.m. | Living/Dining (21'0\"x11'4\"), 3 Bedrooms, Dedicated Puja Room (3'7\"x6'3\"), Kitchen (13'2\"x6'7\"), 3 Toilets, 2 Balconies (5'11\" & 3'11\" wide), Lift, Stilt Parking (4 bays), Basement & Private Terrace.", 1);
        addConfig(project, "Type B — 3 BHK + 3 Toilets", 3, 3, 1250.0, new BigDecimal("23500000.00"), "Available", "Plot Size 131.06 sq.m. | Living/Dining (18'5\"x11'0\"), 3 Bedrooms, Kitchen (9'7\"x6'2\"), 3 Toilets, 2 Balconies (5'6\" & 4'3\" wide), Lift, Stilt with Security cum Waiting Lounge (4 bays), Basement & Private Terrace.", 2);
        addConfig(project, "Type C — 2 BHK + 2 Toilets", 2, 2, 1050.0, new BigDecimal("20000000.00"), "Available", "Plot Size 106.65 sq.m. | Living/Dining (17'9\"x10'0\"), 2 Bedrooms, Kitchen (9'4\"x6'0\"), 2 Toilets, 2 Balconies (5'5\" & 2'11\" wide), Lift, Stilt with Security cum Waiting Lounge (3 bays), Basement & Private Terrace.", 3);

        // 6. Floor Plans
        addFloorPlan(project, "Type A (3 BHK + 3T + Pooja Room) — Plot 149.741 Sq.M.", "Type A — 3 BHK + 3 Toilets + Pooja Room", 1450.0, "Living/Dining 21'0\"x11'4\" (6400x3450), Kitchen 13'2\"x6'7\" (4005x2000), Bedrooms 15'0\"x11'0\", 12'5\"x11'0\" & 11'9\"x11'0\", Puja 3'7\"x6'3\", 3 Toilets, Balconies 5'11\" & 3'11\" wide, Lift 1600x1800, 4-Bay Stilt, Basement (Areas 1-3) & Private Terrace.", "/uploads/projects/signature-global-city-63a/floorplan-type-a-3bhk-pooja.jpg", 1);
        addFloorPlan(project, "Type B (3 BHK + 3T) — Plot 131.06 Sq.M.", "Type B — 3 BHK + 3 Toilets", 1250.0, "Living/Dining 18'5\"x11'0\" (5600x3370), Kitchen 9'7\"x6'2\" (2925x1870), Bedrooms 12'5\"x11'2\", 11'1\"x11'2\" & 10'8\"x11'2\", 3 Toilets, Balconies 5'6\" & 4'3\" wide, Lift 1600x1800, Stilt Security/Waiting Lounge, Basement & Private Terrace.", "/uploads/projects/signature-global-city-63a/floorplan-type-b-3bhk.jpg", 2);
        addFloorPlan(project, "Type C (2 BHK + 2T) — Plot 106.65 Sq.M.", "Type C — 2 BHK + 2 Toilets", 1050.0, "Living/Dining 17'9\"x10'0\" (5400x3050), Kitchen 9'4\"x6'0\" (2850x1830), Bedrooms 13'0\"x10'0\" & 10'6\"x10'0\", 2 Toilets, Balconies 5'5\" & 2'11\" wide, Lift 1600x1800, Stilt Security/Waiting Lounge (3 bays), Basement & Private Terrace.", "/uploads/projects/signature-global-city-63a/floorplan-type-c-2bhk.jpg", 3);

        // 7. Highlights
        addHighlight(project, "DDJAY Low-Rise (Stilt + 4 + Basement + Terrace)", "5.0125 acres gated township with 72 plots across Tulip, Jasmine, Lotus & Rose blocks, served by 9m & 24m wide roads.", 1);
        addHighlight(project, "Hafeez Contractor & Sonali Bhagwati", "Architectural master-planning by Padma Bhushan awardee Hafeez Contractor with interiors styled by Sonali Bhagwati.", 2);
        addHighlight(project, "EDGE Green Building Certified", "Operational & embodied energy savings, natural ventilation, reflective roof, water-saving fixtures, and rainwater harvesting.", 3);
        addHighlight(project, "Signum Plaza 63A Retail Hub", "Dedicated on-site commercial retail hub integrated right at the township frontage for daily convenience and lifestyle.", 4);
        addHighlight(project, "Smart Home & Virtual Concierge", "Home automation provision, FTTH, Video Door Phone, Digital Door Lock, Smart Visitor Management, and EV Charging.", 5);
        addHighlight(project, "Opulent Multi-Level Clubhouse", "Fine Dining, VR Zone, Terrace Lounge Bar, Salon, Spa, Resident Doctor, E-Library, Gymnasium & Swimming Pool.", 6);

        // 8. Amenities
        addAmenity(project, "Clubhouse, Fine Dining & Terrace Lounge Bar", AmenityCategory.COMMUNITY, "Building2", 1);
        addAmenity(project, "Swimming Pool, Kids Pool & Bubbler Deck", AmenityCategory.RECREATION, "Waves", 2);
        addAmenity(project, "Virtual Reality Zone & E-Library", AmenityCategory.COMMUNITY, "Gamepad2", 3);
        addAmenity(project, "Gymnasium & Open-Air Gym", AmenityCategory.FITNESS, "Dumbbell", 4);
        addAmenity(project, "Yoga, Aerobics & Wellness Zone", AmenityCategory.FITNESS, "Sun", 5);
        addAmenity(project, "Spa, Salon & Resident Doctor", AmenityCategory.RECREATION, "HeartPulse", 6);
        addAmenity(project, "Basketball Play Court & Multi-Play Lawn", AmenityCategory.FITNESS, "Trophy", 7);
        addAmenity(project, "Kids Play Area & Indoor Games", AmenityCategory.RECREATION, "Smile", 8);
        addAmenity(project, "Reflexology & Fragrance Butterfly Garden", AmenityCategory.OUTDOOR, "Trees", 9);
        addAmenity(project, "Amphitheater with Pergola & Seating Plaza", AmenityCategory.COMMUNITY, "Users", 10);
        addAmenity(project, "Pets Park & Splash Pool", AmenityCategory.OUTDOOR, "Heart", 11);
        addAmenity(project, "Smart Visitor Management & Digital Lock", AmenityCategory.SECURITY, "ShieldCheck", 12);
        addAmenity(project, "EV Charging Stations, FTTH & Wi-Fi", AmenityCategory.UTILITIES, "BatteryCharging", 13);
        addAmenity(project, "Cyber Lounge, Laundromat & Multi-Purpose Hall", AmenityCategory.UTILITIES, "Wifi", 14);
        addAmenity(project, "Rainwater Harvesting & Waste Water Reuse", AmenityCategory.UTILITIES, "Droplets", 15);
        addAmenity(project, "Centralized Water Softener Plant", AmenityCategory.UTILITIES, "Droplets", 16);

        // 9. Specifications
        addSpec(project, SpecificationCategory.FLOORING, "Drawing & Dining", "Marble flooring; Acrylic Emulsion / Oil Bound Distemper ceiling & wall finish; HVAC VRV (Daikin/Voltas).", 1);
        addSpec(project, SpecificationCategory.FLOORING, "Bedrooms", "Laminated wooden flooring in all bedrooms; Acrylic Emulsion walls; UPVC / Aluminium powder-coated glazing (Schüco/Technal, Saint-Gobain/AIS glass).", 2);
        addSpec(project, SpecificationCategory.KITCHEN, "Modular Kitchen", "Vitrified/ceramic floor tiles, Granite countertop, 600mm ceramic tile dado, ISI CP fittings, SS sink (Jayna/Carysil), Chimney & Hob (Elica/Faber).", 3);
        addSpec(project, SpecificationCategory.BATHROOM, "Toilets & Bath", "Anti-skid ceramic tiles, wall dado up to 4'/7'0\", grid false ceiling, WC & washbasin by Jaquar/Kohler/Hindware.", 4);
        addSpec(project, SpecificationCategory.STRUCTURE, "Balconies & Terrace", "Anti-skid/matt finish ceramic tiles with glass railing on balconies; Brickbat Coba waterproofing treatment on private terrace.", 5);
        addSpec(project, SpecificationCategory.ELECTRICAL, "Doors, Electrical & Brands", "Hardwood/Red Meranti frames, Dorset/Ozone/Godrej locks, Legrand/Wipro switches, Finolex/Havells/Polycab wires, OTIS/Kone/Schindler lifts, Asian Paints/Dulux/Berger, Kajaria/Varmora/Orientbell tiles.", 6);

        projectRepository.save(project);
        log.info("Successfully initialized Signature Global City 63A project (ID: {}, Slug: {})", project.getId(), project.getSlug());
    }

    private void addConfig(Project project, String name, int beds, int baths, double area, BigDecimal price, String status, String desc, int order) {
        ProjectConfiguration config = new ProjectConfiguration();
        config.setName(name);
        config.setBedrooms(beds);
        config.setBathrooms(baths);
        config.setArea(area);
        config.setAreaUnit(AreaUnit.SQFT);
        config.setPrice(price);
        config.setAvailabilityStatus(status);
        config.setDescription(desc);
        config.setDisplayOrder(order);
        project.addConfiguration(config);
    }

    private void addImage(Project project, String imageUrl, String caption, ProjectImageType imageType, boolean isCover, int order) {
        ProjectImage img = new ProjectImage();
        img.setImageUrl(imageUrl);
        img.setCaption(caption);
        img.setImageType(imageType);
        img.setIsCover(isCover);
        img.setDisplayOrder(order);
        project.addImage(img);
    }

    private void addFloorPlan(Project project, String title, String configName, double area, String desc, int order) {
        addFloorPlan(project, title, configName, area, desc, null, order);
    }

    private void addFloorPlan(Project project, String title, String configName, double area, String desc, String imageUrl, int order) {
        ProjectFloorPlan plan = new ProjectFloorPlan();
        plan.setTitle(title);
        plan.setConfigurationName(configName);
        plan.setArea(area);
        plan.setAreaUnit(AreaUnit.SQFT);
        plan.setDescription(desc);
        if (imageUrl != null) {
            plan.setImageUrl(imageUrl);
        }
        plan.setDisplayOrder(order);
        project.addFloorPlan(plan);
    }

    private void addHighlight(Project project, String title, String desc, int order) {
        ProjectHighlight hl = new ProjectHighlight();
        hl.setTitle(title);
        hl.setDescription(desc);
        hl.setDisplayOrder(order);
        project.addHighlight(hl);
    }

    private void addAmenity(Project project, String name, AmenityCategory cat, String icon, int order) {
        ProjectAmenity amenity = new ProjectAmenity();
        amenity.setName(name);
        amenity.setCategory(cat);
        amenity.setIconName(icon);
        amenity.setDisplayOrder(order);
        project.addAmenity(amenity);
    }

    private void addSpec(Project project, SpecificationCategory cat, String title, String details, int order) {
        ProjectSpecification spec = new ProjectSpecification();
        spec.setCategory(cat);
        spec.setTitle(title);
        spec.setDetails(details);
        spec.setDisplayOrder(order);
        project.addSpecification(spec);
    }
}
