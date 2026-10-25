export interface ModelFamilyItem {
  series: string;
  badge: string;
  description: string;
  idealFor: string;
}

export interface ValuationFactorItem {
  number: string;
  title: string;
  description: string;
  highlight: string;
}

export interface ConditionGuideItem {
  status: string;
  title: string;
  description: string;
  guidance: string;
}

export interface BrandFAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface BrandConfig {
  id: string;
  displayName: string;
  slug: string;
  route: string;
  brandKey: string; // Used for /sell?device=laptop&brand=[brandKey]
  eyebrow: string;
  h1: {
    normal: string;
    highlight: string;
  };
  heroDesc: string;
  ctaQuoteLabel: string;
  exploreModelsLabel: string;
  seoTitle: string;
  seoDesc: string;
  canonical: string;
  logo: string;
  logoWidth: number;
  logoHeight: number;
  heroImage: string;
  modelFamiliesHeading: string;
  modelFamiliesDesc: string;
  modelFamilies: ModelFamilyItem[];
  valuationFactorsHeading: string;
  valuationFactorsDesc: string;
  valuationFactors: ValuationFactorItem[];
  conditionGuideHeading: string;
  conditionGuideDesc: string;
  conditionGuide: ConditionGuideItem[];
  faqsHeading: string;
  faqs: BrandFAQItem[];
  closingCta: {
    line1: string;
    line2: string;
    description: string;
  };
}

export const BRANDS_DATA: Record<string, BrandConfig> = {
  apple: {
    id: "apple",
    displayName: "Apple / MacBook",
    slug: "macbooks",
    route: "/what-we-buy/macbooks",
    brandKey: "apple",
    eyebrow: "SELL YOUR MACBOOK / HYDERABAD",
    h1: {
      normal: "Sell your",
      highlight: "MacBook.",
    },
    heroDesc:
      "Looking to sell a MacBook Air, MacBook Pro or older Intel MacBook in Hyderabad? Share its model, chip generation and battery health to receive a transparent evaluation from Laptop Becho.",
    ctaQuoteLabel: "Get My MacBook Quote",
    exploreModelsLabel: "Explore MacBook Models",
    seoTitle: "Sell MacBook in Hyderabad | Sell Used Apple MacBooks | Laptop Becho",
    seoDesc:
      "Looking to sell a MacBook Air or MacBook Pro in Hyderabad? Share your MacBook details, Apple Silicon or Intel specs, and condition to request an offer from Laptop Becho.",
    canonical: "https://laptopbecho.in/what-we-buy/macbooks",
    logo: "/brands/apple.svg",
    logoWidth: 814,
    logoHeight: 1000,
    heroImage: "/images/brand-hero-apple.png",
    modelFamiliesHeading: "MACBOOK FAMILIES WE CONSIDER",
    modelFamiliesDesc:
      "We review Apple laptops across generations, from the latest Apple Silicon machines to well-kept Intel MacBooks.",
    modelFamilies: [
      {
        series: "MacBook Air",
        badge: "Ultra-Lightweight Daily",
        description:
          "M1, M2, M3 and Intel-based MacBook Air models renowned for fanless quiet operation and exceptional all-day battery efficiency.",
        idealFor: "Students, Writers & Mobile Professionals",
      },
      {
        series: "MacBook Pro 14\" & 16\"",
        badge: "Pro Creative Workstation",
        description:
          "High-performance laptops equipped with M1/M2/M3 Pro & Max chips, Liquid Retina XDR displays and expansive HDMI and SD card connectivity.",
        idealFor: "Video Editors, Developers & Audio Engineers",
      },
      {
        series: "MacBook Pro 13\"",
        badge: "Classic Touch Bar & M-Series",
        description:
          "Compact active-cooled performance laptops spanning 2016-2020 Touch Bar editions and Apple Silicon M1/M2 13-inch configurations.",
        idealFor: "Executives & Demanding Power Users",
      },
      {
        series: "Intel-Based MacBooks",
        badge: "Legacy Mac Assessment",
        description:
          "Previous-generation Intel Core i5, i7 and i9 MacBooks (2015–2020) evaluated individually based on processor health, screen quality and cosmetic state.",
        idealFor: "Legacy Upgraders & Secondary Devices",
      },
    ],
    valuationFactorsHeading: "WHAT INFLUENCES MACBOOK RESALE VALUE?",
    valuationFactorsDesc:
      "Apple hardware retains strong resale interest, but offers differ based on internal chip architecture, battery cycles and screen health.",
    valuationFactors: [
      {
        number: "01",
        title: "Apple Silicon vs Intel",
        description:
          "M1, M2, M3 and M4 Apple Silicon MacBooks command higher market demand than legacy Intel Core i5/i7/i9 processors.",
        highlight: "M-Series vs Intel Architecture",
      },
      {
        number: "02",
        title: "Unified Memory & Storage",
        description:
          "Factory-configured 16GB, 24GB or 32GB Unified Memory and high-capacity 512GB to 2TB PCIe SSDs enhance potential offers.",
        highlight: "Non-upgradable factory RAM & SSD capacity",
      },
      {
        number: "03",
        title: "Battery Health & Cycle Count",
        description:
          "Cycle count, maximum capacity percentage, and whether macOS displays a 'Service Recommended' warning affect the offer.",
        highlight: "Battery cycle count & health percentage",
      },
      {
        number: "04",
        title: "Retina Display & Enclosure",
        description:
          "Flawless anti-reflective Retina coating, absence of keyboard stage-light marks, and clean aluminum edges preserve value.",
        highlight: "True Tone, screen coating & unbent chassis",
      },
    ],
    conditionGuideHeading: "MACBOOK CONDITIONS ACCEPTED",
    conditionGuideDesc:
      "You can submit Apple laptops in any functional condition. Accurate details ensure a realistic assessment.",
    conditionGuide: [
      {
        status: "Working",
        title: "Normal Operational Condition",
        description: "Powers on normally, charges correctly, displays clean macOS desktop, and passes hardware checks.",
        guidance: "Eligible for standard market review.",
      },
      {
        status: "Used",
        title: "Everyday Wear & Teardown",
        description: "Minor aluminum scuffs, palm-rest shine, or moderate battery cycle usage from typical daily use.",
        guidance: "Very common; evaluated transparently.",
      },
      {
        status: "Older",
        title: "Previous Intel Generations",
        description: "MacBooks from 2015 to 2019 that may no longer receive the newest macOS updates but still function.",
        guidance: "Assessed on remaining parts and utility value.",
      },
      {
        status: "Damaged / Faulty",
        title: "Hardware Faults & Warnings",
        description: "Faulty butterfly/scissors keys, battery service prompts, cracked Retina glass or logic board issues.",
        guidance: "Eligible for parts and salvage review.",
      },
    ],
    faqsHeading: "MACBOOK SELLING QUESTIONS",
    faqs: [
      {
        id: "mac-01",
        question: "Can I sell an older Intel-based MacBook in Hyderabad?",
        answer:
          "Yes. We review Intel MacBooks from 2015 through 2020. While Apple Silicon models command higher market demand, working Intel laptops still carry salvage and secondary-market utility value.",
      },
      {
        id: "mac-02",
        question: "Do you evaluate M-series MacBook Air and Pro laptops?",
        answer:
          "Yes, we actively evaluate MacBook Air and MacBook Pro laptops powered by M1, M2, M3, and M4 chips. Higher unified memory configurations (16GB/32GB) and larger storage tiers (512GB/1TB+) are especially desirable.",
      },
      {
        id: "mac-03",
        question: "What affects my MacBook's valuation most?",
        answer:
          "The main factors are chip generation (Apple Silicon vs Intel), unified RAM capacity, battery health percentage/cycle count, and the cosmetic condition of the Retina screen and aluminum chassis.",
      },
      {
        id: "mac-04",
        question: "Can I submit a MacBook with a battery service warning?",
        answer:
          "Yes. Many older MacBooks display 'Service Recommended' after 500–1000 charge cycles. You can note this in our quotation form so our team can evaluate the device factoring in battery replacement costs.",
      },
      {
        id: "mac-05",
        question: "What should I do before handing over my MacBook?",
        answer:
          "Before handover, back up your personal files, sign out of Apple ID / iCloud, turn off 'Find My Mac', and perform a clean macOS factory reset so your private data remains completely protected.",
      },
    ],
    closingCta: {
      line1: "Ready to sell",
      line2: "your MacBook?",
      description:
        "Tell us about your MacBook Air or Pro and request a transparent offer based on its model, chip and condition in Hyderabad.",
    },
  },

  dell: {
    id: "dell",
    displayName: "Dell",
    slug: "dell-laptops",
    route: "/what-we-buy/dell-laptops",
    brandKey: "dell",
    eyebrow: "SELL YOUR DELL LAPTOP / HYDERABAD",
    h1: {
      normal: "Sell your",
      highlight: "Dell laptop.",
    },
    heroDesc:
      "Have a Dell Inspiron, Latitude, XPS, Alienware or Vostro laptop to sell? Share its specifications and condition with Laptop Becho to request an accurate, transparent offer across Hyderabad.",
    ctaQuoteLabel: "Get My Dell Quote",
    exploreModelsLabel: "Explore Dell Models",
    seoTitle: "Sell Dell Laptop in Hyderabad | Sell Used Dell Laptops | Laptop Becho",
    seoDesc:
      "Sell your used Dell Inspiron, Latitude, XPS or other Dell laptop in Hyderabad. Share its model, specifications and condition to request a transparent offer.",
    canonical: "https://laptopbecho.in/what-we-buy/dell-laptops",
    logo: "/brands/dell.svg",
    logoWidth: 300,
    logoHeight: 300,
    heroImage: "/images/brand-hero-dell.png",
    modelFamiliesHeading: "DELL LAPTOP FAMILIES WE CONSIDER",
    modelFamiliesDesc:
      "From enterprise Latitude fleets to flagship XPS ultrabooks and everyday Inspiron laptops, we review all major Dell model families.",
    modelFamilies: [
      {
        series: "Dell XPS",
        badge: "Premium Executive Ultrabook",
        description:
          "XPS 13, 15 and 17 laptops with CNC machined aluminum, carbon-fiber palm rests and high-resolution InfinityEdge displays.",
        idealFor: "Executives, Designers & Content Creators",
      },
      {
        series: "Dell Latitude",
        badge: "Enterprise Business Fleet",
        description:
          "Latitude 3000, 5000, 7000 and 9000 series business notebooks built with enterprise-grade durability and remote manageability.",
        idealFor: "Corporate Offices, Startups & IT Departments",
      },
      {
        series: "Dell Inspiron",
        badge: "Everyday Home & Study",
        description:
          "Popular 14, 15 and 16-inch Inspiron laptops featuring Intel Core and AMD Ryzen processors for versatile everyday computing.",
        idealFor: "Students, Families & General Office Tasks",
      },
      {
        series: "Dell G Series & Alienware",
        badge: "Dedicated Gaming Power",
        description:
          "Dell G15, G16 and Alienware m15/m16/x16 laptops powered by dedicated NVIDIA GeForce RTX graphics and advanced thermal cooling.",
        idealFor: "Esports Gamers & 3D Renderers",
      },
      {
        series: "Dell Precision",
        badge: "ISV Mobile Workstation",
        description:
          "Precision 3000, 5000 and 7000 workstations engineered for heavy engineering software, CAD, and data science workloads.",
        idealFor: "Architects, Engineers & Data Scientists",
      },
      {
        series: "Dell Vostro",
        badge: "Small Business Productivity",
        description:
          "Reliable small-business laptops optimized for financial accounting, retail management, and dependable everyday work.",
        idealFor: "Small Business Owners & Commercial Users",
      },
    ],
    valuationFactorsHeading: "WHAT INFLUENCES DELL LAPTOP RESALE VALUE?",
    valuationFactorsDesc:
      "Dell laptops encompass everything from budget student notebooks to $2,000+ mobile workstations. Offers reflect tier, specs, and condition.",
    valuationFactors: [
      {
        number: "01",
        title: "Product Series & Chassis Tier",
        description:
          "Premium XPS and Precision workstations maintain higher market appeal and residual value compared to entry-tier Inspirons.",
        highlight: "XPS & Precision vs Inspiron lines",
      },
      {
        number: "02",
        title: "CPU & GPU Generation",
        description:
          "Recent 11th to 14th Gen Intel Core or AMD Ryzen 5000-8000 series, alongside dedicated NVIDIA RTX graphics, maximize potential offers.",
        highlight: "Processor generation & discrete GPU",
      },
      {
        number: "03",
        title: "RAM & Storage Configuration",
        description:
          "Higher RAM capacities (16GB/32GB) and fast PCIe M.2 NVMe SSDs provide better resale desirability than older mechanical hard drives.",
        highlight: "Expandable DDR4/DDR5 & NVMe SSDs",
      },
      {
        number: "04",
        title: "Hinges, Battery & Screen Condition",
        description:
          "Dell hinge stability, screen bezel integrity, battery health status in BIOS, and original Dell barrel/USB-C chargers preserve offer values.",
        highlight: "Hinge durability, BIOS battery health & charger",
      },
    ],
    conditionGuideHeading: "DELL CONDITIONS WE EVALUATE",
    conditionGuideDesc:
      "Describe your Dell laptop accurately in our quotation form to get a realistic assessment.",
    conditionGuide: [
      {
        status: "Working",
        title: "Fully Operational",
        description: "Boots normally into Windows, battery holds charge, screen has no dead zones, keyboard and touchpad function properly.",
        guidance: "Evaluated for immediate top-bracket resale.",
      },
      {
        status: "Used",
        title: "Standard Daily Wear",
        description: "Normal surface marks on the lid, light keyboard shine, or slight battery degradation over 2–4 years of typical usage.",
        guidance: "Common and easily assessed.",
      },
      {
        status: "Older",
        title: "Legacy Generations",
        description: "Older Dell Inspiron or Latitude models from 2014–2018 with 6th to 8th Gen Intel processors.",
        guidance: "Assessed based on component salvage and utility value.",
      },
      {
        status: "Damaged / Faulty",
        title: "Reported Faults",
        description: "Loose hinges, broken casing, screen lines, missing keycaps, or failing batteries requiring technical review.",
        guidance: "Eligible for parts and refurbishment evaluation.",
      },
    ],
    faqsHeading: "DELL LAPTOP FAQS",
    faqs: [
      {
        id: "dell-01",
        question: "Can I sell my old Dell Inspiron laptop in Hyderabad?",
        answer:
          "Yes. We review Dell Inspiron models of all generations. Whether it is an everyday Inspiron 15 with Core i3 or an Inspiron 16 with Core i7, our team will evaluate its current market value based on specifications.",
      },
      {
        id: "dell-02",
        question: "Do you consider Dell Latitude corporate fleet laptops?",
        answer:
          "Yes. Dell Latitude laptops are highly regarded for business durability. We evaluate individual Latitude laptops as well as bulk office clearances across Hyderabad's IT corridors like Hitec City and Madhapur.",
      },
      {
        id: "dell-03",
        question: "What affects the resale value of a Dell XPS laptop?",
        answer:
          "Dell XPS laptops benefit from premium aluminum and carbon-fiber construction. Factors like 4K/OLED vs FHD screen, processor tier, RAM capacity, and the condition of the battery and palm rest significantly influence the offer.",
      },
      {
        id: "dell-04",
        question: "Can I enquire about a faulty or damaged Dell laptop?",
        answer:
          "Yes. You can specify any hardware faults—such as damaged hinges, screen flicker, or non-working keyboards—in our quotation form so our team can evaluate whether the device is eligible for purchase.",
      },
      {
        id: "dell-05",
        question: "How do I request an offer for my Dell laptop?",
        answer:
          "Click 'Get My Dell Quote', confirm your Dell model and specifications in our 5-step form, and submit your enquiry. Our team will review the details and contact you with a transparent offer.",
      },
    ],
    closingCta: {
      line1: "Ready to sell",
      line2: "your Dell laptop?",
      description:
        "Tell us about your Dell Inspiron, Latitude, XPS or Alienware and request an offer based on its specifications and condition.",
    },
  },

  hp: {
    id: "hp",
    displayName: "HP",
    slug: "hp-laptops",
    route: "/what-we-buy/hp-laptops",
    brandKey: "hp",
    eyebrow: "SELL YOUR HP LAPTOP / HYDERABAD",
    h1: {
      normal: "Sell your",
      highlight: "HP laptop.",
    },
    heroDesc:
      "Looking to sell your HP Pavilion, Envy, Spectre x360, EliteBook, OMEN or Victus laptop in Hyderabad? Share its hardware details with Laptop Becho to get a clear, transparent evaluation.",
    ctaQuoteLabel: "Get My HP Quote",
    exploreModelsLabel: "Explore HP Models",
    seoTitle: "Sell HP Laptop in Hyderabad | Pavilion, Envy & OMEN | Laptop Becho",
    seoDesc:
      "Looking to sell an HP Pavilion, EliteBook, Spectre or OMEN laptop in Hyderabad? Share your HP laptop details and condition to request a fair offer from Laptop Becho.",
    canonical: "https://laptopbecho.in/what-we-buy/hp-laptops",
    logo: "/brands/hp.svg",
    logoWidth: 100,
    logoHeight: 100,
    heroImage: "/images/brand-hero-hp.png",
    modelFamiliesHeading: "HP LAPTOP FAMILIES WE CONSIDER",
    modelFamiliesDesc:
      "From thin and light Spectre convertibles to business EliteBooks and popular Pavilion models, we evaluate all major HP laptop families.",
    modelFamilies: [
      {
        series: "HP Pavilion",
        badge: "Popular Everyday Laptop",
        description:
          "Pavilion 14, 15 and x360 laptops featuring Intel Core or AMD Ryzen processors, popular among students and home users.",
        idealFor: "College Students, Homes & Hybrid Workers",
      },
      {
        series: "HP Envy",
        badge: "Premium Creator Aluminum",
        description:
          "Envy 13, 15 and 16 convertibles with all-metal chassis, 100% sRGB displays, and dedicated graphics for photo and video creators.",
        idealFor: "Creative Freelancers & Content Creators",
      },
      {
        series: "HP Spectre x360",
        badge: "Ultra-Premium Flagship 2-in-1",
        description:
          "Gem-cut CNC aluminum convertible laptops with OLED displays, stylus pen support and executive-tier industrial design.",
        idealFor: "Executives & Demanding Road Warriors",
      },
      {
        series: "HP EliteBook & ProBook",
        badge: "Enterprise Business Workhorse",
        description:
          "EliteBook 800/1000 and ProBook 400 series engineered for corporate security, spill-resistant keyboards and long-term durability.",
        idealFor: "IT Professionals & Corporate Fleets",
      },
      {
        series: "HP OMEN & Victus",
        badge: "High-Refresh Gaming Gear",
        description:
          "OMEN 16/17 and Victus 15/16 gaming rigs equipped with dedicated NVIDIA GeForce RTX graphics and OMEN Tempest Cooling.",
        idealFor: "Competitive Gamers & Streamers",
      },
      {
        series: "HP ZBook",
        badge: "Professional Workstation",
        description:
          "ZBook Studio, Fury and Power workstations designed for CAD modeling, animation rendering, and simulation workloads.",
        idealFor: "Architects, 3D Artists & Engineers",
      },
    ],
    valuationFactorsHeading: "WHAT INFLUENCES HP LAPTOP RESALE VALUE?",
    valuationFactorsDesc:
      "Resale offers vary depending on HP product series, hardware specifications, display panel quality, and overall cosmetic condition.",
    valuationFactors: [
      {
        number: "01",
        title: "Product Series & Build Material",
        description:
          "All-aluminum Spectre and Envy laptops generally retain higher resale demand compared to composite-plastic budget Pavilion models.",
        highlight: "Spectre & Envy vs standard Pavilion",
      },
      {
        number: "02",
        title: "CPU Generation & Graphics Card",
        description:
          "Recent Intel Core i5/i7/i9 or AMD Ryzen 5/7/9 processors alongside dedicated NVIDIA RTX graphics command higher valuation tiers.",
        highlight: "Processor generation & discrete GPU",
      },
      {
        number: "03",
        title: "Display Panel & Touch Digitizer",
        description:
          "OLED, 4K UHD, and 100% sRGB touch digitizers in Spectre/Envy models add value compared to standard HD TN panels.",
        highlight: "OLED / IPS screen condition & touch response",
      },
      {
        number: "04",
        title: "Hinge Mechanism & Battery Health",
        description:
          "HP 360-degree geared hinges, battery cycle wear, and working original HP Smart AC or USB-C adapters help preserve value.",
        highlight: "x360 hinge smoothness & battery status",
      },
    ],
    conditionGuideHeading: "HP LAPTOP CONDITIONS EVALUATED",
    conditionGuideDesc:
      "Describe your HP laptop's condition truthfully to receive a transparent valuation.",
    conditionGuide: [
      {
        status: "Working",
        title: "Fully Functional",
        description: "Powers on immediately, boots into Windows, battery holds dependable charge, and all ports and keys respond.",
        guidance: "Eligible for premium resale valuation.",
      },
      {
        status: "Used",
        title: "Normal Cosmetic Wear",
        description: "Minor lid scuffs, faint keyboard wear, or slight battery wear typical of 2–3 years of dependable daily usage.",
        guidance: "Standard used market category.",
      },
      {
        status: "Older",
        title: "Previous Generation HP Laptops",
        description: "Older HP laptops (2014–2018) with 6th to 8th Gen Intel processors or older AMD APUs.",
        guidance: "Assessed based on component and utility value.",
      },
      {
        status: "Damaged / Faulty",
        title: "Reported Faults & Defects",
        description: "Broken hinges, cracked casing, battery swelling, screen display artifacts, or keyboard malfunctions.",
        guidance: "Reviewed for parts recovery and repair eligibility.",
      },
    ],
    faqsHeading: "HP LAPTOP FAQS",
    faqs: [
      {
        id: "hp-01",
        question: "Can I sell an HP Pavilion or budget 15s laptop in Hyderabad?",
        answer:
          "Yes. HP Pavilion and 15s series laptops are among the most common devices we evaluate. We review them based on processor generation, RAM, storage, and current working condition.",
      },
      {
        id: "hp-02",
        question: "Do you buy HP EliteBook corporate laptops?",
        answer:
          "Yes. HP EliteBook and ProBook business laptops are highly durable and retain good secondary-market interest. We evaluate both single business laptops and corporate fleet clearances across Hyderabad.",
      },
      {
        id: "hp-03",
        question: "What influences the resale price of an HP Spectre x360?",
        answer:
          "HP Spectre x360 laptops are flagship convertibles. Factors like OLED screen clarity, 360-degree hinge smoothness, included HP Tilt Pen, battery health, and aluminum body condition heavily influence the final offer.",
      },
      {
        id: "hp-04",
        question: "Can I sell an HP OMEN or Victus gaming laptop?",
        answer:
          "Yes. We evaluate HP OMEN and Victus gaming rigs. Specifications like dedicated NVIDIA RTX graphics, high-refresh display panels (144Hz/165Hz/240Hz), and healthy cooling fans are key factors.",
      },
      {
        id: "hp-05",
        question: "What should I prepare before selling my HP laptop?",
        answer:
          "Back up all your documents, sign out of Microsoft accounts, remove any BIOS or power-on passwords, and perform a factory reset via Windows Settings so your data is completely wiped.",
      },
    ],
    closingCta: {
      line1: "Ready to sell",
      line2: "your HP laptop?",
      description:
        "Tell us about your HP Pavilion, Envy, Spectre, EliteBook or OMEN and request a fair valuation in Hyderabad.",
    },
  },

  lenovo: {
    id: "lenovo",
    displayName: "Lenovo",
    slug: "lenovo-laptops",
    route: "/what-we-buy/lenovo-laptops",
    brandKey: "lenovo",
    eyebrow: "SELL YOUR LENOVO LAPTOP / HYDERABAD",
    h1: {
      normal: "Sell your",
      highlight: "Lenovo laptop.",
    },
    heroDesc:
      "Selling a Lenovo ThinkPad, IdeaPad, Yoga, Legion or LOQ laptop in Hyderabad? Share its specifications and condition with Laptop Becho to request an accurate, transparent valuation.",
    ctaQuoteLabel: "Get My Lenovo Quote",
    exploreModelsLabel: "Explore Lenovo Models",
    seoTitle: "Sell Lenovo Laptop in Hyderabad | ThinkPad, Legion & IdeaPad | Laptop Becho",
    seoDesc:
      "Sell your used Lenovo ThinkPad, IdeaPad, Legion or Yoga laptop in Hyderabad. Share its specifications and condition to request a transparent valuation.",
    canonical: "https://laptopbecho.in/what-we-buy/lenovo-laptops",
    logo: "/brands/lenovo.svg",
    logoWidth: 500,
    logoHeight: 105,
    heroImage: "/images/brand-hero-lenovo.png",
    modelFamiliesHeading: "LENOVO LAPTOP FAMILIES WE CONSIDER",
    modelFamiliesDesc:
      "From enterprise ThinkPads known for durability to esports Legion gaming rigs and flexible Yoga laptops, we cover all Lenovo lineups.",
    modelFamilies: [
      {
        series: "Lenovo ThinkPad",
        badge: "Enterprise Industry Standard",
        description:
          "X1 Carbon, T-Series, E-Series and P-Series laptops with military-grade testing, TrackPoint navigation and legendary keyboards.",
        idealFor: "Developers, Corporate Fleets & Consultants",
      },
      {
        series: "Lenovo IdeaPad",
        badge: "Popular Everyday Notebook",
        description:
          "IdeaPad Slim 3, Slim 5 and Pro models providing reliable Intel and AMD computing for college, family, and home office use.",
        idealFor: "Students, General Users & Home Offices",
      },
      {
        series: "Lenovo Legion & LOQ",
        badge: "High-Performance Gaming",
        description:
          "Legion Pro 5/7, Legion Slim and LOQ laptops engineered with Coldfront thermal cooling and dedicated NVIDIA GeForce RTX graphics.",
        idealFor: "Hardcore Gamers & Digital Artists",
      },
      {
        series: "Lenovo Yoga",
        badge: "Premium Flexible Convertible",
        description:
          "Yoga 7i, 9i and Slim series laptops with vibrant 2-in-1 touchscreens, Bowers & Wilkins soundbars, and premium all-metal chassis.",
        idealFor: "Content Creators & Mobile Executives",
      },
      {
        series: "Lenovo ThinkBook",
        badge: "Modern Business Agility",
        description:
          "Aluminum hybrid laptops blending consumer aesthetics with enterprise security for growing businesses and startups.",
        idealFor: "Entrepreneurs & Modern Professionals",
      },
    ],
    valuationFactorsHeading: "WHAT INFLUENCES LENOVO RESALE VALUE?",
    valuationFactorsDesc:
      "ThinkPads and Legion gaming rigs retain strong residual interest, while entry IdeaPads are evaluated on core hardware specs and working status.",
    valuationFactors: [
      {
        number: "01",
        title: "Product Series & Build Durability",
        description:
          "ThinkPad X1 Carbon and Legion gaming laptops maintain higher resale value than entry-level polycarbonate IdeaPad models.",
        highlight: "ThinkPad & Legion vs standard IdeaPad",
      },
      {
        number: "02",
        title: "Processor Tier & Generation",
        description:
          "Modern Intel Core Ultra, 12th–14th Gen Core, or AMD Ryzen 5000–8000 series processors yield better market desirability.",
        highlight: "CPU generation & core performance",
      },
      {
        number: "03",
        title: "RAM & Storage Upgradability",
        description:
          "Dual SO-DIMM RAM capacity (16GB/32GB) and high-speed PCIe NVMe SSDs provide better resale value than soldered base configurations.",
        highlight: "RAM capacity & NVMe storage speed",
      },
      {
        number: "04",
        title: "Keyboard & Physical Condition",
        description:
          "Signature ThinkPad keyboard tactility, intact TrackPoint, working webcam privacy shutters, and battery health contribute to the offer.",
        highlight: "TrackPoint, keyboard feel & hinge firmness",
      },
    ],
    conditionGuideHeading: "LENOVO LAPTOP CONDITIONS",
    conditionGuideDesc:
      "All conditions are eligible for assessment. Accurate disclosure ensures smooth evaluation.",
    conditionGuide: [
      {
        status: "Working",
        title: "Fully Functional",
        description: "Booting quickly, battery holding charge, display free of dead pixels, and all keys and ports operating normally.",
        guidance: "Assessed at top-tier current market rates.",
      },
      {
        status: "Used",
        title: "Everyday Signs of Use",
        description: "Minor lid marks, light keycap shine, or typical battery cycle depletion after 2–4 years of regular work.",
        guidance: "Extremely common; evaluated fairly.",
      },
      {
        status: "Older",
        title: "Previous Generation ThinkPads & IdeaPads",
        description: "Laptops from 2014–2018 with older Core i3/i5/i7 chips or legacy AMD processors.",
        guidance: "Evaluated for parts and secondary utility value.",
      },
      {
        status: "Damaged / Faulty",
        title: "Physical or Component Issues",
        description: "Worn hinges, broken power jacks, cracked screens, non-working keys, or motherboard faults.",
        guidance: "Eligible for parts salvage review.",
      },
    ],
    faqsHeading: "LENOVO LAPTOP FAQS",
    faqs: [
      {
        id: "len-01",
        question: "Can I sell a used Lenovo ThinkPad in Hyderabad?",
        answer:
          "Yes. Lenovo ThinkPads are among our most requested laptops. We review ThinkPad X1 Carbon, T-Series, E-Series, and P-Series models from both individual sellers and corporate bulk upgrades.",
      },
      {
        id: "len-02",
        question: "Do you consider older Lenovo IdeaPad laptops?",
        answer:
          "Yes. We evaluate IdeaPad Slim 3, 5, and older IdeaPad models. Even if your IdeaPad is 4–6 years old, our team can review its specifications and offer a fair residual valuation.",
      },
      {
        id: "len-03",
        question: "Can I enquire about a Lenovo Legion gaming laptop?",
        answer:
          "Yes. Lenovo Legion Pro 5, 7, and LOQ gaming laptops with dedicated NVIDIA RTX graphics are in high demand. We evaluate them factoring in GPU wattage, screen refresh rate, and thermal condition.",
      },
      {
        id: "len-04",
        question: "How does laptop generation influence my Lenovo offer?",
        answer:
          "Newer generations supporting Windows 11 with multi-core processors command stronger resale prices, while older dual-core models are evaluated primarily for salvage and entry-level utility.",
      },
      {
        id: "len-05",
        question: "Can I sell a Lenovo laptop that needs repair?",
        answer:
          "Yes. If your Lenovo laptop has a cracked screen, bad battery, or damaged hinge, describe the fault in our form so our team can evaluate whether it is viable for component recovery.",
      },
    ],
    closingCta: {
      line1: "Ready to sell",
      line2: "your Lenovo laptop?",
      description:
        "Tell us about your ThinkPad, IdeaPad, Legion or Yoga and get a transparent evaluation across Hyderabad.",
    },
  },

  asus: {
    id: "asus",
    displayName: "ASUS",
    slug: "asus-laptops",
    route: "/what-we-buy/asus-laptops",
    brandKey: "asus",
    eyebrow: "SELL YOUR ASUS LAPTOP / HYDERABAD",
    h1: {
      normal: "Sell your",
      highlight: "ASUS laptop.",
    },
    heroDesc:
      "Own an ASUS Zenbook, Vivobook, TUF Gaming, ROG Zephyrus or ROG Strix laptop? Connect with Laptop Becho for an individual review and transparent resale offer across Hyderabad.",
    ctaQuoteLabel: "Get My ASUS Quote",
    exploreModelsLabel: "Explore ASUS Models",
    seoTitle: "Sell ASUS Laptop in Hyderabad | ROG, Zenbook & TUF Gaming | Laptop Becho",
    seoDesc:
      "Sell your ASUS Vivobook, Zenbook, TUF Gaming or ROG laptop in Hyderabad. Submit your device details to receive a clear, individual evaluation from Laptop Becho.",
    canonical: "https://laptopbecho.in/what-we-buy/asus-laptops",
    logo: "/brands/asus.svg",
    logoWidth: 501,
    logoHeight: 107,
    heroImage: "/images/sell-hero-composition.png",
    modelFamiliesHeading: "ASUS LAPTOP FAMILIES WE CONSIDER",
    modelFamiliesDesc:
      "From cutting-edge ROG and TUF gaming machines to OLED Zenbooks and everyday Vivobooks, we review the complete ASUS portfolio.",
    modelFamilies: [
      {
        series: "ASUS ROG (Republic of Gamers)",
        badge: "Enthusiast Esports Flagship",
        description:
          "Zephyrus G14/G16, Strix SCAR and Flow laptops featuring liquid metal cooling, high-refresh Nebula displays and top-tier RTX GPUs.",
        idealFor: "Esports Gamers, Game Developers & Streamers",
      },
      {
        series: "ASUS TUF Gaming",
        badge: "Military-Grade Gaming Value",
        description:
          "TUF Gaming A15, F15, A16 and F16 laptops engineered with MIL-STD-810H durability, dual fans and high-wattage GeForce RTX graphics.",
        idealFor: "Students & Gamers Seeking Durability",
      },
      {
        series: "ASUS Zenbook",
        badge: "Premium OLED Ultrabook",
        description:
          "Zenbook 14 OLED, Zenbook Pro Duo and S13 models with ultra-slim aluminum builds, Harman Kardon audio and vibrant OLED panels.",
        idealFor: "Executives, Photographers & Creators",
      },
      {
        series: "ASUS Vivobook",
        badge: "Mainstream Everyday Computing",
        description:
          "Vivobook 14, 15, Pro OLED and Go models combining lightweight portability, colorful designs, and modern Intel/AMD processors.",
        idealFor: "College Students & General Productivity",
      },
      {
        series: "ASUS ExpertBook & ProArt",
        badge: "Enterprise & Studio Workstations",
        description:
          "Ultra-lightweight enterprise business laptops and color-accurate ProArt Studiobook creator workstations.",
        idealFor: "Enterprise Fleets & Professional Video Colorists",
      },
    ],
    valuationFactorsHeading: "WHAT INFLUENCES ASUS LAPTOP RESALE VALUE?",
    valuationFactorsDesc:
      "ASUS laptops span ultra-light OLED convertibles to heavy 17-inch gaming laptops. Valuation depends on GPU, display type, and thermal condition.",
    valuationFactors: [
      {
        number: "01",
        title: "Dedicated GPU & Power Wattage",
        description:
          "NVIDIA GeForce RTX 40/30 series graphics cards with high TGP wattage significantly influence gaming laptop offers.",
        highlight: "RTX 4090/4080/4070/4060/4050 vs integrated",
      },
      {
        number: "02",
        title: "Display Technology (OLED / Nebula)",
        description:
          "ASUS Lumina OLED panels and high-refresh Nebula displays (144Hz–240Hz) command stronger secondary demand than standard panels.",
        highlight: "OLED clarity & refresh rate (Hz)",
      },
      {
        number: "03",
        title: "CPU Generation & Architecture",
        description:
          "Intel Core Ultra, 12th–14th Gen Core, or AMD Ryzen 7000–8000 series processors maximize potential evaluation offers.",
        highlight: "Processor generation & multi-core speed",
      },
      {
        number: "04",
        title: "Thermal System & Chassis Health",
        description:
          "Healthy cooling fans, absence of thermal throttling, clean ErgoLift hinges, and intact RGB keyboard backlighting preserve value.",
        highlight: "Cooling fan status, ErgoLift hinge & chassis",
      },
    ],
    conditionGuideHeading: "ASUS LAPTOP CONDITIONS",
    conditionGuideDesc:
      "Select your ASUS laptop's condition accurately to receive an honest, transparent quotation.",
    conditionGuide: [
      {
        status: "Working",
        title: "Fully Functional",
        description: "Boots without errors, battery health is sound, display has no burn-in or lines, and both cooling fans spin quietly.",
        guidance: "Evaluated at current high market rates.",
      },
      {
        status: "Used",
        title: "Normal Everyday Wear",
        description: "Minor scuffs on the lid, slight keycap wear from gaming/typing, or moderate battery wear over 2–3 years.",
        guidance: "Standard used hardware evaluation.",
      },
      {
        status: "Older",
        title: "Previous Generation Models",
        description: "Older ASUS Vivobook or FX-series gaming laptops from 2015–2018 with older GTX 1050/1060 graphics.",
        guidance: "Evaluated for parts and budget utility value.",
      },
      {
        status: "Damaged / Faulty",
        title: "Hardware Faults",
        description: "Broken screen hinge, fan grinding noise, burnt charging port, missing keys, or battery failure.",
        guidance: "Assessed for spare parts and salvage.",
      },
    ],
    faqsHeading: "ASUS LAPTOP FAQS",
    faqs: [
      {
        id: "asu-01",
        question: "Do you buy ASUS ROG and TUF gaming laptops in Hyderabad?",
        answer:
          "Yes. ASUS ROG Strix, Zephyrus, and TUF Gaming laptops are among our most popular enquiries. We assess them based on processor, NVIDIA RTX GPU tier, display refresh rate, and overall thermal condition.",
      },
      {
        id: "asu-02",
        question: "What affects the resale value of an ASUS Zenbook OLED?",
        answer:
          "ASUS Zenbook OLED resale is heavily influenced by the condition of the OLED panel (no burn-in or dead pixels), battery health, ErgoLift hinge firmness, and cosmetic condition of the slim aluminum body.",
      },
      {
        id: "asu-03",
        question: "Can I sell an ASUS Vivobook with minor cosmetic scratches?",
        answer:
          "Yes. Normal cosmetic marks from everyday college or office use are expected. As long as the device functions properly, it is eligible for a competitive resale offer.",
      },
      {
        id: "asu-04",
        question: "How do dedicated graphics cards influence ASUS laptop pricing?",
        answer:
          "Dedicated GPUs like NVIDIA GeForce RTX 3050, 4060, or 4070 significantly increase resale appeal for gaming and video editing, yielding higher offers than integrated graphics models.",
      },
      {
        id: "asu-05",
        question: "What should I prepare before handing over my ASUS laptop?",
        answer:
          "Back up personal files, sign out of your Microsoft and ASUS ROG Armory Crate accounts, and perform a factory reset so the laptop is ready for verification.",
      },
    ],
    closingCta: {
      line1: "Ready to sell",
      line2: "your ASUS laptop?",
      description:
        "Tell us about your Zenbook, Vivobook, TUF or ROG laptop and get a transparent evaluation across Hyderabad.",
    },
  },

  acer: {
    id: "acer",
    displayName: "Acer",
    slug: "acer-laptops",
    route: "/what-we-buy/acer-laptops",
    brandKey: "acer",
    eyebrow: "SELL YOUR ACER LAPTOP / HYDERABAD",
    h1: {
      normal: "Sell your",
      highlight: "Acer laptop.",
    },
    heroDesc:
      "Have an Acer Aspire, Swift, Nitro or Predator laptop to sell? Submit your specifications and condition to Laptop Becho for a straightforward, transparent evaluation in Hyderabad.",
    ctaQuoteLabel: "Get My Acer Quote",
    exploreModelsLabel: "Explore Acer Models",
    seoTitle: "Sell Acer Laptop in Hyderabad | Nitro, Predator & Aspire | Laptop Becho",
    seoDesc:
      "Looking to sell an Acer Aspire, Swift, Nitro or Predator laptop in Hyderabad? Share your device specifications and condition to request an offer from Laptop Becho.",
    canonical: "https://laptopbecho.in/what-we-buy/acer-laptops",
    logo: "/brands/acer.svg",
    logoWidth: 4151,
    logoHeight: 1000,
    heroImage: "/images/section08-laptop-clean.png",
    modelFamiliesHeading: "ACER LAPTOP FAMILIES WE CONSIDER",
    modelFamiliesDesc:
      "From popular Acer Nitro gaming rigs to ultra-light Swift notebooks and dependable Aspire machines, we evaluate all Acer models.",
    modelFamilies: [
      {
        series: "Acer Nitro",
        badge: "Mainstream Gaming Champion",
        description:
          "Nitro 5, Nitro 16 and Nitro 17 laptops with dual-fan cooling, RGB keyboards and dedicated NVIDIA GeForce RTX graphics.",
        idealFor: "Gamers, Engineering Students & Streamers",
      },
      {
        series: "Acer Predator",
        badge: "Extreme Gaming Flagship",
        description:
          "Predator Helios 16/18 and Triton 14/17 models featuring metal AeroBlade 3D fans, high-wattage GPUs and Mini-LED displays.",
        idealFor: "Enthusiast Gamers & 3D Renderers",
      },
      {
        series: "Acer Aspire",
        badge: "Dependable Daily Workhorse",
        description:
          "Aspire 3, 5 and 7 laptops featuring Intel Core and AMD Ryzen chips, widely used across homes, schools and offices.",
        idealFor: "Students, Accounting & Everyday Computing",
      },
      {
        series: "Acer Swift",
        badge: "Featherweight OLED Ultrabook",
        description:
          "Swift 3, Swift Go and Swift Edge models with slim magnesium-aluminum bodies, high-res OLED panels and long battery life.",
        idealFor: "Mobile Professionals & Frequent Travelers",
      },
      {
        series: "Acer TravelMate & Spin",
        badge: "Business & 2-in-1 Flexibility",
        description:
          "Durable business-focused TravelMate notebooks and 360-degree convertible touchscreen Spin laptops.",
        idealFor: "Corporate Fleets & Creative Note-Takers",
      },
    ],
    valuationFactorsHeading: "WHAT INFLUENCES ACER LAPTOP RESALE VALUE?",
    valuationFactorsDesc:
      "Offers depend on whether your Acer laptop is an everyday Aspire, an ultra-thin Swift, or a high-spec Nitro/Predator gaming rig.",
    valuationFactors: [
      {
        number: "01",
        title: "Product Series & Intended Use",
        description:
          "Predator and Nitro gaming laptops, as well as Swift OLED ultrabooks, retain higher secondary demand than budget Aspire 3 laptops.",
        highlight: "Predator/Nitro vs Aspire series",
      },
      {
        number: "02",
        title: "GPU & Processor Configuration",
        description:
          "Dedicated NVIDIA GeForce RTX graphics and recent multi-core Intel or AMD processors significantly enhance the potential offer.",
        highlight: "RTX graphics vs integrated GPU",
      },
      {
        number: "03",
        title: "Storage & RAM Expandability",
        description:
          "Acer's dual-slot RAM expandability and dual M.2 SSD slots help maintain resale utility for upgrading buyers.",
        highlight: "DDR4/DDR5 capacity & SSD speed",
      },
      {
        number: "04",
        title: "Cooling Health & Physical Condition",
        description:
          "CoolBoost fan functionality, hinge integrity, screen backlighting, and working original Acer power brick preserve offer value.",
        highlight: "Fan noise, screen hinges & charger",
      },
    ],
    conditionGuideHeading: "ACER CONDITIONS WE EVALUATE",
    conditionGuideDesc:
      "Tell us your Acer laptop's condition accurately for an honest, realistic valuation.",
    conditionGuide: [
      {
        status: "Working",
        title: "Fully Functional",
        description: "Boots without issues, battery holds reliable charge, screen is crisp, keyboard and touchpad respond normally.",
        guidance: "Assessed at current top market rates.",
      },
      {
        status: "Used",
        title: "Everyday Signs of Use",
        description: "Light scratches on lid, minor keycap wear, or normal battery capacity drop over 2–4 years of regular use.",
        guidance: "Standard used market category.",
      },
      {
        status: "Older",
        title: "Previous Generation Acer Laptops",
        description: "Older Acer Aspire laptops from 2014–2018 with Core i3/i5 5th–8th Gen processors or older AMD APUs.",
        guidance: "Evaluated on remaining component value.",
      },
      {
        status: "Damaged / Faulty",
        title: "Hardware Faults",
        description: "Cracked display, faulty fan, damaged hinge, loose charging pin, or non-functional keyboard.",
        guidance: "Eligible for parts recovery and salvage.",
      },
    ],
    faqsHeading: "ACER LAPTOP FAQS",
    faqs: [
      {
        id: "ace-01",
        question: "Can I sell an Acer Nitro 5 or Predator laptop in Hyderabad?",
        answer:
          "Yes. Acer Nitro 5, Nitro 16, and Predator Helios models are among our most active enquiries. We evaluate them based on GPU tier, processor, display refresh rate, and cooling performance.",
      },
      {
        id: "ace-02",
        question: "Do you evaluate older Acer Aspire laptops?",
        answer:
          "Yes. Acer Aspire 3, 5, and 7 models of various generations are eligible. Even older models with 7th or 8th Gen Intel processors are reviewed for parts and secondary utility value.",
      },
      {
        id: "ace-03",
        question: "What affects the resale valuation of an Acer Swift laptop?",
        answer:
          "Acer Swift resale depends on whether it features an OLED or IPS screen, processor generation, battery wear percentage, and the physical condition of the slim aluminum/magnesium frame.",
      },
      {
        id: "ace-04",
        question: "Can I sell an Acer laptop with battery or charger issues?",
        answer:
          "Yes. You can mention any battery degradation or missing adapter in our form. Our team will review the device factoring in battery replacement costs.",
      },
      {
        id: "ace-05",
        question: "How quickly can I get my Acer laptop evaluated?",
        answer:
          "Submitting your details online takes only 2 minutes. Our Hyderabad team reviews enquiries promptly and discusses an offer based on your device's exact specifications.",
      },
    ],
    closingCta: {
      line1: "Ready to sell",
      line2: "your Acer laptop?",
      description:
        "Tell us about your Acer Aspire, Swift, Nitro or Predator and request an offer based on its condition in Hyderabad.",
    },
  },

  msi: {
    id: "msi",
    displayName: "MSI",
    slug: "msi-laptops",
    route: "/what-we-buy/msi-laptops",
    brandKey: "msi",
    eyebrow: "SELL YOUR MSI LAPTOP / HYDERABAD",
    h1: {
      normal: "Sell your",
      highlight: "MSI laptop.",
    },
    heroDesc:
      "Selling an MSI Modern, Prestige, Katana, Stealth, Raider or Thin gaming laptop? Laptop Becho provides expert evaluation for creator and gaming machines across Hyderabad.",
    ctaQuoteLabel: "Get My MSI Quote",
    exploreModelsLabel: "Explore MSI Models",
    seoTitle: "Sell MSI Laptop in Hyderabad | Katana, Stealth & Modern | Laptop Becho",
    seoDesc:
      "Sell your used MSI gaming or creator laptop in Hyderabad. Submit your MSI Katana, Stealth, Modern or Raider details to request a fair offer from Laptop Becho.",
    canonical: "https://laptopbecho.in/what-we-buy/msi-laptops",
    logo: "/brands/msi.svg",
    logoWidth: 473,
    logoHeight: 119,
    heroImage: "/images/sell-step-laptop-clean.png",
    modelFamiliesHeading: "MSI LAPTOP FAMILIES WE CONSIDER",
    modelFamiliesDesc:
      "From high-FPS Katana and Raider gaming rigs to ultra-portable Prestige and Modern laptops, we review all MSI hardware.",
    modelFamilies: [
      {
        series: "MSI Katana & Sword",
        badge: "Esports Gaming Workhorse",
        description:
          "Katana 15, 17 and Sword series laptops packed with high-TGP NVIDIA GeForce RTX graphics and Cooler Boost 5 multi-pipe cooling.",
        idealFor: "Hardcore PC Gamers & Streamers",
      },
      {
        series: "MSI Stealth & Raider",
        badge: "Flagship Extreme Power",
        description:
          "Stealth 14/16 Studio and Raider GE68/78 models with magnesium-aluminum chassis, Mini-LED displays and desktop-class performance.",
        idealFor: "Enthusiasts, 3D Animators & Game Devs",
      },
      {
        series: "MSI Modern & Prestige",
        badge: "Sleek Executive Productivity",
        description:
          "Modern 14/15 and Prestige 13/16 laptops combining ultra-lightweight portability with powerful Intel Core Ultra and AMD Ryzen processors.",
        idealFor: "Business Executives & Content Creators",
      },
      {
        series: "MSI Thin Series (GF63 / Thin 15)",
        badge: "Budget-Friendly Slim Gaming",
        description:
          "Popular lightweight gaming notebooks featuring red-backlit keyboards, dedicated GTX/RTX graphics and brushed aluminum lids.",
        idealFor: "College Gamers & Entry-Level Creators",
      },
      {
        series: "MSI Creator Series",
        badge: "Studio Color-Accurate Rig",
        description:
          "Factory-calibrated Delta-E < 2 True Pixel displays, vapor chamber cooling, and NVIDIA Studio certification for creative professionals.",
        idealFor: "Video Editors, VFX Artists & Architects",
      },
    ],
    valuationFactorsHeading: "WHAT INFLUENCES MSI RESALE VALUE?",
    valuationFactorsDesc:
      "MSI laptops are heavily performance-focused. Discrete GPU wattage, display resolution, and thermal condition dominate resale offers.",
    valuationFactors: [
      {
        number: "01",
        title: "GPU Generation & Wattage (TGP)",
        description:
          "Full-power NVIDIA GeForce RTX 4080, 4070 or 3060 graphics cards command substantially higher offers than budget or entry variants.",
        highlight: "RTX 40/30 Series GPU & TGP wattage",
      },
      {
        number: "02",
        title: "Display Resolution & Refresh Rate",
        description:
          "QHD 240Hz, 4K Mini-LED, and color-calibrated panels retain stronger market interest than standard 60Hz or base 144Hz FHD screens.",
        highlight: "Panel resolution, refresh rate & color gamut",
      },
      {
        number: "03",
        title: "Thermal System & Fan Condition",
        description:
          "Cooler Boost fan health, absence of severe thermal throttling, and clean heat-sink exhausts protect device value.",
        highlight: "Cooler Boost fan health & thermal performance",
      },
      {
        number: "04",
        title: "Chassis & Hinge Durability",
        description:
          "Firm screen hinges, working per-key RGB or red backlighting, uncracked bottom casing, and original high-wattage power adapter.",
        highlight: "Hinge firmness, keyboard RGB & power brick",
      },
    ],
    conditionGuideHeading: "MSI LAPTOP CONDITIONS",
    conditionGuideDesc:
      "Select your MSI laptop's condition truthfully in our form for an accurate valuation.",
    conditionGuide: [
      {
        status: "Working",
        title: "Fully Functional",
        description: "Boots fast into Windows, runs GPU-intensive tasks without crashing, battery holds charge, screen and fans operate well.",
        guidance: "Evaluated at top current market rates.",
      },
      {
        status: "Used",
        title: "Everyday Gaming Signs",
        description: "Minor lid scuffs, WASD keycap shine from gaming, or normal battery wear after 2–3 years of usage.",
        guidance: "Standard used hardware evaluation.",
      },
      {
        status: "Older",
        title: "Previous Generation Models",
        description: "Older MSI GP, GL or GE models from 2015–2018 with 7th/8th Gen Intel chips and GTX 10-series graphics.",
        guidance: "Assessed based on component and utility value.",
      },
      {
        status: "Damaged / Faulty",
        title: "Hardware Faults",
        description: "Loose or cracked screen hinges, loud fan rattling, thermal shutdown, broken screen, or dead keyboard.",
        guidance: "Reviewed for parts and salvage value.",
      },
    ],
    faqsHeading: "MSI LAPTOP FAQS",
    faqs: [
      {
        id: "msi-01",
        question: "Do you buy MSI gaming laptops like Katana and Stealth in Hyderabad?",
        answer:
          "Yes. MSI Katana, Stealth, Raider, and Thin gaming laptops are actively evaluated. We assess them based on processor, NVIDIA RTX GPU tier, display refresh rate, and thermal condition.",
      },
      {
        id: "msi-02",
        question: "Can I sell an MSI Modern or Prestige series ultrabook?",
        answer:
          "Yes. We review MSI's business and productivity laptops including Modern 14/15 and Prestige series models with Intel Core or AMD Ryzen processors.",
      },
      {
        id: "msi-03",
        question: "What affects the resale valuation of an MSI laptop?",
        answer:
          "The most critical factors are the dedicated GPU model (e.g. RTX 4060 vs GTX 1650), processor generation, RAM/SSD configuration, display panel quality, and the condition of the hinges and cooling fans.",
      },
      {
        id: "msi-04",
        question: "Does thermal throttling or loud fan noise affect my MSI offer?",
        answer:
          "If the laptop requires internal cleaning or thermal repasting, our team factors that in. Please describe any fan noise or overheating symptoms in the form so we can provide an accurate quote.",
      },
      {
        id: "msi-05",
        question: "How do I hand over my MSI laptop in Hyderabad?",
        answer:
          "Once you accept an offer, our team arranges a convenient handover. We verify the physical device and specifications and complete payment via your preferred mode.",
      },
    ],
    closingCta: {
      line1: "Ready to sell",
      line2: "your MSI laptop?",
      description:
        "Tell us about your MSI Katana, Stealth, Raider, Modern or Thin and get a transparent evaluation across Hyderabad.",
    },
  },

  samsung: {
    id: "samsung",
    displayName: "Samsung",
    slug: "samsung-laptops",
    route: "/what-we-buy/samsung-laptops",
    brandKey: "samsung",
    eyebrow: "SELL YOUR SAMSUNG LAPTOP / HYDERABAD",
    h1: {
      normal: "Sell your",
      highlight: "Samsung laptop.",
    },
    heroDesc:
      "Have a Samsung Galaxy Book, Galaxy Book Pro, 360 or Galaxy Book Ultra to sell? Share its specifications and condition to request a transparent offer in Hyderabad.",
    ctaQuoteLabel: "Get My Samsung Quote",
    exploreModelsLabel: "Explore Galaxy Book Models",
    seoTitle: "Sell Samsung Laptop in Hyderabad | Galaxy Book & Pro | Laptop Becho",
    seoDesc:
      "Sell your used Samsung Galaxy Book, Galaxy Book Pro or Galaxy Book Ultra in Hyderabad. Share your device details to receive a clear evaluation from Laptop Becho.",
    canonical: "https://laptopbecho.in/what-we-buy/samsung-laptops",
    logo: "/brands/samsung.svg",
    logoWidth: 7051,
    logoHeight: 1080,
    heroImage: "/images/the-becho-way-hero-devices.png",
    modelFamiliesHeading: "SAMSUNG GALAXY BOOK FAMILIES WE CONSIDER",
    modelFamiliesDesc:
      "From ultra-slim Dynamic AMOLED Galaxy Book Pro convertibles to high-power Galaxy Book Ultra rigs, we review Samsung portable hardware.",
    modelFamilies: [
      {
        series: "Galaxy Book Pro & Pro 360",
        badge: "Ultra-Thin AMOLED 2-in-1",
        description:
          "Featherlight magnesium-aluminum laptops with breathtaking Dynamic AMOLED 2X touchscreens and included S-Pen stylus support.",
        idealFor: "Artists, Note-Takers & Mobile Executives",
      },
      {
        series: "Galaxy Book Ultra",
        badge: "Flagship Creator Powerhouse",
        description:
          "Galaxy Book 3 and 4 Ultra equipped with Intel Core Ultra processors, dedicated NVIDIA GeForce RTX graphics, and 120Hz 3K AMOLED screens.",
        idealFor: "Video Creators & Demanding Professionals",
      },
      {
        series: "Galaxy Book Standard",
        badge: "Premium Everyday Computing",
        description:
          "Galaxy Book 2, 3 and 4 models combining seamless Samsung Galaxy ecosystem connectivity, full aluminum bodies, and Intel Core chips.",
        idealFor: "Samsung Galaxy Users & Everyday Professionals",
      },
      {
        series: "Samsung Notebook Series",
        badge: "Legacy Samsung Laptops",
        description:
          "Earlier generation Samsung Notebook 9, Notebook Plus and Chromebook models evaluated on functional condition and parts utility.",
        idealFor: "Secondary Devices & Legacy Upgraders",
      },
    ],
    valuationFactorsHeading: "WHAT INFLUENCES SAMSUNG LAPTOP VALUE?",
    valuationFactorsDesc:
      "Samsung laptops are prized for their ultra-slim design and industry-leading AMOLED displays. Offers reflect screen quality, generation, and tier.",
    valuationFactors: [
      {
        number: "01",
        title: "Dynamic AMOLED Screen Condition",
        description:
          "Flawless AMOLED displays with zero burn-in, no touch digitizer dead spots, and scratch-free glass maximize potential offers.",
        highlight: "AMOLED / Super AMOLED screen condition",
      },
      {
        number: "02",
        title: "Product Generation & Model Tier",
        description:
          "Recent Galaxy Book 3 and Book 4 series (especially Ultra and Pro 360 models) command significantly higher market value.",
        highlight: "Galaxy Book 3/4 Ultra vs older notebooks",
      },
      {
        number: "03",
        title: "S-Pen & Original Accessories",
        description:
          "Including the original Samsung S-Pen stylus, high-wattage USB-C fast charger, and undamaged ports helps preserve offer value.",
        highlight: "Original S-Pen & USB-C fast charger",
      },
      {
        number: "04",
        title: "Battery Health & Slim Chassis",
        description:
          "Battery cycle retention, absence of bending on the ultra-thin chassis, and smooth 360-degree hinges ensure a premium rating.",
        highlight: "Chassis straightness & battery capacity",
      },
    ],
    conditionGuideHeading: "SAMSUNG CONDITIONS WE EVALUATE",
    conditionGuideDesc:
      "Specify your Samsung laptop's condition truthfully for an accurate, transparent assessment.",
    conditionGuide: [
      {
        status: "Working",
        title: "Fully Functional",
        description: "Boots normally into Windows, AMOLED screen is vibrant without retention, battery holds charge, touch and S-Pen work.",
        guidance: "Assessed at top current market rates.",
      },
      {
        status: "Used",
        title: "Normal Everyday Wear",
        description: "Minor aluminum scuffs, slight keycap shine, or typical battery cycle wear after 2–3 years of regular usage.",
        guidance: "Standard used market category.",
      },
      {
        status: "Older",
        title: "Previous Generation Samsung Laptops",
        description: "Older Samsung Notebook 9 or early Galaxy Book models with 7th–10th Gen Intel processors.",
        guidance: "Evaluated for parts and secondary utility value.",
      },
      {
        status: "Damaged / Faulty",
        title: "Reported Faults",
        description: "Cracked AMOLED glass, non-working touch digitizer, failing battery, bent chassis, or charging issues.",
        guidance: "Assessed for spare parts and salvage.",
      },
    ],
    faqsHeading: "SAMSUNG LAPTOP FAQS",
    faqs: [
      {
        id: "sam-01",
        question: "Can I sell a Samsung Galaxy Book laptop in Hyderabad?",
        answer:
          "Yes. We actively evaluate Samsung Galaxy Book, Galaxy Book Pro, Galaxy Book 360, and Galaxy Book Ultra models across Hyderabad.",
      },
      {
        id: "sam-02",
        question: "Do you evaluate Galaxy Book 360 2-in-1 touchscreen laptops?",
        answer:
          "Yes. We evaluate convertible 360 models. Having an intact touchscreen with no dead spots and the original S-Pen stylus increases resale appeal.",
      },
      {
        id: "sam-03",
        question: "What influences the resale price of a Samsung Galaxy Book Ultra?",
        answer:
          "The Galaxy Book Ultra is a flagship device. Factors like Intel Core Ultra or 13th Gen processor, dedicated NVIDIA RTX 4050/4070 GPU, and pristine 3K AMOLED display condition heavily influence the valuation.",
      },
      {
        id: "sam-04",
        question: "Can I sell an older Samsung notebook?",
        answer:
          "Yes. While modern Galaxy Books command the highest interest, older Samsung Notebook 9 and Notebook Plus laptops are also reviewed for parts and utility value.",
      },
      {
        id: "sam-05",
        question: "What accounts should I sign out of before selling my Samsung laptop?",
        answer:
          "Be sure to sign out of your Samsung Account, Microsoft Account, and Google accounts, and perform a factory reset so none of your connected Galaxy ecosystem data remains on the device.",
      },
    ],
    closingCta: {
      line1: "Ready to sell",
      line2: "your Samsung laptop?",
      description:
        "Tell us about your Galaxy Book, Pro, 360 or Ultra and receive a transparent valuation across Hyderabad.",
    },
  },

  microsoft: {
    id: "microsoft",
    displayName: "Microsoft Surface",
    slug: "microsoft-surface",
    route: "/what-we-buy/microsoft-surface",
    brandKey: "microsoft",
    eyebrow: "SELL YOUR SURFACE / HYDERABAD",
    h1: {
      normal: "Sell your",
      highlight: "Microsoft Surface.",
    },
    heroDesc:
      "Looking to sell a Surface Laptop, Surface Pro 2-in-1, Surface Book or Surface Studio? Receive an individual evaluation for your Microsoft portable hardware in Hyderabad.",
    ctaQuoteLabel: "Get My Surface Quote",
    exploreModelsLabel: "Explore Surface Devices",
    seoTitle: "Sell Microsoft Surface in Hyderabad | Surface Pro & Laptop | Laptop Becho",
    seoDesc:
      "Looking to sell a Microsoft Surface Pro, Surface Laptop or Surface Book in Hyderabad? Share your Surface device details to receive an individual offer from Laptop Becho.",
    canonical: "https://laptopbecho.in/what-we-buy/microsoft-surface",
    logo: "/brands/microsoft.svg",
    logoWidth: 338,
    logoHeight: 72,
    heroImage: "/images/tbw-sec02-hero-devices.png",
    modelFamiliesHeading: "MICROSOFT SURFACE DEVICES WE CONSIDER",
    modelFamiliesDesc:
      "From versatile Surface Pro tablets with Type Covers to sleek clamshell Surface Laptops, we evaluate Microsoft's signature hardware.",
    modelFamilies: [
      {
        series: "Surface Pro",
        badge: "Iconic 2-in-1 Tablet Laptop",
        description:
          "Surface Pro 7, 8, 9 and 10 featuring built-in kickstands, detachable Type Cover keyboards, and high-res 3:2 PixelSense touch displays.",
        idealFor: "Executives, Consultants & Digital Illustrators",
      },
      {
        series: "Surface Laptop",
        badge: "Premium Clamshell Ultrabook",
        description:
          "Surface Laptop 3, 4, 5 and 6 crafted with precision aluminum or Alcantara fabric palm rests, ultra-quiet keyboards and PixelSense touch.",
        idealFor: "Students, Writers & Corporate Leaders",
      },
      {
        series: "Surface Laptop Studio",
        badge: "Dynamic Studio Workstation",
        description:
          "Surface Laptop Studio 1 & 2 featuring a dynamic woven hinge that transforms from laptop into stage and studio modes with dedicated RTX power.",
        idealFor: "Concept Artists, 3D Animators & Architects",
      },
      {
        series: "Surface Laptop Go",
        badge: "Compact Lightweight Everyday",
        description:
          "Surface Laptop Go 1, 2 and 3 featuring compact 12.4-inch PixelSense screens and comfortable keyboards at an accessible footprint.",
        idealFor: "Students & Light Travelers",
      },
      {
        series: "Surface Book",
        badge: "Detachable GPU Performance Rig",
        description:
          "Surface Book 2 and 3 featuring the iconic dynamic fulcrum hinge and detachable tablet clipboard with base-mounted NVIDIA graphics.",
        idealFor: "Engineers & Creative Professionals",
      },
    ],
    valuationFactorsHeading: "WHAT INFLUENCES SURFACE RESALE VALUE?",
    valuationFactorsDesc:
      "Surface devices feature non-upgradable custom architecture. Resale valuation is governed by touch screen health, battery hold, and accessories.",
    valuationFactors: [
      {
        number: "01",
        title: "PixelSense Touchscreen & Glass",
        description:
          "Cracks or touch dead zones significantly impact value. Pristine 3:2 PixelSense displays with accurate stylus tracking yield top offers.",
        highlight: "PixelSense touch response & zero cracks",
      },
      {
        number: "02",
        title: "Included Type Cover & Surface Pen",
        description:
          "Including an authentic Microsoft Signature Type Cover keyboard and Surface Slim Pen improves customer desirability and offer value.",
        highlight: "Original Type Cover & Surface Pen",
      },
      {
        number: "03",
        title: "Hardware Generation & Tier",
        description:
          "Modern Intel Core Ultra or 12th/13th Gen models (Surface Pro 9/10, Laptop 5/6) maintain significantly higher value than older Pro 5/6 models.",
        highlight: "Surface generation & processor tier",
      },
      {
        number: "04",
        title: "Battery & Kickstand Mechanism",
        description:
          "Friction-hinge kickstand stability, lack of battery swelling, and battery health report metrics are critical for evaluation.",
        highlight: "Kickstand firmness & battery report",
      },
    ],
    conditionGuideHeading: "SURFACE CONDITIONS WE EVALUATE",
    conditionGuideDesc:
      "Select your Surface device's condition accurately for a transparent quotation.",
    conditionGuide: [
      {
        status: "Working",
        title: "Fully Functional",
        description: "Boots normally into Windows, touchscreen responds accurately across entire surface, kickstand holds firm, battery charges.",
        guidance: "Assessed at current top market rates.",
      },
      {
        status: "Used",
        title: "Normal Everyday Wear",
        description: "Minor magnesium scuffs, slight wear on Alcantara fabric, or normal battery cycle wear after 2–3 years.",
        guidance: "Standard used market category.",
      },
      {
        status: "Older",
        title: "Previous Generation Surface Devices",
        description: "Surface Pro 4, 5, 6 or Surface Laptop 1, 2 with older dual-core processors.",
        guidance: "Assessed based on component and utility value.",
      },
      {
        status: "Damaged / Faulty",
        title: "Reported Faults",
        description: "Cracked glass, screen flickering, touch phantom taps, damaged charging port, or loose kickstand.",
        guidance: "Assessed for spare parts and salvage.",
      },
    ],
    faqsHeading: "MICROSOFT SURFACE FAQS",
    faqs: [
      {
        id: "sur-01",
        question: "Can I sell a Microsoft Surface Pro without the Type Cover keyboard?",
        answer:
          "Yes. You can sell the Surface Pro tablet unit on its own. However, having the original Microsoft Type Cover keyboard and Surface Pen will increase your offer value.",
      },
      {
        id: "sur-02",
        question: "Do you consider Surface Laptop clamshell models in Hyderabad?",
        answer:
          "Yes. We evaluate all generations of the clamshell Surface Laptop (1 through 6) in both 13.5-inch and 15-inch screen sizes.",
      },
      {
        id: "sur-03",
        question: "What affects the resale value of a Microsoft Surface device?",
        answer:
          "The condition of the PixelSense touchscreen, processor tier and RAM configuration, battery health, kickstand stability, and whether original accessories are included are the primary factors.",
      },
      {
        id: "sur-04",
        question: "Can I sell a Surface device with a cracked glass screen?",
        answer:
          "Yes. Because Surface screens are fused units, cracked screens require technical replacement. You can describe the damage in our form so our team can assess parts salvage viability.",
      },
      {
        id: "sur-05",
        question: "How do I prepare my Microsoft Surface before handover?",
        answer:
          "Back up your files, disable BitLocker device encryption in Windows Settings, sign out of your Microsoft Account, and perform a complete system reset.",
      },
    ],
    closingCta: {
      line1: "Ready to sell",
      line2: "your Surface?",
      description:
        "Tell us about your Surface Pro, Surface Laptop or Surface Book and receive an individual evaluation in Hyderabad.",
    },
  },

  lg: {
    id: "lg",
    displayName: "LG",
    slug: "lg-laptops",
    route: "/what-we-buy/lg-laptops",
    brandKey: "lg",
    eyebrow: "SELL YOUR LG LAPTOP / HYDERABAD",
    h1: {
      normal: "Sell your",
      highlight: "LG laptop.",
    },
    heroDesc:
      "Have an LG gram 14, 16, 17, LG gram Pro or LG UltraPC to sell? Laptop Becho offers fair, transparent valuations for lightweight LG laptops across Hyderabad.",
    ctaQuoteLabel: "Get My LG Quote",
    exploreModelsLabel: "Explore LG Models",
    seoTitle: "Sell LG Laptop in Hyderabad | LG gram & UltraPC | Laptop Becho",
    seoDesc:
      "Sell your used LG gram 14, 16, 17 or LG UltraPC in Hyderabad. Share your device specifications and condition to request a transparent valuation from Laptop Becho.",
    canonical: "https://laptopbecho.in/what-we-buy/lg-laptops",
    logo: "/brands/lg.svg",
    logoWidth: 600,
    logoHeight: 275,
    heroImage: "/images/what-we-buy-hero-devices.png",
    modelFamiliesHeading: "LG LAPTOP FAMILIES WE CONSIDER",
    modelFamiliesDesc:
      "Renowned for featherlight magnesium-alloy builds and massive battery capacities, we evaluate LG's complete laptop lineup.",
    modelFamilies: [
      {
        series: "LG gram 14, 16 & 17",
        badge: "Featherlight Portability Benchmark",
        description:
          "Under 1kg to 1.35kg magnesium-alloy laptops featuring 16:10 high-resolution IPS displays, massive 80Wh batteries and Intel Evo platforms.",
        idealFor: "Frequent Travelers, Executives & Researchers",
      },
      {
        series: "LG gram Pro & 2-in-1",
        badge: "High-Performance Slim Flagship",
        description:
          "LG gram Pro and convertible 360 editions equipped with OLED displays, dual cooling fans, and optional dedicated NVIDIA GeForce RTX graphics.",
        idealFor: "Creative Professionals & Power Users",
      },
      {
        series: "LG UltraPC",
        badge: "Everyday Productivity Notebook",
        description:
          "Dependable laptops built with AMD Ryzen and Intel Core processors for robust multitasking, spreadsheets, and office productivity.",
        idealFor: "Small Businesses, Students & Remote Workers",
      },
      {
        series: "LG UltraGear Gaming",
        badge: "Lightweight Gaming Machine",
        description:
          "High-refresh laptops built for esports gaming with dedicated graphics and advanced vapor chamber cooling.",
        idealFor: "Gamers & Content Creators",
      },
    ],
    valuationFactorsHeading: "WHAT INFLUENCES LG LAPTOP RESALE VALUE?",
    valuationFactorsDesc:
      "LG gram laptops hold specialized market appeal for their featherweight designs and exceptional battery life. Valuation reflects frame integrity and battery health.",
    valuationFactors: [
      {
        number: "01",
        title: "Magnesium-Alloy Chassis Integrity",
        description:
          "The ultra-lightweight magnesium alloy chassis must be checked for unbent corners, intact hinges, and minimal casing flex.",
        highlight: "Chassis straightness & hinge durability",
      },
      {
        number: "02",
        title: "80Wh / 72Wh Battery Health",
        description:
          "LG gram's legendary battery capacity is a major selling point. Battery wear percentage heavily affects the potential valuation.",
        highlight: "Battery cycle wear & capacity retention",
      },
      {
        number: "03",
        title: "16:10 Display Panel Quality",
        description:
          "Anti-glare high-res WQXGA (2560x1600) or OLED panels with zero pressure spots or dead pixels command top offers.",
        highlight: "IPS / OLED screen clarity & brightness",
      },
      {
        number: "04",
        title: "Processor & Internal Specifications",
        description:
          "Intel Core Ultra, 12th/13th Gen Core, high LPDDR5 RAM (16GB/32GB), and dual NVMe SSD storage configurations enhance value.",
        highlight: "Processor generation, RAM & storage",
      },
    ],
    conditionGuideHeading: "LG LAPTOP CONDITIONS",
    conditionGuideDesc:
      "Tell us your LG laptop's condition truthfully for an accurate, transparent valuation.",
    conditionGuide: [
      {
        status: "Working",
        title: "Fully Functional",
        description: "Boots normally into Windows, battery holds long hours of charge, screen is flawless, keyboard and ports work properly.",
        guidance: "Assessed at current top market rates.",
      },
      {
        status: "Used",
        title: "Everyday Signs of Use",
        description: "Light scuffs on the magnesium lid, minor keycap wear, or normal battery cycle wear after 2–3 years.",
        guidance: "Standard used market category.",
      },
      {
        status: "Older",
        title: "Previous Generation LG gram",
        description: "Earlier LG gram models from 2017–2020 with 8th to 10th Gen Intel processors.",
        guidance: "Assessed based on component and utility value.",
      },
      {
        status: "Damaged / Faulty",
        title: "Reported Faults",
        description: "Bent magnesium chassis, cracked screen, swollen battery, non-working USB-C charging port, or keyboard faults.",
        guidance: "Assessed for spare parts and salvage.",
      },
    ],
    faqsHeading: "LG LAPTOP FAQS",
    faqs: [
      {
        id: "lg-01",
        question: "Can I sell my LG gram 14, 16 or 17-inch laptop in Hyderabad?",
        answer:
          "Yes. We evaluate LG gram laptops in all screen sizes (14\", 15\", 16\", and 17\") across Hyderabad. Their ultra-lightweight magnesium alloy design remains popular in the secondary market.",
      },
      {
        id: "lg-02",
        question: "Does the ultra-lightweight magnesium body affect how it is evaluated?",
        answer:
          "Because LG gram uses flexible nano-carbon magnesium alloy, minor flex is normal. However, absence of deep dents, unbent chassis corners, and firm hinges preserve the highest offer bracket.",
      },
      {
        id: "lg-03",
        question: "What influences the resale price of an LG gram laptop?",
        answer:
          "The most important factors are screen size and resolution (WQXGA vs FHD), processor generation, battery capacity retention, RAM capacity (since it is soldered), and overall cosmetic condition.",
      },
      {
        id: "lg-04",
        question: "Can I sell an LG laptop with battery or charging problems?",
        answer:
          "Yes. If your LG gram has reduced battery backup or issues with its USB-C Thunderbolt charging port, note this in our form so our team can evaluate the device factoring in repairs.",
      },
      {
        id: "lg-05",
        question: "How do I request an offer for my LG laptop?",
        answer:
          "Click 'Get My LG Quote', choose your model and specifications, specify the condition, and submit your enquiry. Our team will review your details and discuss a clear offer.",
      },
    ],
    closingCta: {
      line1: "Ready to sell",
      line2: "your LG laptop?",
      description:
        "Tell us about your LG gram 14, 16, 17, Pro or UltraPC and get a transparent evaluation across Hyderabad.",
    },
  },
};

export const ALL_BRAND_KEYS = [
  "apple",
  "dell",
  "hp",
  "lenovo",
  "asus",
  "acer",
  "msi",
  "samsung",
  "microsoft",
  "lg",
] as const;

export type BrandKey = typeof ALL_BRAND_KEYS[number];

export function getBrandConfig(key: string): BrandConfig {
  const normalized = key.toLowerCase();
  const config = BRANDS_DATA[normalized];
  if (!config) {
    throw new Error(`Unknown brand key: ${key}`);
  }
  return config;
}

export interface ManufacturerItem {
  id: string;
  name: string;
  sublabel: string;
  route: string;
  logo: string;
  width: number;
  height: number;
  cardHeight: number;
  stripHeight: number;
  cardLogoClass: string;
  stripLogoClass: string;
}

export const MANUFACTURER_DIRECTORY: ManufacturerItem[] = [
  {
    id: "apple",
    name: "Apple",
    sublabel: "MacBook & more",
    route: "/what-we-buy/macbooks",
    logo: "/brands/apple.svg",
    width: 814,
    height: 1000,
    cardHeight: 40,
    stripHeight: 32,
    cardLogoClass: "brand-card-apple",
    stripLogoClass: "brand-strip-apple",
  },
  {
    id: "dell",
    name: "Dell",
    sublabel: "Laptops & Desktops",
    route: "/what-we-buy/dell-laptops",
    logo: "/brands/dell.svg",
    width: 300,
    height: 300,
    cardHeight: 40,
    stripHeight: 34,
    cardLogoClass: "brand-card-dell",
    stripLogoClass: "brand-strip-dell",
  },
  {
    id: "hp",
    name: "HP",
    sublabel: "Laptops & Desktops",
    route: "/what-we-buy/hp-laptops",
    logo: "/brands/hp.svg",
    width: 100,
    height: 100,
    cardHeight: 40,
    stripHeight: 34,
    cardLogoClass: "brand-card-hp",
    stripLogoClass: "brand-strip-hp",
  },
  {
    id: "lenovo",
    name: "Lenovo",
    sublabel: "ThinkPad & more",
    route: "/what-we-buy/lenovo-laptops",
    logo: "/brands/lenovo.svg",
    width: 500,
    height: 105,
    cardHeight: 25,
    stripHeight: 23,
    cardLogoClass: "brand-card-lenovo",
    stripLogoClass: "brand-strip-lenovo",
  },
  {
    id: "asus",
    name: "ASUS",
    sublabel: "Laptops & Gaming",
    route: "/what-we-buy/asus-laptops",
    logo: "/brands/asus.svg",
    width: 501,
    height: 107,
    cardHeight: 24,
    stripHeight: 22,
    cardLogoClass: "brand-card-asus",
    stripLogoClass: "brand-strip-asus",
  },
  {
    id: "acer",
    name: "Acer",
    sublabel: "Laptops & Desktops",
    route: "/what-we-buy/acer-laptops",
    logo: "/brands/acer.svg",
    width: 4151,
    height: 1000,
    cardHeight: 24,
    stripHeight: 22,
    cardLogoClass: "brand-card-acer",
    stripLogoClass: "brand-strip-acer",
  },
  {
    id: "msi",
    name: "MSI",
    sublabel: "Gaming Laptops",
    route: "/what-we-buy/msi-laptops",
    logo: "/brands/msi.svg",
    width: 473,
    height: 119,
    cardHeight: 25,
    stripHeight: 23,
    cardLogoClass: "brand-card-msi",
    stripLogoClass: "brand-strip-msi",
  },
  {
    id: "samsung",
    name: "Samsung",
    sublabel: "Laptops & Notebooks",
    route: "/what-we-buy/samsung-laptops",
    logo: "/brands/samsung.svg",
    width: 7051,
    height: 1080,
    cardHeight: 18,
    stripHeight: 18,
    cardLogoClass: "brand-card-samsung",
    stripLogoClass: "brand-strip-samsung",
  },
  {
    id: "microsoft",
    name: "Microsoft",
    sublabel: "Surface & Laptops",
    route: "/what-we-buy/microsoft-surface",
    logo: "/brands/microsoft.svg",
    width: 338,
    height: 72,
    cardHeight: 24,
    stripHeight: 23,
    cardLogoClass: "brand-card-microsoft",
    stripLogoClass: "brand-strip-microsoft",
  },
  {
    id: "lg",
    name: "LG",
    sublabel: "Laptops & more",
    route: "/what-we-buy/lg-laptops",
    logo: "/brands/lg.svg",
    width: 600,
    height: 275,
    cardHeight: 34,
    stripHeight: 30,
    cardLogoClass: "brand-card-lg",
    stripLogoClass: "brand-strip-lg",
  },
];

