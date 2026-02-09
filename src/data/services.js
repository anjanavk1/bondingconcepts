const createService = (id, title, description, slug, fullDescription, features, benefits, process, applications) => ({
    id,
    title,
    description,
    slug,
    fullDescription,
    features,
    benefits,
    process,
    applications,
    subServices: features.map((f, i) => ({
        id: `${slug}-${i}`,
        title: f,
        slug: f.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
        description: `Professional ${f.toLowerCase()} services delivering exceptional results with our expert team. We ensure high standards of quality and efficiency in every project.`
    }))
});

export const services = [
    createService(
        1,
        "Plaster Works",
        "Expert plastering services to ensure smooth, durable walls and ceilings for your property.",
        "plaster-works",
        "Our professional plastering services deliver perfectly smooth and durable finishes for both interior and exterior surfaces. We specialize in traditional and modern plastering techniques, ensuring your walls and ceilings are flawless and ready for painting or finishing.",
        [
            "Interior and exterior wall plastering",
            "Ceiling plastering and finishing",
            "Repair and restoration of damaged plaster",
            "Smooth and textured finishes",
            "Moisture-resistant plastering solutions",
            "Fast drying and curing techniques"
        ],
        [
            "Creates a smooth, even surface for painting",
            "Improves insulation and soundproofing",
            "Increases property value and aesthetics",
            "Long-lasting and durable results",
            "Professional finish with attention to detail"
        ],
        [
            "Surface preparation and cleaning",
            "Application of base coat",
            "Smoothing and leveling",
            "Final finishing coat",
            "Quality inspection and touch-ups"
        ],
        [
            "New construction projects",
            "Renovation and remodeling",
            "Repair of cracks and damages",
            "Commercial and residential buildings",
            "Villas, apartments, and offices"
        ]
    ),
    createService(
        2,
        "Painting Contracting",
        "Professional interior and exterior painting services delivering a flawless finish.",
        "painting-contracting",
        "Transform your space with our expert painting services. We provide comprehensive interior and exterior painting solutions using premium quality paints and modern techniques. Our skilled painters ensure a flawless, long-lasting finish that enhances the beauty and value of your property.",
        [
            "Interior and exterior painting",
            "Premium quality paints and materials",
            "Color consultation and matching",
            "Wall preparation and priming",
            "Decorative and textured finishes",
            "Protective coating applications"
        ],
        [
            "Enhances aesthetic appeal of your property",
            "Protects surfaces from weather and wear",
            "Increases property value",
            "Wide range of color options",
            "Professional, clean, and timely service"
        ],
        [
            "Site inspection and consultation",
            "Surface preparation and repair",
            "Priming and undercoating",
            "Paint application (multiple coats)",
            "Final inspection and cleanup"
        ],
        [
            "Residential homes and villas",
            "Commercial offices and retail spaces",
            "Industrial facilities",
            "Exterior building facades",
            "Interior walls and ceilings"
        ]
    ),
    createService(
        3,
        "Building Cleaning Services",
        "Comprehensive cleaning solutions for residential and commercial buildings.",
        "building-cleaning-services",
        "Our professional building cleaning services ensure your property remains spotless and hygienic. We offer comprehensive cleaning solutions for both residential and commercial properties, using eco-friendly products and advanced cleaning equipment to deliver exceptional results.",
        [
            "Deep cleaning and sanitization",
            "Window and facade cleaning",
            "Floor cleaning and polishing",
            "Post-construction cleaning",
            "Regular maintenance cleaning",
            "Eco-friendly cleaning products"
        ],
        [
            "Maintains a healthy and hygienic environment",
            "Improves property appearance and value",
            "Reduces allergens and bacteria",
            "Professional and reliable service",
            "Customized cleaning schedules"
        ],
        [
            "Assessment of cleaning requirements",
            "Preparation and protection of areas",
            "Deep cleaning of all surfaces",
            "Sanitization and disinfection",
            "Final inspection and quality check"
        ],
        [
            "Office buildings and commercial spaces",
            "Residential apartments and villas",
            "Retail stores and showrooms",
            "Post-construction sites",
            "Regular maintenance contracts"
        ]
    ),
    createService(
        4,
        "False Ceiling & Light Partitions Installation",
        "Installation of high-quality false ceilings and light partitions for modern interiors.",
        "false-ceiling-partitions",
        "Enhance your interior spaces with our professional false ceiling and light partition installation services. We create modern, functional, and aesthetically pleasing designs that improve acoustics, conceal wiring, and add elegance to any room.",
        [
            "Gypsum board false ceilings",
            "Suspended ceiling systems",
            "Light partition walls",
            "Acoustic ceiling solutions",
            "Integrated lighting designs",
            "Custom designs and finishes"
        ],
        [
            "Conceals electrical wiring and ductwork",
            "Improves room acoustics and insulation",
            "Adds modern aesthetic appeal",
            "Energy-efficient lighting integration",
            "Easy maintenance and access"
        ],
        [
            "Design consultation and planning",
            "Framework installation",
            "Board fitting and alignment",
            "Finishing and painting",
            "Lighting integration and testing"
        ],
        [
            "Office spaces and conference rooms",
            "Residential living areas",
            "Retail stores and showrooms",
            "Hotels and restaurants",
            "Healthcare facilities"
        ]
    ),
    createService(
        5,
        "Floor & Wall Tiling Works",
        "Precision tiling services for floors and walls, enhancing the look of your space.",
        "floor-wall-tiling",
        "Our expert tiling services deliver precision and beauty to your floors and walls. We work with a wide variety of tiles including ceramic, porcelain, marble, and granite, ensuring perfect alignment, durability, and stunning visual appeal.",
        [
            "Ceramic and porcelain tile installation",
            "Marble and granite tiling",
            "Mosaic and decorative patterns",
            "Waterproofing and sealing",
            "Grout cleaning and finishing",
            "Custom design layouts"
        ],
        [
            "Durable and long-lasting surfaces",
            "Easy to clean and maintain",
            "Water-resistant and hygienic",
            "Enhances property value",
            "Wide variety of design options"
        ],
        [
            "Surface preparation and leveling",
            "Waterproofing application",
            "Tile layout and cutting",
            "Adhesive application and tile setting",
            "Grouting and sealing"
        ],
        [
            "Bathrooms and kitchens",
            "Living rooms and bedrooms",
            "Outdoor patios and balconies",
            "Commercial lobbies and corridors",
            "Swimming pool areas"
        ]
    ),
    createService(
        6,
        "Plumbing & Sanitary Installation",
        "Reliable plumbing and sanitary installation services for new builds and renovations.",
        "plumbing-sanitary",
        "Our comprehensive plumbing and sanitary installation services ensure your water supply and drainage systems function flawlessly. We handle everything from new installations to repairs and maintenance, using quality materials and expert craftsmanship.",
        [
            "Complete plumbing system installation",
            "Sanitary ware installation",
            "Water supply and drainage systems",
            "Leak detection and repair",
            "Pipe fitting and replacement",
            "Water heater installation"
        ],
        [
            "Reliable and efficient water systems",
            "Prevents leaks and water damage",
            "Ensures proper drainage",
            "Quality fixtures and fittings",
            "24/7 emergency repair services"
        ],
        [
            "System design and planning",
            "Pipe installation and routing",
            "Fixture and fitting installation",
            "Pressure testing and inspection",
            "Final commissioning and handover"
        ],
        [
            "New construction projects",
            "Bathroom and kitchen renovations",
            "Commercial buildings",
            "Residential villas and apartments",
            "Emergency repairs and maintenance"
        ]
    ),
    createService(
        7,
        "Electromechanical Equipment Installation and Maintenance",
        "Installation and maintenance of essential electromechanical equipment.",
        "electromechanical-equipment",
        "We provide professional installation and maintenance services for all types of electromechanical equipment. Our experienced technicians ensure your systems operate efficiently, safely, and reliably, minimizing downtime and maximizing performance.",
        [
            "HVAC system installation",
            "Pump and motor installation",
            "Fire fighting systems",
            "Ventilation equipment",
            "Preventive maintenance programs",
            "Emergency repair services"
        ],
        [
            "Ensures optimal equipment performance",
            "Reduces energy consumption",
            "Extends equipment lifespan",
            "Minimizes unexpected breakdowns",
            "Compliance with safety standards"
        ],
        [
            "Equipment assessment and selection",
            "Professional installation",
            "System testing and commissioning",
            "Regular maintenance scheduling",
            "Performance monitoring and optimization"
        ],
        [
            "Commercial buildings and offices",
            "Industrial facilities",
            "Residential complexes",
            "Hotels and hospitality",
            "Healthcare facilities"
        ]
    ),
    createService(
        8,
        "Carpentry & Wood Flooring Works",
        "Custom carpentry and wood flooring installation to add warmth and elegance.",
        "carpentry-wood-flooring",
        "Our skilled carpenters deliver exceptional woodwork and flooring solutions that add warmth, elegance, and functionality to your space. From custom furniture to beautiful hardwood floors, we bring your vision to life with precision and craftsmanship.",
        [
            "Custom furniture and cabinetry",
            "Hardwood flooring installation",
            "Laminate and engineered wood floors",
            "Door and window frame installation",
            "Built-in wardrobes and shelving",
            "Wood finishing and polishing"
        ],
        [
            "Adds natural beauty and warmth",
            "Durable and long-lasting",
            "Increases property value",
            "Custom designs to fit your needs",
            "Expert craftsmanship and attention to detail"
        ],
        [
            "Design consultation and measurements",
            "Material selection and sourcing",
            "Precision cutting and assembly",
            "Installation and fitting",
            "Finishing, polishing, and quality check"
        ],
        [
            "Residential homes and villas",
            "Office spaces and reception areas",
            "Retail stores and showrooms",
            "Hotels and restaurants",
            "Custom furniture projects"
        ]
    ),
    createService(
        9,
        "Electrical Fittings & Fixtures Repairing & Maintenance",
        "Safe and efficient repair and maintenance of electrical fittings and fixtures.",
        "electrical-fittings-fixtures",
        "Our certified electricians provide comprehensive electrical repair and maintenance services to keep your property safe and functional. We handle everything from simple fixture repairs to complex electrical troubleshooting, ensuring compliance with all safety standards.",
        [
            "Light fixture installation and repair",
            "Switch and socket replacement",
            "Electrical troubleshooting",
            "Circuit breaker maintenance",
            "Safety inspections and testing",
            "Emergency electrical repairs"
        ],
        [
            "Ensures electrical safety",
            "Prevents power outages and failures",
            "Reduces energy waste",
            "Extends fixture lifespan",
            "24/7 emergency service availability"
        ],
        [
            "Electrical system inspection",
            "Fault diagnosis and assessment",
            "Repair or replacement of components",
            "Safety testing and verification",
            "Documentation and recommendations"
        ],
        [
            "Residential properties",
            "Commercial buildings",
            "Industrial facilities",
            "Emergency repairs",
            "Preventive maintenance contracts"
        ]
    ),
    createService(
        10,
        "Air-Conditioning, Ventilations & Air Filtration Systems",
        "Professional air-conditioning, ventilation, and air filtration systems for optimal indoor comfort.",
        "ac-ventilation-systems",
        "Stay comfortable year-round with our professional AC, ventilation, and air filtration services. We provide comprehensive solutions for all types of climate control systems, ensuring optimal air quality, energy efficiency, and comfort in your space.",
        [
            "Split and central AC systems",
            "Duct design and installation",
            "Air filtration and purification systems",
            "Ventilation solutions and exhaust systems",
            "Energy-efficient climate control",
            "Smart thermostat integration"
        ],
        [
            "Maintains optimal indoor temperature",
            "Improves air quality and health",
            "Reduces energy costs",
            "Quiet and efficient operation",
            "Advanced air purification technology"
        ],
        [
            "Site assessment and load calculation",
            "System design and selection",
            "Professional installation",
            "Testing and commissioning",
            "Performance optimization"
        ],
        [
            "Residential villas and apartments",
            "Office buildings",
            "Retail and commercial spaces",
            "Restaurants and hotels",
            "Healthcare and educational facilities"
        ]
    ),
    createService(
        11,
        "Installation & Maintenance",
        "Comprehensive installation and maintenance services for all building systems and equipment.",
        "installation-maintenance",
        "Our expert installation and maintenance services ensure all your building systems operate at peak performance. From initial installation to ongoing preventive maintenance, we provide comprehensive solutions that extend equipment life, prevent breakdowns, and ensure optimal efficiency.",
        [
            "Professional equipment installation",
            "Preventive maintenance programs",
            "Regular servicing and inspections",
            "Emergency repair services",
            "System upgrades and replacements",
            "Performance monitoring and optimization"
        ],
        [
            "Extends equipment lifespan",
            "Prevents costly breakdowns",
            "Ensures optimal system performance",
            "Reduces energy consumption",
            "24/7 emergency support available"
        ],
        [
            "Initial assessment and consultation",
            "Installation planning and execution",
            "System testing and commissioning",
            "Scheduled maintenance visits",
            "Performance monitoring and reporting"
        ],
        [
            "HVAC systems maintenance",
            "Electrical systems servicing",
            "Plumbing and sanitary maintenance",
            "Mechanical equipment servicing",
            "Building automation systems"
        ]
    )
];
