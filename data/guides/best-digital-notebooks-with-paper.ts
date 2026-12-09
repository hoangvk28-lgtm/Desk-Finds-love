export const guideSlug = "best-digital-notebooks-with-paper";
export const guideTitle = "5 Best Digital Notebooks with Paper in 2026";
export const metaTitle = "Best Digital Notebooks with Paper (2026)";
export const metaDescription = "Five digital notebooks compared by paper type: real reusable Rocketbook pages scanned by app versus E Ink tablets that only feel like paper.";
export const mainKeyword = "digital notebook paper";
export const introParagraphs = [
  "This search mixes two genuinely different product types. Rocketbook notebooks use real physical paper captured through an app, while E Ink tablets like the reMarkable only look and feel like paper but have no actual paper page. Knowing which one you want avoids a mismatch.",
  "We cover both categories directly rather than picking one, since the term digital notebook with paper means different things to different buyers. The five picks are the reMarkable 2, the Rocketbook Fusion planner, the reMarkable Paper Pure, the Rocketbook Core and the reMarkable Paper Pro. We used listing details, not personal use."
];
export const lastUpdated = "2026-08-08";
export const readTime = "8 min";
export const heroImage = "https://m.media-amazon.com/images/I/31x5OLmX1ZL._SL500_.jpg";

export interface GuideProduct {
  id: string; rank: number; badge: string; name: string; price: string; rating: string; reviews: string;
  imageUrl: string; amazonUrl: string; description: string; specs: string[]; pros: string[]; cons: string[]; bestFor: string;
}
export interface BuyingCriterion { criterion: string; explanation: string; }
export interface FaqItem { q: string; a: string; }

export const products : GuideProduct[] = [
  {
    "id": "b08hdl3xjr-withpaperdn",
    "rank": 1,
    "badge": "Best E Ink \"Paper-Like\" Option",
    "name": "reMarkable 2 with Marker Plus",
    "price": "$449.00",
    "rating": "4.4",
    "reviews": "1,354",
    "imageUrl": "https://m.media-amazon.com/images/I/31x5OLmX1ZL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B08HDL3XJR?tag=deskfinds0d-20",
    "description": "The reMarkable 2 has no real paper. A textured E Ink screen and a friction-tip stylus simulate the paper feel. It includes the Marker Plus stylus.\n\nIt has the largest, best-regarded feedback pool of any device in this comparison. It is the most proven paper-feel E Ink device here. There is no paper to buy, scan or run out of.\n\nAgainst the Rocketbook Fusion it is a screen rather than paper. Compared with the Paper Pure it is more established. Choose it for the paper-like feel without real paper.",
    "specs": [
      "Textured E Ink display, no real paper",
      "Marker Plus stylus included"
    ],
    "pros": [
      "Most proven paper-feel E Ink device here",
      "No paper to buy, scan or run out of",
      "Marker Plus stylus included",
      "Textured E Ink display"
    ],
    "cons": [
      "Not actual paper, verify this matches what you want",
      "Costs more than the Rocketbook options"
    ],
    "bestFor": "Buyers who want the paper-like feel without real paper."
  },
  {
    "id": "b07zhz82dk-withpaperdn",
    "rank": 2,
    "badge": "Best Real-Paper Option",
    "name": "Rocketbook Fusion Reusable Undated Productivity Planner",
    "price": "$34.99",
    "rating": "4.6",
    "reviews": "26,593",
    "imageUrl": "https://m.media-amazon.com/images/I/41DUQEUXetL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B07ZHZ82DK?tag=deskfinds0d-20",
    "description": "The Rocketbook Fusion planner has actual physical paper pages. You scan them through the app and erase them with a damp cloth. It is the best-regarded real-paper option in this comparison.\n\nIt costs less than the reMarkable 2. The tradeoff is that you must scan each page before erasing, with no live digital sync. It is a planner, so it has structured templates.\n\nAgainst the reMarkable 2 it is real paper at a lower tier. Compared with the Rocketbook Core it adds planning pages. Choose it for real paper with digital capture, not a screen.",
    "specs": [
      "Real paper pages",
      "Scan-to-app capture, reusable"
    ],
    "pros": [
      "Genuinely real paper, unlike the E Ink options",
      "Most proven product among the real-paper picks",
      "Scan-to-app capture and reusable pages",
      "Planner templates included"
    ],
    "cons": [
      "Requires scanning each page before erasing",
      "No live digital sync"
    ],
    "bestFor": "Buyers who specifically want real paper with digital capture, not a screen."
  },
  {
    "id": "b0gvkbljk2-withpaperdn",
    "rank": 3,
    "badge": "Most Distraction-Free E Ink Option",
    "name": "reMarkable Paper Pure with Marker",
    "price": "$399.00",
    "rating": "4.1",
    "reviews": "18",
    "imageUrl": "https://m.media-amazon.com/images/I/31KAykcDD+L._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0GVKBLJK2?tag=deskfinds0d-20",
    "description": "The reMarkable Paper Pure has the same paper-feel E Ink technology as the reMarkable 2, without real paper. It is a distraction-free device. It is a newer entry with a smaller feedback pool.\n\nThe distraction-free design has no app-store clutter. The Marker stylus is included. It costs more than the Rocketbook Fusion.\n\nAgainst the reMarkable 2 it is newer and less proven. Compared with the Rocketbook Core it is far more expensive. Choose it for the newest paper-feel device without app distractions.",
    "specs": [
      "Textured E Ink display, no real paper",
      "Marker stylus included"
    ],
    "pros": [
      "Distraction-free device, no app-store clutter",
      "Marker stylus included",
      "Same paper-feel E Ink technology as the reMarkable 2",
      "Newer hardware"
    ],
    "cons": [
      "Much smaller feedback pool than the reMarkable 2",
      "No real paper"
    ],
    "bestFor": "Buyers who want the newest paper-feel device without app distractions."
  },
  {
    "id": "b0dp3jmp14-withpaperdn",
    "rank": 4,
    "badge": "Cheapest Real-Paper Option",
    "name": "Rocketbook Core Reusable Smart Notebook, Letter Size",
    "price": "$26.99",
    "rating": "4.5",
    "reviews": "100",
    "imageUrl": "https://m.media-amazon.com/images/I/41RhAqe3azL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0DP3JMP14?tag=deskfinds0d-20",
    "description": "The Rocketbook Core has real paper pages with a plain dot-grid layout, measuring 8.5 by 11 inches. It costs a fraction of the E Ink tablets in this comparison. You scan pages with the app and wipe them clean.\n\nIt has no pre-built planning templates. It has a smaller listing history than the Fusion line. It needs a compatible erasable pen.\n\nAgainst the Fusion it lacks templates but costs less. Compared with the E Ink devices it is far cheaper but needs scanning. Choose it for real paper with digital capture on a budget.",
    "specs": [
      "Real paper pages",
      "Plain dot-grid layout",
      "8.5 x 11 in"
    ],
    "pros": [
      "Real paper at a much lower tier than the E Ink options",
      "Plain dot-grid pages",
      "Letter size 8.5 x 11 inches",
      "Reusable pages"
    ],
    "cons": [
      "No pre-built planning templates",
      "Smaller listing history than the Fusion line"
    ],
    "bestFor": "Budget-focused buyers who want real paper with digital capture."
  },
  {
    "id": "b0dgbdr2pm-withpaperdn",
    "rank": 5,
    "badge": "Most Premium E Ink \"Paper-Like\" Option",
    "name": "reMarkable Paper Pro with Marker Plus and Basalt Book Folio",
    "price": "$779.00",
    "rating": "4.2",
    "reviews": "540",
    "imageUrl": "https://m.media-amazon.com/images/I/41yKUd9lhbL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0DGBDR2PM?tag=deskfinds0d-20",
    "description": "The reMarkable Paper Pro is the flagship of the paper-feel E Ink lineup. It has a color display and bundled accessories, a Marker Plus stylus and a Basalt Book Folio. It costs nearly double the base reMarkable 2.\n\nThe bundle includes a folio and upgraded pen that are sold separately for other models. There is no real paper. It is a color upgrade at a premium.\n\nAgainst the reMarkable 2 it adds color and accessories at a much higher tier. Compared with the Rocketbook Core it is far more expensive. Choose it for the top-tier paper-feel E Ink experience.",
    "specs": [
      "Color E Ink display, no real paper",
      "Marker Plus stylus and Basalt Book Folio included"
    ],
    "pros": [
      "Bundles a folio and upgraded pen sold separately for other models",
      "Color E Ink display",
      "Flagship paper-feel device",
      "Marker Plus stylus included"
    ],
    "cons": [
      "Significantly more expensive than the base reMarkable 2",
      "No real paper"
    ],
    "bestFor": "Buyers who want the top-tier paper-feel E Ink experience and don't mind the premium."
  }
];

export interface HowWeEvaluatedItem { title: string; description: string; }
export const howWeEvaluated : HowWeEvaluatedItem[] = [
  {
    "title": "Real paper versus screen",
    "description": "We separated real-paper and E Ink picks. The Rocketbook Fusion and Core are real paper, and the reMarkable models are not. We said so plainly."
  },
  {
    "title": "Workflow",
    "description": "We compared scan-and-erase with live saving. Real paper needs scanning, and E Ink does not. Workflow fit mattered."
  },
  {
    "title": "Cost and supplies",
    "description": "We looked at price tier and ongoing supplies. The Core is cheapest, and the Paper Pro is the premium. Supplies were noted."
  },
  {
    "title": "Features and templates",
    "description": "We checked templates, color and accessories. The Fusion adds planning pages, and the Paper Pro adds color. Features were weighed."
  },
  {
    "title": "Track record",
    "description": "We noted established feedback. The reMarkable 2 and Rocketbook Fusion are well proven. Newer devices carried more risk."
  }
];

export interface HowToChooseSection { subheading: string; intro?: string; table?: { headers: string[]; rows: string[][] }; cards?: { label: string; text: string }[]; note?: string; }
export const howToChoose : HowToChooseSection[] = [
  {
    "subheading": "By Paper Preference",
    "intro": "Match the choice to what you want.",
    "table": {
      "headers": [
        "Your preference",
        "Recommended pick"
      ],
      "rows": [
        [
          "Paper-like feel, no real paper",
          "reMarkable 2 with Marker Plus."
        ],
        [
          "Real paper with a planner",
          "Rocketbook Fusion Reusable Undated Productivity Planner."
        ],
        [
          "Newest distraction-free E Ink",
          "reMarkable Paper Pure with Marker."
        ],
        [
          "Cheapest real paper",
          "Rocketbook Core Reusable Smart Notebook."
        ],
        [
          "Top-tier color E Ink",
          "reMarkable Paper Pro with Marker Plus and Folio."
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
          "Rocketbook Core."
        ],
        [
          "Entry to mid tier",
          "Rocketbook Fusion."
        ],
        [
          "Mid tier",
          "reMarkable 2."
        ],
        [
          "Mid to premium tier",
          "reMarkable Paper Pure."
        ],
        [
          "Premium tier",
          "reMarkable Paper Pro."
        ]
      ]
    }
  },
  {
    "subheading": "Real Paper vs E Ink Screen",
    "intro": "Pages against a paper-feel tablet.",
    "cards": [
      {
        "label": "Real paper",
        "text": "You scan pages and wipe them clean. Rocketbook Fusion and Core fit here."
      },
      {
        "label": "E Ink screen",
        "text": "Saves as you write with no supplies. The reMarkable devices fit here."
      }
    ],
    "note": "Choose real paper for the lowest cost and E Ink for convenience."
  },
  {
    "subheading": "By Workflow",
    "intro": "Choose by how you capture notes.",
    "table": {
      "headers": [
        "Workflow",
        "Recommended pick"
      ],
      "rows": [
        [
          "Scan after each session",
          "Rocketbook Core or Fusion."
        ],
        [
          "Live saving",
          "reMarkable 2."
        ],
        [
          "Planning pages",
          "Rocketbook Fusion."
        ],
        [
          "Distraction-free",
          "reMarkable Paper Pure."
        ],
        [
          "Color notes and folio",
          "reMarkable Paper Pro."
        ]
      ]
    }
  },
  {
    "subheading": "For Handwriting Purists Specifically",
    "cards": [
      {
        "label": "Look for",
        "text": "A surface that feels like paper and a pen you like."
      },
      {
        "label": "In this comparison",
        "text": "Rocketbook gives real paper, and reMarkable gives a paper-feel screen."
      }
    ]
  },
  {
    "subheading": "When to Spend More",
    "cards": [
      {
        "label": "Spend more if",
        "text": "You want a screen with no supplies. reMarkable 2 or Paper Pro deliver."
      },
      {
        "label": "Save if",
        "text": "You are happy to scan. Rocketbook Core covers it."
      }
    ]
  }
];

export const buyingCriteria : BuyingCriterion[] = [
  {
    "criterion": "Real paper versus paper-feel screen",
    "explanation": "Rocketbook uses real paper pages that you scan, while reMarkable uses a textured E Ink screen. The Fusion and Core are real paper, and the reMarkable models are not. Decide which you want. A screen is not paper."
  },
  {
    "criterion": "Scanning workflow",
    "explanation": "Real paper needs a scan before erasing, with no live sync. The Rocketbook Fusion and Core work this way. E Ink tablets save as you write. Pick by how you work."
  },
  {
    "criterion": "Cost and running supplies",
    "explanation": "Real paper notebooks cost far less, but need a compatible pen. E Ink tablets cost more but have no supplies. The Rocketbook Core is the cheapest. Consider the total."
  },
  {
    "criterion": "Templates and planning",
    "explanation": "Planners come with structured pages. The Rocketbook Fusion includes planning templates, while the Core is plain dot-grid. Decide if you want templates. E Ink tablets offer templates too."
  },
  {
    "criterion": "Established versus newer devices",
    "explanation": "The reMarkable 2 has the largest feedback pool, while the Paper Pure is newer. Rocketbook products are established. Newer devices carry more risk. Check recent reviews before buying a new model."
  },
  {
    "criterion": "Color and extras",
    "explanation": "Color and accessories add cost. The reMarkable Paper Pro adds color, a pen and a folio. Decide if you need them. Real paper notebooks are monochrome."
  }
];

export const faq : FaqItem[] = [
  {
    "q": "Is this about real paper or a screen that feels like paper?",
    "a": "Both. The Rocketbook picks use real paper, and the reMarkable picks use a textured E Ink screen. Decide which you want."
  },
  {
    "q": "Which is cheaper, real paper or E Ink?",
    "a": "Real paper is far cheaper. The Rocketbook Core is the lowest tier here. E Ink costs more but needs no supplies."
  },
  {
    "q": "Do I need a special pen for either category?",
    "a": "Rocketbook needs a compatible erasable pen. The reMarkable models include a stylus. Check the listing."
  },
  {
    "q": "How do I scan Rocketbook pages?",
    "a": "Open the app and photograph the page. It saves to cloud services. Then wipe it with a damp cloth."
  },
  {
    "q": "Does E Ink feel like paper?",
    "a": "It aims to. The textured screen and friction-tip stylus simulate it. The reMarkable 2 is the most proven."
  },
  {
    "q": "Can I use E Ink in the dark?",
    "a": "Some devices need external lighting. The reMarkable 2 has no front light. Check lighting before buying."
  }
];

export const relatedGuides: { href: string; title: string }[] = [
  { href: "/guide/best-paper-based-digital-notebooks", title: "Best Paper-Based Digital Notebooks (2026)" },
  { href: "/guide/best-digital-notebooks-that-feel-like-paper", title: "Best Digital Notebooks That Feel Like Paper (2026)" },
  { href: "/guide/best-digital-notebooks", title: "Best Digital Notebooks (2026)" }
];
