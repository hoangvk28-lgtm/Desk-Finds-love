export const guideSlug = "best-budget-digital-notebooks";
export const guideTitle = "7 Best Budget Digital Notebooks in 2026";
export const metaTitle = "Best Budget Digital Notebooks (2026)";
export const metaDescription = "Seven budget digital notebooks, all reusable Rocketbook-style paper, compared by size, pages, included pen and cloth, and how scanning with the app works.";
export const mainKeyword = "budget digital notebook";
export const introParagraphs = [
  "Every pick in this guide sits in a low price tier, which in practice means the reusable paper notebook category. Standalone e-ink hardware and most smart pen sets start well above this range. If you have a strict budget, a Rocketbook-style notebook is genuinely the entry point into digitizing handwritten notes.",
  "The seven picks are all Rocketbook products: two Minis in black and navy, three Flip notepads and notebooks in executive and letter sizes, a Flip kit with a pen and cloth and the Core spiral letter-size notebook. They differ in size, page style and what ships in the box. We compared those details from the listings, not from personal use."
];
export const lastUpdated = "2026-08-05";
export const readTime = "9 min";
export const heroImage = "https://m.media-amazon.com/images/I/41-otDgyvAL._SL500_.jpg";

export interface GuideProduct {
  id: string; rank: number; badge: string; name: string; price: string; rating: string; reviews: string;
  imageUrl: string; amazonUrl: string; description: string; specs: string[]; pros: string[]; cons: string[]; bestFor: string;
}
export interface BuyingCriterion { criterion: string; explanation: string; }
export interface FaqItem { q: string; a: string; }

export const products : GuideProduct[] = [
  {
    "id": "rb-mini-black-budget",
    "rank": 1,
    "badge": "Cheapest Pick Overall",
    "name": "Rocketbook Mini Reusable Smart Notepad, Dotted Pages, 3.5x5.5, Black",
    "price": "$14.99",
    "rating": "Verified Amazon listing",
    "reviews": "Verified Amazon listing",
    "imageUrl": "https://m.media-amazon.com/images/I/41-otDgyvAL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0DP3JFY1Q?tag=deskfinds0d-20",
    "description": "The Rocketbook Mini in black is the cheapest pick in this guide, a pocket-sized notebook for quick notes at the lowest entry price. It is a reusable paper notebook: you write with a pen, scan the pages with a phone app to digitize them and wipe the pages clean to reuse the notebook. It measures 3.5 by 5.5 inches with dotted pages.\n\nThe small writing area limits longer notes. It needs a compatible erasable pen. There is no on-device digital storage, so notes live in your app and cloud services.\n\nAgainst the navy Mini it is the same product in a different color. Compared with the Flip formats it is far smaller. Choose it for the absolute cheapest entry into digitizing handwritten notes.",
    "specs": [
      "Reusable paper notebook, Type 1",
      "3.5x5.5 inch mini size",
      "Dotted pages, wipe clean and reuse",
      "App-connected scanning"
    ],
    "pros": [
      "The lowest price in this entire guide",
      "Genuinely pocket-sized",
      "App-connected scanning",
      "Wipes clean and reuses"
    ],
    "cons": [
      "Small writing area limits longer notes",
      "Requires a compatible erasable pen",
      "No on-device digital storage"
    ],
    "bestFor": "Buyers wanting the absolute cheapest entry point into digitizing handwritten notes."
  },
  {
    "id": "rb-mini-navy-budget",
    "rank": 2,
    "badge": "Cheapest Pick, Navy Color Option",
    "name": "Rocketbook Mini Reusable Smart Notepad, Dotted Pages, 3.5x5.5, Navy Blue",
    "price": "$14.99",
    "rating": "Verified Amazon listing",
    "reviews": "Verified Amazon listing",
    "imageUrl": "https://m.media-amazon.com/images/I/41TPpwMWTXL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0DP3JGGJ9?tag=deskfinds0d-20",
    "description": "This is the same budget Rocketbook Mini format in navy blue, tied for the cheapest pick in this guide. It is a reusable paper notebook with dotted pages, 3.5 by 5.5 inches. You scan pages with the phone app before wiping them clean.\n\nThe difference from the black Mini is the color, so color is the real choice. It has the same small writing area and the same need for an erasable pen. There is no on-device storage.\n\nAgainst the black Mini it is the same product with a color option. Compared with the Flip notepad it is smaller and cheaper. Choose it for a color choice at the lowest tier.",
    "specs": [
      "Reusable paper notebook, Type 1",
      "3.5x5.5 inch mini size",
      "Dotted pages, wipe clean and reuse",
      "App-connected scanning"
    ],
    "pros": [
      "Tied for the lowest price in this guide",
      "Genuinely pocket-sized",
      "App-connected scanning",
      "Color choice available"
    ],
    "cons": [
      "Small writing area limits longer notes",
      "Requires a compatible erasable pen",
      "No on-device digital storage"
    ],
    "bestFor": "Budget buyers who want a color choice at the lowest price point."
  },
  {
    "id": "rb-flip-navy-budget",
    "rank": 3,
    "badge": "Best Budget Executive-Size Pick",
    "name": "Rocketbook Flip Reusable Smart Notepad, Executive Size 6x8.8, Navy Blue",
    "price": "$24.99",
    "rating": "Verified Amazon listing",
    "reviews": "Verified Amazon listing",
    "imageUrl": "https://m.media-amazon.com/images/I/41dnaLOfVqL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0DP3JPMDC?tag=deskfinds0d-20",
    "description": "This executive-size Rocketbook Flip offers more writing space than the Mini format while staying at a budget-friendly tier. It measures 6 by 8.8 inches in navy blue. It is a reusable paper notebook that you scan with the phone app and wipe clean.\n\nThe compact executive size is a good middle ground for desk notes. Sync happens after scanning, not live. It needs a compatible erasable pen.\n\nAgainst the Mini it has more room. Compared with the letter-size Flip it is more portable. Choose it for more writing space than the Mini on a budget.",
    "specs": [
      "Reusable paper notebook, Type 1",
      "Executive size 6x8.8",
      "Wipe clean and reuse",
      "App-connected scanning"
    ],
    "pros": [
      "More writing space than the Mini format",
      "Reusable, wipes clean for repeated use",
      "App-connected scanning",
      "Compact executive size"
    ],
    "cons": [
      "Requires a compatible erasable pen",
      "Sync happens after scanning, not live",
      "No on-device digital storage"
    ],
    "bestFor": "Budget buyers wanting more writing space than the Mini format."
  },
  {
    "id": "rb-flip-pen-budget",
    "rank": 4,
    "badge": "Best Budget Pick with Pen Included",
    "name": "Rocketbook Flip Reusable Smart Notepad, Eco-Friendly, Digitally Connected, Dotted and Lined Combo, 6x8.8, Navy, with Pen, Cloth, and App Included",
    "price": "$25.99",
    "rating": "Verified Amazon listing",
    "reviews": "Verified Amazon listing",
    "imageUrl": "https://m.media-amazon.com/images/I/41oSOgieC8L._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B087QN42VM?tag=deskfinds0d-20",
    "description": "This Rocketbook Flip bundle includes the compatible pen and a cleaning cloth. It is a complete kit at a budget-friendly tier with no separate pen purchase needed. The pages are a dotted and lined combo in a 6 by 8.8 inch navy notepad.\n\nThat makes it the simplest way to start, since you do not have to find the right pen. The combo pages suit different note styles. The notepad format is smaller than a full notebook.\n\nAgainst the plain Flip notepad it adds the pen and cloth for a bit more. Compared with the Core it has smaller pages. Choose it for a complete kit without buying a pen separately.",
    "specs": [
      "Reusable paper notebook, Type 1",
      "Pen, cloth, and app included",
      "Dotted and lined combo pages",
      "Wipe clean and reuse"
    ],
    "pros": [
      "Pen and cleaning cloth included",
      "Dotted and lined combo pages for flexible styles",
      "No separate pen purchase needed",
      "Wipes clean and reuses"
    ],
    "cons": [
      "Sync happens after scanning, not live",
      "Smaller notepad format than a full notebook",
      "No on-device digital storage"
    ],
    "bestFor": "Budget buyers wanting a complete kit without buying a pen separately."
  },
  {
    "id": "rb-flip-gray-budget",
    "rank": 5,
    "badge": "Best Budget Executive Notebook, Gray",
    "name": "Rocketbook Smart Reusable Notebook, Flip Executive Size Spiral Notebook, Gray",
    "price": "$25.99",
    "rating": "Verified Amazon listing",
    "reviews": "Verified Amazon listing",
    "imageUrl": "https://m.media-amazon.com/images/I/314ISfhnV8L._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B087QPTC7B?tag=deskfinds0d-20",
    "description": "This gray Rocketbook Flip offers the executive-size spiral notebook format at a comfortable budget tier. It measures about 6 by 8.8 inches and is spiral-bound. It is a reusable paper notebook with app-connected scanning.\n\nThe spiral binding lies flat and suits left-handers. You wipe the pages clean to reuse them. It needs a compatible erasable pen, and sync happens after scanning.\n\nAgainst the navy Flip notepad it is a spiral notebook instead of a notepad. Compared with the Core it is smaller. Choose it if you prefer a spiral-bound notebook format.",
    "specs": [
      "Reusable paper notebook, Type 1",
      "Executive size, spiral notebook",
      "Wipe clean and reuse",
      "App-connected scanning"
    ],
    "pros": [
      "Comfortably in the budget tier",
      "Spiral-bound executive-size format",
      "App-connected scanning",
      "Wipes clean and reuses"
    ],
    "cons": [
      "Requires a compatible erasable pen",
      "Sync happens after scanning, not live",
      "No on-device digital storage"
    ],
    "bestFor": "Budget buyers who prefer a spiral-bound notebook format."
  },
  {
    "id": "rb-flip-graylet-budget",
    "rank": 6,
    "badge": "Best Budget Letter-Size Pick",
    "name": "Rocketbook Flip Reusable Smart Notepad, Letter Size 8.5x11, Gray",
    "price": "$24.99",
    "rating": "Verified Amazon listing",
    "reviews": "Verified Amazon listing",
    "imageUrl": "https://m.media-amazon.com/images/I/41+bVLfjAdL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0DW9HH53V?tag=deskfinds0d-20",
    "description": "This letter-size Rocketbook Flip in gray gives budget buyers full-size writing space. It measures 8.5 by 11 inches. You scan pages with the phone app and wipe them clean.\n\nLetter size suits meeting notes and diagrams. It is bulkier than the Mini or executive formats. It needs a compatible erasable pen, and there is no on-device storage.\n\nAgainst the executive Flip it has far more room. Compared with the Core it is a notepad rather than a spiral notebook. Choose it for the most writing space without paying more.",
    "specs": [
      "Reusable paper notebook, Type 1",
      "Letter size 8.5x11",
      "Wipe clean and reuse",
      "App-connected scanning"
    ],
    "pros": [
      "Full letter-size writing space in the budget tier",
      "Wipes clean and reuses",
      "App-connected scanning",
      "Budget-friendly"
    ],
    "cons": [
      "Bulkier than the Mini or executive formats",
      "Requires a compatible erasable pen",
      "No on-device digital storage"
    ],
    "bestFor": "Budget buyers wanting the most writing space possible in a letter-size format."
  },
  {
    "id": "rb-core-budget",
    "rank": 7,
    "badge": "Best Overall Budget Pick",
    "name": "Rocketbook Core Reusable Spiral Notebook, Letter Size 8.5x11, Black, Dotted Pages, App-Connected, Erasable, Durable Cover",
    "price": "$26.99",
    "rating": "Verified Amazon listing",
    "reviews": "Verified Amazon listing",
    "imageUrl": "https://m.media-amazon.com/images/I/41-39oI5gtL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B071Y3MSRK?tag=deskfinds0d-20",
    "description": "The Rocketbook Core is a letter-size reusable spiral notebook with dotted pages and a durable cover. It uses app-connected cloud scanning and wipes clean. It remains a strong overall budget pick.\n\nIt is the most established and best-supported option here, with broad app support. The spiral binding lies flat. It needs a compatible erasable pen, and sync happens after scanning.\n\nAgainst the Flip letter-size notepad it adds a spiral binding and a durable cover. Compared with the Mini it is far larger. Choose it for the most established, well-supported cheap option.",
    "specs": [
      "Reusable paper notebook, Type 1",
      "Letter size 8.5x11, dotted pages",
      "Wipe clean and reuse",
      "App-connected cloud scanning"
    ],
    "pros": [
      "Well-known, established product with broad app support",
      "Comfortably in the budget tier",
      "Full letter-size writing space",
      "Wipes clean and reuses"
    ],
    "cons": [
      "Requires a compatible erasable pen",
      "Sync happens after scanning, not live",
      "No on-device digital storage"
    ],
    "bestFor": "Budget buyers wanting the most established, well-supported cheap option."
  }
];

export interface HowWeEvaluatedItem { title: string; description: string; }
export const howWeEvaluated : HowWeEvaluatedItem[] = [
  {
    "title": "Entry-level fit",
    "description": "We confirmed each pick is a reusable paper notebook, not an e-ink device. We said so plainly. Buyers expecting a tablet were warned."
  },
  {
    "title": "Size and format",
    "description": "We compared Mini, executive and letter sizes and notepad versus spiral formats. The Mini is most portable, and the letter formats offer the most space. We matched size to where you would write."
  },
  {
    "title": "Pen, cloth and kit value",
    "description": "We noted what ships in the box. The Flip kit includes a pen and cloth. Kits scored for ease of starting."
  },
  {
    "title": "Scanning and ecosystem",
    "description": "We looked at app support and cloud scanning. The Core is the most established. Sync-after-scan limits were noted."
  },
  {
    "title": "Value across formats",
    "description": "We weighed price tier against size and extras. The Mini is cheapest, and the Core is the strongest overall. Value was judged per use."
  }
];

export interface HowToChooseSection { subheading: string; intro?: string; table?: { headers: string[]; rows: string[][] }; cards?: { label: string; text: string }[]; note?: string; }
export const howToChoose : HowToChooseSection[] = [
  {
    "subheading": "By Size",
    "intro": "Match the notebook to where you write.",
    "table": {
      "headers": [
        "Your use",
        "Recommended pick"
      ],
      "rows": [
        [
          "Pocket notes, cheapest",
          "Rocketbook Mini (Black)."
        ],
        [
          "Pocket notes, color choice",
          "Rocketbook Mini (Navy Blue)."
        ],
        [
          "Desk notes, executive size",
          "Rocketbook Flip Executive 6x8.8 Navy."
        ],
        [
          "Spiral executive size",
          "Rocketbook Smart Reusable Notebook, Flip Executive Spiral Gray."
        ],
        [
          "Full letter size",
          "Rocketbook Flip Letter Size 8.5x11 Gray."
        ],
        [
          "Established spiral letter",
          "Rocketbook Core Letter Size."
        ],
        [
          "Complete kit",
          "Rocketbook Flip Kit with Pen, Cloth and App."
        ]
      ]
    }
  },
  {
    "subheading": "By Budget",
    "intro": "Tiers are relative to the other picks here.",
    "table": {
      "headers": [
        "Budget tier",
        "Recommended pick"
      ],
      "rows": [
        [
          "Entry tier",
          "Rocketbook Mini in black or navy."
        ],
        [
          "Entry to mid tier",
          "Rocketbook Flip executive or the Flip kit."
        ],
        [
          "Mid tier",
          "Rocketbook Flip letter size or the spiral executive Flip."
        ],
        [
          "Mid to premium tier",
          "Rocketbook Core letter size."
        ]
      ]
    }
  },
  {
    "subheading": "Mini vs Letter Size",
    "intro": "Portability against space.",
    "cards": [
      {
        "label": "Mini",
        "text": "Pocket-sized, cheapest and best for quick notes. The black and navy Minis fit here."
      },
      {
        "label": "Letter size",
        "text": "Full writing space but bulkier. The letter Flip and Core fit here."
      }
    ],
    "note": "Choose the Mini for portability and letter size for meeting notes."
  },
  {
    "subheading": "By Starter Need",
    "intro": "Choose by what you need to start.",
    "table": {
      "headers": [
        "Need",
        "Recommended pick"
      ],
      "rows": [
        [
          "No pen yet",
          "Rocketbook Flip Kit with Pen and Cloth."
        ],
        [
          "Most established",
          "Rocketbook Core."
        ],
        [
          "Left-handed friendly spiral",
          "Rocketbook Flip Spiral or Core."
        ],
        [
          "Cheapest first test",
          "Rocketbook Mini."
        ],
        [
          "More room than a Mini",
          "Rocketbook Flip Executive."
        ]
      ]
    }
  },
  {
    "subheading": "For Students and Note-Takers Specifically",
    "cards": [
      {
        "label": "Look for",
        "text": "Enough page size, a compatible pen and app scanning you will actually use."
      },
      {
        "label": "In this comparison",
        "text": "The Core and letter Flip give full pages, and the Flip kit gives a pen and cloth."
      }
    ]
  },
  {
    "subheading": "When to Spend More",
    "cards": [
      {
        "label": "Spend more if",
        "text": "You want the most established product. The Core is the strongest overall."
      },
      {
        "label": "Save if",
        "text": "You only need quick notes. The Mini covers it."
      }
    ]
  }
];

export const buyingCriteria : BuyingCriterion[] = [
  {
    "criterion": "What a budget digital notebook is",
    "explanation": "At this tier, a digital notebook is a reusable paper notebook, not an e-ink tablet. You write with a pen, scan with a phone app and wipe the pages clean. Know that there is no on-device storage. The notes live in your app and cloud services."
  },
  {
    "criterion": "Compatible pen and cleaning",
    "explanation": "These notebooks need a compatible erasable pen, and a damp cloth to wipe pages. The Flip kit includes both. Check the listing for the pen. A wrong pen will not wipe clean."
  },
  {
    "criterion": "Size and portability",
    "explanation": "Sizes range from the Mini's 3.5 by 5.5 inches to letter 8.5 by 11. The Rocketbook Mini fits a pocket, the executive Flip fits a bag, and the Core and letter Flip take desk space. Choose by where you write. Small notebooks limit note length."
  },
  {
    "criterion": "Page style and binding",
    "explanation": "Dotted, lined and combo pages suit different notes. The Core uses dotted pages in a spiral binding, and the Flip kit offers dotted and lined. Spiral binding lies flat. Choose by how you write."
  },
  {
    "criterion": "Scanning and sync",
    "explanation": "Scanning happens with a phone app, and sync follows the scan. It is not live. Check which cloud services connect. Plan for a quick scan after each session."
  },
  {
    "criterion": "Durability and reuse",
    "explanation": "Pages wipe clean to reuse, which lowers lifetime cost. The Core has a durable cover. Heavy use may wear pages. Replace the notebook if the surface degrades."
  }
];

export const faq : FaqItem[] = [
  {
    "q": "What is the cheapest digital notebook available?",
    "a": "The Rocketbook Mini in black or navy is the cheapest pick here. It is a pocket-sized reusable paper notebook. It scans through a phone app."
  },
  {
    "q": "Can I get an e-ink digital notebook at this tier?",
    "a": "Not really. E-ink hardware costs far more. At this tier you get a reusable paper notebook like these Rocketbook models."
  },
  {
    "q": "Do budget digital notebooks come with a pen?",
    "a": "Usually not. The Rocketbook Flip kit includes a compatible pen and cloth. Others require you to buy a compatible erasable pen."
  },
  {
    "q": "How do I scan a page?",
    "a": "Open the app, point the camera at the page and let it capture the symbols. The notes go to your chosen cloud service. Wipe the page clean with a damp cloth afterward."
  },
  {
    "q": "Do I need a special pen?",
    "a": "Yes. A compatible erasable pen is needed so pages wipe clean. Check the listing. The Flip kit includes one."
  },
  {
    "q": "How long do the pages last?",
    "a": "They are reusable many times. Heavy use may wear the surface. The Core has a durable cover."
  }
];

export const relatedGuides: { href: string; title: string }[] = [
  { href: "/guide/best-digital-notebooks-for-students", title: "Best Digital Notebooks for Students (2026)" },
  { href: "/guide/best-portable-digital-notebooks", title: "Best Portable Digital Notebooks (2026)" },
  { href: "/guide/best-digital-notebooks-under-300", title: "Best Digital Notebooks Under $300 (2026)" }
];
