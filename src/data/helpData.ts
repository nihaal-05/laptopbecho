export interface HelpCategory {
  id: string;
  name: string;
  shortLabel: string;
  description: string;
}

export interface HelpFAQItem {
  id: string;
  categoryId: string;
  categoryName: string;
  question: string;
  answer: string;
  link?: {
    label: string;
    href: string;
  };
  keywords: string[];
}

export interface HelpTopicItem {
  number: string;
  title: string;
  categoryId: string;
  description: string;
  coveredItems: string[];
}

export const HELP_CATEGORIES: HelpCategory[] = [
  {
    id: "getting-started",
    name: "Getting Started",
    shortLabel: "Getting Started",
    description: "How to begin your selling enquiry, supported devices, and manufacturers.",
  },
  {
    id: "device-details",
    name: "Device Details",
    shortLabel: "Specifications",
    description: "Finding your model, processor, RAM, storage, and manual entry options.",
  },
  {
    id: "condition",
    name: "Device Condition",
    shortLabel: "Condition",
    description: "Working status, cosmetic wear, older models, and damaged hardware.",
  },
  {
    id: "evaluation-offers",
    name: "Evaluation & Offers",
    shortLabel: "Valuation & Offers",
    description: "Resale value factors, individual assessments, and offer discussions.",
  },
  {
    id: "handover-payment",
    name: "Handover & Payment",
    shortLabel: "Handover & Payment",
    description: "Handover arrangements across Hyderabad, payment terms, and data backup.",
  },
  {
    id: "business-bulk",
    name: "Business & Bulk Enquiries",
    shortLabel: "Bulk & Business",
    description: "Multiple laptops, office desktops, workstation fleets, and corporate IT equipment.",
  },
];

export const HELP_TOPICS: HelpTopicItem[] = [
  {
    number: "01",
    title: "Selling Your Device",
    categoryId: "getting-started",
    description: "How the quotation journey begins and what equipment is eligible.",
    coveredItems: [
      "How to start selling",
      "Supported device categories",
      "Laptop brands",
      "Entering device details",
    ],
  },
  {
    number: "02",
    title: "Models & Specifications",
    categoryId: "device-details",
    description: "Identifying model numbers, processor tiers, memory, and storage drives.",
    coveredItems: [
      "Identifying laptop models",
      "Processor details",
      "RAM & storage",
      "Unknown specifications",
    ],
  },
  {
    number: "03",
    title: "Device Condition",
    categoryId: "condition",
    description: "Accurately declaring functional and cosmetic hardware condition.",
    coveredItems: [
      "Working devices",
      "Used devices",
      "Older devices",
      "Damaged devices & photos",
    ],
  },
  {
    number: "04",
    title: "Evaluation & Offers",
    categoryId: "evaluation-offers",
    description: "Understanding resale criteria, market demand, and offer review.",
    coveredItems: [
      "Resale value factors",
      "Individual assessment",
      "Offer discussions",
      "Market demand",
    ],
  },
  {
    number: "05",
    title: "Handover & Payment",
    categoryId: "handover-payment",
    description: "Next steps after offer review, account sign-outs, and payment.",
    coveredItems: [
      "Offer acceptance",
      "Device preparation",
      "Handover arrangements",
      "Payment terms",
    ],
  },
  {
    number: "06",
    title: "Bulk & Business Enquiries",
    categoryId: "business-bulk",
    description: "Enterprise IT assets, company upgrades, and institutional batches.",
    coveredItems: [
      "Multiple devices",
      "Office laptops",
      "Desktops & workstations",
      "Corporate enquiries",
    ],
  },
];

export const HELP_FAQS: HelpFAQItem[] = [
  // ==========================================
  // GROUP 01 — GETTING STARTED
  // ==========================================
  {
    id: "q01-how-to-sell",
    categoryId: "getting-started",
    categoryName: "Getting Started",
    question: "How do I sell my laptop to Laptop Becho?",
    answer:
      "Open Sell Yours, choose your device category, enter the requested details, describe its condition and submit your enquiry. Our team will review the information and contact you about the next steps.",
    link: {
      label: "Start Selling",
      href: "/sell",
    },
    keywords: [
      "how to sell",
      "start selling",
      "sell yours",
      "process",
      "quotation",
      "enquiry",
      "steps",
      "submit",
    ],
  },
  {
    id: "q02-supported-devices",
    categoryId: "getting-started",
    categoryName: "Getting Started",
    question: "What devices can I enquire about selling?",
    answer:
      "Laptop Becho handles enquiries for used laptops, desktops, RAM, SSD and HDD. Purchase eligibility depends on the individual device and its condition.",
    link: {
      label: "Explore What We Buy",
      href: "/what-we-buy",
    },
    keywords: [
      "devices",
      "categories",
      "laptop",
      "desktop",
      "ram",
      "ssd",
      "hdd",
      "what we buy",
      "hard drive",
      "components",
    ],
  },
  {
    id: "q03-laptop-brands",
    categoryId: "getting-started",
    categoryName: "Getting Started",
    question: "Can I sell laptops from different manufacturers?",
    answer:
      "You can enquire about brands such as Apple, Dell, HP, Lenovo, ASUS, Acer, MSI, Samsung, Microsoft and LG. If your manufacturer is not listed, you can enter it manually in the selling form.",
    link: {
      label: "View Supported Brands",
      href: "/what-we-buy",
    },
    keywords: [
      "brands",
      "manufacturers",
      "apple",
      "dell",
      "hp",
      "lenovo",
      "asus",
      "acer",
      "msi",
      "samsung",
      "microsoft",
      "surface",
      "macbook",
      "lg",
      "custom brand",
      "other brand",
    ],
  },
  {
    id: "q04-physical-shop",
    categoryId: "getting-started",
    categoryName: "Getting Started",
    question: "Do I need to visit a physical shop?",
    answer:
      "You can start the enquiry online. Our team will explain any available handover arrangements if you decide to proceed.",
    keywords: [
      "shop",
      "store",
      "visit",
      "physical",
      "location",
      "office",
      "branch",
      "online enquiry",
      "handover",
      "hyderabad",
    ],
  },

  // ==========================================
  // GROUP 02 — DEVICE DETAILS
  // ==========================================
  {
    id: "q05-find-model",
    categoryId: "device-details",
    categoryName: "Device Details",
    question: "How can I find my laptop model?",
    answer:
      "Check your device's system information, manufacturer settings or model label. If you're unsure, use the manual model-entry option and share whatever information you know.",
    keywords: [
      "find model",
      "model number",
      "model name",
      "system information",
      "serial number",
      "sticker",
      "label",
      "settings",
      "identify",
    ],
  },
  {
    id: "q06-unknown-specs",
    categoryId: "device-details",
    categoryName: "Device Details",
    question: "What if I don't know my processor or specifications?",
    answer:
      "Enter the details you know and select Not Sure where that option is available. Accurate information helps our team assess your device.",
    keywords: [
      "processor",
      "cpu",
      "specs",
      "specifications",
      "not sure",
      "ram",
      "storage",
      "unknown",
      "configuration",
    ],
  },
  {
    id: "q07-manual-model-entry",
    categoryId: "device-details",
    categoryName: "Device Details",
    question: "Can I enter a laptop brand or model manually?",
    answer:
      "Yes. The selling form supports manual brand and model entry when your exact device is not listed.",
    link: {
      label: "Go to Sell Yours",
      href: "/sell",
    },
    keywords: [
      "manual entry",
      "custom model",
      "custom brand",
      "other model",
      "not listed",
      "type model",
      "selling form",
    ],
  },
  {
    id: "q08-upload-photos",
    categoryId: "device-details",
    categoryName: "Device Details",
    question: "Do I have to upload device photographs?",
    answer:
      "Photos are optional in the selling enquiry. Clear device photographs may help explain its physical condition.",
    keywords: [
      "photos",
      "photographs",
      "images",
      "pictures",
      "upload",
      "optional",
      "camera",
      "condition proof",
    ],
  },

  // ==========================================
  // GROUP 03 — DEVICE CONDITION
  // ==========================================
  {
    id: "q09-damaged-laptop",
    categoryId: "condition",
    categoryName: "Device Condition",
    question: "Can I enquire about a damaged laptop?",
    answer:
      "Yes. Describe the damage or working issues in the form. Our team can review whether the device is eligible for purchase.",
    keywords: [
      "damaged",
      "broken",
      "cracked screen",
      "hinge damage",
      "faulty",
      "issues",
      "physical damage",
      "water damage",
    ],
  },
  {
    id: "q10-not-turning-on",
    categoryId: "condition",
    categoryName: "Device Condition",
    question: "What if my laptop doesn't turn on?",
    answer:
      "Select the appropriate working status, describe the issue and provide any information you know. Eligibility will be considered during review.",
    keywords: [
      "does not turn on",
      "no power",
      "dead laptop",
      "won't boot",
      "motherboard issue",
      "charger problem",
      "working status",
    ],
  },
  {
    id: "q11-cosmetic-wear",
    categoryId: "condition",
    categoryName: "Device Condition",
    question: "Do scratches or cosmetic wear affect an offer?",
    answer:
      "Physical condition is one of the factors considered during evaluation, alongside specifications and current demand.",
    keywords: [
      "scratches",
      "dents",
      "wear and tear",
      "cosmetic",
      "body condition",
      "offer",
      "resale value",
      "aesthetic",
    ],
  },
  {
    id: "q12-older-laptops",
    categoryId: "condition",
    categoryName: "Device Condition",
    question: "Do you consider older laptops?",
    answer:
      "Older models can be submitted for review. Their potential resale value depends on factors such as hardware generation, functionality and market demand.",
    keywords: [
      "older laptops",
      "old laptop",
      "generation",
      "vintage",
      "previous gen",
      "5 years old",
      "intel 4th gen",
      "market demand",
    ],
  },

  // ==========================================
  // GROUP 04 — EVALUATION & OFFERS
  // ==========================================
  {
    id: "q13-value-determination",
    categoryId: "evaluation-offers",
    categoryName: "Evaluation & Offers",
    question: "How is my laptop's value determined?",
    answer:
      "We consider the device's manufacturer, model, specifications, working condition, cosmetic condition and current resale demand.",
    link: {
      label: "Learn How We Evaluate",
      href: "/the-becho-way",
    },
    keywords: [
      "value",
      "price",
      "valuation",
      "worth",
      "resale value",
      "determined",
      "factors",
      "market demand",
      "evaluation",
    ],
  },
  {
    id: "q14-instant-price",
    categoryId: "evaluation-offers",
    categoryName: "Evaluation & Offers",
    question: "Will I receive an instant price?",
    answer:
      "Submitting an enquiry does not automatically generate a confirmed purchase offer. Our team reviews the device information before discussing a possible offer.",
    keywords: [
      "instant price",
      "automated price",
      "instant quote",
      "guaranteed offer",
      "human review",
      "time to offer",
    ],
  },
  {
    id: "q15-final-amount",
    categoryId: "evaluation-offers",
    categoryName: "Evaluation & Offers",
    question: "Is the amount shown in an offer final?",
    answer:
      "Any proposed amount and its conditions should be confirmed with our team before you agree to proceed.",
    keywords: [
      "final amount",
      "final price",
      "negotiation",
      "proposed offer",
      "confirmed amount",
      "terms",
    ],
  },
  {
    id: "q16-ask-questions-offer",
    categoryId: "evaluation-offers",
    categoryName: "Evaluation & Offers",
    question: "Can I ask questions about an offer?",
    answer:
      "Yes. You can contact the team to discuss the evaluation and clarify the proposed terms.",
    keywords: [
      "questions about offer",
      "discuss offer",
      "clarification",
      "speak to team",
      "call support",
      "terms",
    ],
  },

  // ==========================================
  // GROUP 05 — HANDOVER & PAYMENT
  // ==========================================
  {
    id: "q17-after-accepting-offer",
    categoryId: "handover-payment",
    categoryName: "Handover & Payment",
    question: "What happens after I accept an offer?",
    answer:
      "Our team discusses the available handover arrangements and payment terms before the sale is completed.",
    link: {
      label: "Read The Becho Way",
      href: "/the-becho-way",
    },
    keywords: [
      "accept offer",
      "next steps",
      "handover",
      "arrangements",
      "sale completion",
      "what happens next",
    ],
  },
  {
    id: "q18-doorstep-pickup",
    categoryId: "handover-payment",
    categoryName: "Handover & Payment",
    question: "Do you offer doorstep pickup?",
    answer:
      "Please contact our team to discuss the currently available handover arrangements for your area.",
    keywords: [
      "doorstep pickup",
      "pickup",
      "collection",
      "home pickup",
      "arrangements",
      "locality",
      "hyderabad",
    ],
  },
  {
    id: "q19-receive-payment",
    categoryId: "handover-payment",
    categoryName: "Handover & Payment",
    question: "How will I receive payment?",
    answer:
      "Payment methods and timing are discussed and confirmed before completing the transaction.",
    keywords: [
      "payment",
      "upi",
      "cash",
      "bank transfer",
      "receive money",
      "timing",
      "methods",
      "how paid",
    ],
  },
  {
    id: "q20-before-handover",
    categoryId: "handover-payment",
    categoryName: "Handover & Payment",
    question: "What should I do before handing over my laptop?",
    answer:
      "Back up your important files, sign out of personal accounts and follow the agreed preparation instructions. Do not share your passwords or private login details.",
    keywords: [
      "before handover",
      "backup",
      "wipe data",
      "sign out",
      "passwords",
      "privacy",
      "factory reset",
      "preparation",
    ],
  },

  // ==========================================
  // GROUP 06 — BUSINESS & BULK ENQUIRIES
  // ==========================================
  {
    id: "q21-multiple-laptops",
    categoryId: "business-bulk",
    categoryName: "Business & Bulk Enquiries",
    question: "Can I enquire about multiple laptops?",
    answer:
      "Yes. Contact our team with the number of devices, manufacturers, models and available condition information.",
    keywords: [
      "multiple laptops",
      "bulk",
      "quantity",
      "several devices",
      "batch",
      "inventory",
      "number of laptops",
    ],
  },
  {
    id: "q22-offices-desktops",
    categoryId: "business-bulk",
    categoryName: "Business & Bulk Enquiries",
    question: "Can offices enquire about desktop systems?",
    answer:
      "Offices and businesses can contact the team regarding desktops, laptops and other supported computing equipment.",
    keywords: [
      "office",
      "business",
      "desktops",
      "workstations",
      "corporate",
      "company",
      "it assets",
      "commercial",
    ],
  },
  {
    id: "q23-different-categories-together",
    categoryId: "business-bulk",
    categoryName: "Business & Bulk Enquiries",
    question: "Can I submit different device categories together?",
    answer:
      "For mixed-device or larger enquiries, contact our team so the inventory and available review process can be discussed.",
    keywords: [
      "mixed devices",
      "categories together",
      "laptop and desktop",
      "ram and ssd",
      "mixed inventory",
      "larger enquiries",
    ],
  },
  {
    id: "q24-corporate-prices",
    categoryId: "business-bulk",
    categoryName: "Business & Bulk Enquiries",
    question: "Do you offer special corporate prices?",
    answer:
      "Bulk enquiries can be discussed individually. No particular price or discount is guaranteed before evaluation.",
    keywords: [
      "corporate prices",
      "bulk price",
      "discount",
      "special rates",
      "individual discussion",
      "evaluation",
    ],
  },
];

export const HYDERABAD_LOCALITIES: string[] = [
  "Ameerpet",
  "Kukatpally",
  "Secunderabad",
  "HITEC City",
  "Gachibowli",
  "Madhapur",
  "Kondapur",
  "Banjara Hills",
  "Jubilee Hills",
  "Begumpet",
  "Miyapur",
  "Manikonda",
  "Uppal",
  "LB Nagar",
  "Dilsukhnagar",
  "Kompally",
  "Mehdipatnam",
  "Nizampet",
  "Chandanagar",
  "Attapur",
  "KPHB",
];
