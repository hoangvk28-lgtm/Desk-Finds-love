export const guideSlug = "best-paper-based-digital-notebooks";
export const guideTitle = "5 Best Paper-Based Digital Notebooks in 2026";
export const metaTitle = "Best Paper-Based Digital Notebooks (2026)";
export const metaDescription = "Five Rocketbook real-paper digital notebooks compared by size, planner templates versus plain pages and scan-to-app capture, with the pen and app you need.";
export const mainKeyword = "digital notebook real paper";
export const introParagraphs = [
  "Paper-based digital notebook is a genuinely different product category from the E Ink tablets in our paper-feel guide. These use real paper pages, and the digital part comes from scanning the page into an app, not from a screen. Every current result for this search is a Rocketbook product, so the choice is about size and page style.",
  "The five picks are the Fusion planner in letter size, the Fusion Hybrid in executive size, the Mini spiral, the Core in letter size with plain dot-grid pages and the Fusion Plus executive notebook. They differ in size, templates and cost. We compared those details from the listings, not from personal use."
];
export const lastUpdated = "2026-08-08";
export const readTime = "7 min";
export const heroImage = "https://m.media-amazon.com/images/I/41DUQEUXetL._SL500_.jpg";

export interface GuideProduct {
  id: string; rank: number; badge: string; name: string; price: string; rating: string; reviews: string;
  imageUrl: string; amazonUrl: string; description: string; specs: string[]; pros: string[]; cons: string[]; bestFor: string;
}
export interface BuyingCriterion { criterion: string; explanation: string; }
export interface FaqItem { q: string; a: string; }

export const products : GuideProduct[] = [
  {
    "id": "b07zhz82dk-paperbaseddn",
    "rank": 1,
    "badge": "Best Overall",
    "name": "Rocketbook Fusion Reusable Undated Productivity Planner, Letter Size",
    "price": "$34.99",
    "rating": "4.6",
    "reviews": "26,593",
    "imageUrl": "https://m.media-amazon.com/images/I/41DUQEUXetL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B07ZHZ82DK?tag=deskfinds0d-20",
    "description": "The Rocketbook Fusion planner in letter size has real paper pages captured through the Rocketbook app. It is the best-regarded product we found for this search. The undated planner templates work alongside blank capture pages.\n\nIt combines planner structure with free-write pages. It requires the Rocketbook app and a FriXion pen to work as intended. The full letter size is not compact.\n\nAgainst the executive Fusion it has more page area but less portability. Compared with the Core it adds templates. Choose it for the most proven real-paper capture notebook.",
    "specs": [
      "Letter size, real paper pages",
      "Scan-to-app capture via Rocketbook app"
    ],
    "pros": [
      "Best-regarded product in this category",
      "Combines planner templates with free-write capture pages",
      "Letter-size writing area",
      "Scan-to-app capture"
    ],
    "cons": [
      "Requires the Rocketbook app and a FriXion pen",
      "Full letter size, not compact"
    ],
    "bestFor": "Buyers who want the most proven real-paper capture notebook available."
  },
  {
    "id": "b07zhyz32m-paperbaseddn",
    "rank": 2,
    "badge": "Best Compact Option",
    "name": "Rocketbook Fusion Hybrid Reusable Planner Notebook, Executive 6x8.8",
    "price": "$29.99",
    "rating": "4.4",
    "reviews": "23,751",
    "imageUrl": "https://m.media-amazon.com/images/I/41VG6OVaZCL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B07ZHYZ32M?tag=deskfinds0d-20",
    "description": "The Fusion Hybrid in executive size has the same real-paper capture concept in a smaller 6 by 8.8 inch format. It has a nearly-as-large feedback pool as the letter-size version. It is more portable.\n\nThe smaller page means less capture area before you need to erase. It uses the same app and pen requirements. It costs less than the letter-size version.\n\nAgainst the letter-size Fusion it is smaller and cheaper. Compared with the Mini it has more room and planner pages. Choose it for the proven capture technology in a more portable size.",
    "specs": [
      "6 x 8.8 in",
      "Scan-to-app capture via Rocketbook app"
    ],
    "pros": [
      "Massive proven feedback pool for a smaller format",
      "More portable than the letter-size Fusion",
      "Planner pages included",
      "Scan-to-app capture"
    ],
    "cons": [
      "Smaller page means less capture area before erasing",
      "Requires the app and a FriXion pen"
    ],
    "bestFor": "Buyers who want the proven capture technology in a more portable size."
  },
  {
    "id": "b07czf628c-paperbaseddn",
    "rank": 3,
    "badge": "Best Budget Pick",
    "name": "Rocketbook Smart Reusable Notebook, Mini Spiral Notebook",
    "price": "$14.99",
    "rating": "4.4",
    "reviews": "11,065",
    "imageUrl": "https://m.media-amazon.com/images/I/41E9SFRPDeL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B07CZF628C?tag=deskfinds0d-20",
    "description": "The Rocketbook Mini spiral notebook is the lowest priced product in this comparison. It is spiral-bound and captures pages through the Rocketbook app. It has a very large, well-established feedback pool.\n\nThe small page limits how much can be captured per page. It has no planner templates, only plain pages. It suits quick notes.\n\nAgainst the executive Fusion it is smaller and cheaper. Compared with the Core it has far less room. Choose it for low-cost, proven real-paper capture without planner features.",
    "specs": [
      "Mini spiral-bound",
      "Scan-to-app capture via Rocketbook app"
    ],
    "pros": [
      "Lowest price of any product in this comparison",
      "Very large, well-established feedback pool",
      "Spiral-bound and pocketable",
      "Scan-to-app capture"
    ],
    "cons": [
      "Small page limits capture per page",
      "No planner templates, plain pages only"
    ],
    "bestFor": "Buyers who want low-cost, proven real-paper capture without planner features."
  },
  {
    "id": "b0dp3jmp14-paperbaseddn",
    "rank": 4,
    "badge": "Best Full-Size Plain Pages",
    "name": "Rocketbook Core Reusable Smart Notebook, Letter Size 8.5x11",
    "price": "$26.99",
    "rating": "4.5",
    "reviews": "100",
    "imageUrl": "https://m.media-amazon.com/images/I/41RhAqe3azL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0DP3JMP14?tag=deskfinds0d-20",
    "description": "The Rocketbook Core has plain dot-grid, full letter-size paper pages at 8.5 by 11 inches. It gives real-paper capture without the Fusion's built-in planner templates. It scans through the Rocketbook app.\n\nIt has a full-size writing area and no pre-built templates, which suits a blank canvas. It has a much smaller feedback pool than the Fusion line at the time of writing. It costs more than the Mini.\n\nAgainst the Fusion it drops the planner. Compared with the Mini it has far more room. Choose it for full-size real-paper capture without planner structure.",
    "specs": [
      "8.5 x 11 in",
      "Plain dot-grid pages",
      "Scan-to-app capture via Rocketbook app"
    ],
    "pros": [
      "Full-size writing area",
      "No pre-built templates for a blank canvas",
      "Plain dot-grid pages",
      "Scan-to-app capture"
    ],
    "cons": [
      "Much smaller feedback pool than the Fusion line",
      "Costs more than the Mini"
    ],
    "bestFor": "Buyers who want full-size real-paper capture without planner structure."
  },
  {
    "id": "b0clppzzjl-paperbaseddn",
    "rank": 5,
    "badge": "Best Upgraded Template Set",
    "name": "Rocketbook Fusion Plus Reusable Notebook Planner, Executive 6x8.8",
    "price": "$31.99",
    "rating": "4.4",
    "reviews": "3,200",
    "imageUrl": "https://m.media-amazon.com/images/I/416XcHl7ssL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0CLPPZZJL?tag=deskfinds0d-20",
    "description": "The Fusion Plus executive notebook is the newer template revision of the Fusion line, at 6 by 8.8 inches. It offers real-paper capture and updated page layouts. It uses the same proven capture technology as the rest of the Fusion line.\n\nIt has the newest template set in the lineup. It has a smaller feedback pool than the standard Fusion at the same size. It costs more than the standard Fusion Hybrid.\n\nAgainst the Fusion Hybrid it has newer layouts. Compared with the Core it has templates. Choose it for the newest template layout on real paper.",
    "specs": [
      "6 x 8.8 in",
      "Fusion Plus template revision"
    ],
    "pros": [
      "Newest template set in the lineup",
      "Same proven capture technology as the rest of the Fusion line",
      "Executive size",
      "Updated page layouts"
    ],
    "cons": [
      "Smaller feedback pool than the standard Fusion",
      "Costs more than the standard Fusion Hybrid"
    ],
    "bestFor": "Buyers who want the newest template layout on real paper."
  }
];

export interface HowWeEvaluatedItem { title: string; description: string; }
export const howWeEvaluated : HowWeEvaluatedItem[] = [
  {
    "title": "Real-paper workflow",
    "description": "We confirmed all five use real paper and scan through the app. We noted the app and pen requirements. Workflow mattered."
  },
  {
    "title": "Size and portability",
    "description": "We compared Mini, executive and letter sizes. The Mini is most portable, and the letter Fusion has the most room. We matched size to where you write."
  },
  {
    "title": "Templates and structure",
    "description": "We looked at planner pages versus plain pages. The Fusion line has templates, and the Core and Mini are plain. Fit mattered."
  },
  {
    "title": "Track record",
    "description": "We noted established feedback. The Fusion line is well proven, and the Core and Fusion Plus have less. History counted."
  },
  {
    "title": "Value",
    "description": "We weighed price tier against size and features. The Mini is cheapest, and Fusion Plus costs more. Value was judged per use."
  }
];

export interface HowToChooseSection { subheading: string; intro?: string; table?: { headers: string[]; rows: string[][] }; cards?: { label: string; text: string }[]; note?: string; }
export const howToChoose : HowToChooseSection[] = [
  {
    "subheading": "By Size and Style",
    "intro": "Match the notebook to your habits.",
    "table": {
      "headers": [
        "Your habit",
        "Recommended pick"
      ],
      "rows": [
        [
          "Planner plus free-write, full size",
          "Rocketbook Fusion Reusable Undated Productivity Planner, Letter."
        ],
        [
          "Planner, portable",
          "Rocketbook Fusion Hybrid Reusable Planner Notebook, Executive."
        ],
        [
          "Quick notes, cheapest",
          "Rocketbook Smart Reusable Notebook, Mini Spiral."
        ],
        [
          "Plain pages, full size",
          "Rocketbook Core Reusable Smart Notebook, Letter."
        ],
        [
          "Newest planner layout",
          "Rocketbook Fusion Plus Reusable Notebook Planner, Executive."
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
          "Rocketbook Mini Spiral."
        ],
        [
          "Entry to mid tier",
          "Rocketbook Fusion Hybrid Executive."
        ],
        [
          "Mid tier",
          "Rocketbook Core Letter."
        ],
        [
          "Mid to premium tier",
          "Rocketbook Fusion Letter Planner."
        ],
        [
          "Premium tier",
          "Rocketbook Fusion Plus Executive."
        ]
      ]
    }
  },
  {
    "subheading": "Planner vs Plain Pages",
    "intro": "Structure against a blank canvas.",
    "cards": [
      {
        "label": "Planner",
        "text": "Templates plus free-write pages. The Fusion line fits here."
      },
      {
        "label": "Plain",
        "text": "Dot-grid pages with no templates. The Core and Mini fit here."
      }
    ],
    "note": "Choose planner pages for structure and plain pages for freedom."
  },
  {
    "subheading": "By Where You Write",
    "intro": "Choose by your setting.",
    "table": {
      "headers": [
        "Setting",
        "Recommended pick"
      ],
      "rows": [
        [
          "Desk, big pages",
          "Fusion Letter or Core Letter."
        ],
        [
          "Bag and meetings",
          "Fusion Hybrid Executive."
        ],
        [
          "Pocket",
          "Mini Spiral."
        ],
        [
          "Planning and notes",
          "Fusion Plus Executive."
        ],
        [
          "Plain diagrams",
          "Core Letter."
        ]
      ]
    }
  },
  {
    "subheading": "For Planners and Journalers Specifically",
    "cards": [
      {
        "label": "Look for",
        "text": "Templates, enough page size and an easy scanning habit."
      },
      {
        "label": "In this comparison",
        "text": "The Fusion line combines planner pages with capture pages."
      }
    ]
  },
  {
    "subheading": "When to Spend More",
    "cards": [
      {
        "label": "Spend more if",
        "text": "You want the newest templates. Fusion Plus offers them."
      },
      {
        "label": "Save if",
        "text": "You want plain capture. The Mini and Core cover it."
      }
    ]
  }
];

export const buyingCriteria : BuyingCriterion[] = [
  {
    "criterion": "Real paper, scanned",
    "explanation": "These notebooks use real paper pages that you scan into the app. They are not screens. The digital part is the scan. Know the workflow before you buy."
  },
  {
    "criterion": "The pen and app requirement",
    "explanation": "Rocketbook pages need a FriXion pen to wipe clean, and the app to scan. The listings state it. Check you can use both. A wrong pen will not erase."
  },
  {
    "criterion": "Size and portability",
    "explanation": "Sizes range from the Mini to letter. The Mini is pocketable, the executive formats fit a bag and the letter formats take desk space. Choose by where you write. Small pages limit capture per page. Pick the largest size you will carry."
  },
  {
    "criterion": "Templates versus plain pages",
    "explanation": "Fusion notebooks add planner templates, while the Core and Mini are plain. Decide if you want structure. The Fusion Plus has the newest layout. Plain pages suit sketches and diagrams."
  },
  {
    "criterion": "Cost and reuse",
    "explanation": "Real paper is cheap and reusable. The Mini is the cheapest. Wiping pages saves paper. Consider the total cost."
  },
  {
    "criterion": "Track record",
    "explanation": "The Fusion line has a very large feedback pool, and the Core has less. Newer layouts like Fusion Plus carry less history. Check reviews. A short history is not a flaw, but it is a risk."
  }
];

export const faq : FaqItem[] = [
  {
    "q": "How reliable is the scan-to-app capture?",
    "a": "It works well when pages are flat and well lit. The Rocketbook app reads the symbols at the bottom. Scan before you erase."
  },
  {
    "q": "Do I need a special pen?",
    "a": "Yes. A compatible FriXion-type erasable pen is needed so pages wipe clean. The listings state it."
  },
  {
    "q": "Can I get planner templates with real-paper capture?",
    "a": "Yes. The Fusion and Fusion Plus notebooks include planner templates alongside capture pages. The Core and Mini are plain."
  },
  {
    "q": "How do I erase a page?",
    "a": "Wipe it with a damp cloth after scanning. Let it dry before writing again. Do not erase before you scan."
  },
  {
    "q": "Which size should I pick?",
    "a": "Pick the Mini for pockets, executive for bags and letter for desks. Consider how much you write per page. Small pages limit capture per page."
  },
  {
    "q": "Is this the same as an E Ink tablet?",
    "a": "No. These are paper pages scanned into an app. E Ink tablets are screens. The two categories differ."
  }
];

export const relatedGuides: { href: string; title: string }[] = [
  { href: "/guide/best-digital-notebooks-that-feel-like-paper", title: "Best Digital Notebooks That Feel Like Paper (2026)" },
  { href: "/guide/best-reusable-digital-notebooks", title: "Best Reusable Digital Notebooks (2026)" },
  { href: "/guide/best-digital-notebooks", title: "Best Digital Notebooks (2026)" }
];
