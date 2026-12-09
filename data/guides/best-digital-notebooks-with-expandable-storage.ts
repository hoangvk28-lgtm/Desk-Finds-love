export const guideSlug = "best-digital-notebooks-with-expandable-storage";
export const guideTitle = "5 Best Digital Notebooks with Expandable Storage in 2026";
export const metaTitle = "Best Digital Notebooks with Expandable Storage";
export const metaDescription = "Five digital notebooks compared on storage, since none has a removable card slot: fixed 64GB tiers, cloud workarounds, refurbished value and the reMarkable 2.";
export const mainKeyword = "digital notebook expandable storage";
export const introParagraphs = [
  "We need to correct an assumption here. None of the leading E Ink notebooks, the Kindle Scribe, reMarkable, XPPen or BOOX, currently ship with a user-accessible microSD or removable storage slot as a standard feature. What buyers actually control is which fixed storage tier they purchase. Plan for the size you need on day one.",
  "So instead of a false promise, this guide compares the largest fixed storage tiers and the ways to stretch them. The five picks are the Kindle Scribe Colorsoft 64GB, the BOOX Note Air 5 C with 64GB and Android cloud apps, a Like-New Kindle Scribe 64GB, a new 16GB Kindle Scribe and the reMarkable 2. We used listing details, not personal use."
];
export const lastUpdated = "2026-08-08";
export const readTime = "7 min";
export const heroImage = "https://m.media-amazon.com/images/I/31TxeKtPWwL._SL500_.jpg";

export interface GuideProduct {
  id: string; rank: number; badge: string; name: string; price: string; rating: string; reviews: string;
  imageUrl: string; amazonUrl: string; description: string; specs: string[]; pros: string[]; cons: string[]; bestFor: string;
}
export interface BuyingCriterion { criterion: string; explanation: string; }
export interface FaqItem { q: string; a: string; }

export const products : GuideProduct[] = [
  {
    "id": "b0fc1vjjfp-storagedn",
    "rank": 1,
    "badge": "Largest Fixed Storage",
    "name": "Amazon Kindle Scribe Colorsoft 64GB",
    "price": "$679.99",
    "rating": "n/a",
    "reviews": "0",
    "imageUrl": "https://m.media-amazon.com/images/I/31TxeKtPWwL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0FC1VJJFP?tag=deskfinds0d-20",
    "description": "The Kindle Scribe Colorsoft has 64GB of fixed storage, the largest fixed capacity in this comparison. It has a color E Ink display and no removable card slot. It offers the most storage you can buy in a single configuration.\n\nIt is not expandable, so capacity is fixed at purchase. That makes sizing correct on day one important. It costs more than the BOOX.\n\nAgainst the BOOX it has the same capacity but a closed ecosystem. Compared with the Like-New Kindle Scribe it is new with color but costs far more. Choose it for maximum available storage in new condition.",
    "specs": [
      "64GB fixed storage",
      "Color E Ink display",
      "No removable card slot"
    ],
    "pros": [
      "Largest fixed storage tier in this comparison",
      "Color E Ink display",
      "New condition with full warranty",
      "Ample space for many notebooks"
    ],
    "cons": [
      "Not truly expandable, capacity is fixed at purchase",
      "No removable card slot",
      "Higher tier than the refurbished 64GB"
    ],
    "bestFor": "Buyers who want maximum available storage and understand it's a fixed tier, not expandable."
  },
  {
    "id": "b0fr4kxmkf-storagedn",
    "rank": 2,
    "badge": "Best Android-Based Storage Flexibility",
    "name": "BOOX Note Air 5 C, 6GB RAM / 64GB Storage",
    "price": "$529.99",
    "rating": "4.3",
    "reviews": "310",
    "imageUrl": "https://m.media-amazon.com/images/I/41BunSeRP3L._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0FR4KXMKF?tag=deskfinds0d-20",
    "description": "The BOOX Note Air 5 C has 64GB of fixed storage and 6GB of RAM. It runs Android, so cloud storage apps give flexibility. You can offload files to cloud services more easily than on closed ecosystems.\n\nThat effectively extends usable capacity even without a physical expansion slot. It has the same top-tier fixed storage as the Kindle Scribe Colorsoft. It still has no removable card slot.\n\nAgainst the Kindle Scribe Colorsoft it costs less and adds app flexibility. Compared with the reMarkable 2 it has far more flexibility. Choose it to supplement fixed storage with cloud apps.",
    "specs": [
      "64GB fixed storage",
      "6GB RAM",
      "Runs Android for cloud storage apps"
    ],
    "pros": [
      "Same top-tier fixed storage as the Kindle Scribe Colorsoft",
      "Android cloud app flexibility extends usable capacity",
      "6GB of RAM",
      "Color E Ink display"
    ],
    "cons": [
      "Still no physical removable card slot",
      "Cloud use depends on connectivity"
    ],
    "bestFor": "Buyers who want to supplement fixed storage with flexible cloud app options via Android."
  },
  {
    "id": "b0d4jkm1s7-storagedn",
    "rank": 3,
    "badge": "Best Value High-Capacity Option",
    "name": "Like-New Amazon Kindle Scribe (64GB)",
    "price": "$323.99",
    "rating": "4.3",
    "reviews": "425",
    "imageUrl": "https://m.media-amazon.com/images/I/31vXCSmH+ML._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0D4JKM1S7?tag=deskfinds0d-20",
    "description": "The Like-New Kindle Scribe in 64GB has the same 64GB fixed capacity as the new Colorsoft. It is in Like-New refurbished condition at less than half the price. It is the best value for high capacity.\n\nLike-New means light cosmetic wear is possible. Check the listing's grading terms. Warranty terms on refurbished units may be shorter.\n\nAgainst the Colorsoft it offers the same storage without color for far less. Compared with the new 16GB model it has four times the storage. Choose it for maximum storage without paying full price.",
    "specs": [
      "64GB fixed storage, Like-New condition"
    ],
    "pros": [
      "Same top storage tier as the new Colorsoft at a fraction of the cost",
      "64GB fixed storage",
      "Like-New certified condition",
      "Best value for capacity"
    ],
    "cons": [
      "Like-New condition means light cosmetic wear is possible",
      "Refurbished warranty may be shorter than new"
    ],
    "bestFor": "Budget-focused buyers who want maximum storage without paying full price."
  },
  {
    "id": "b0cz9vfqp-storagedn",
    "rank": 4,
    "badge": "Lower Storage, New Condition",
    "name": "Amazon Kindle Scribe (16GB, New)",
    "price": "$399.99",
    "rating": "n/a",
    "reviews": "0",
    "imageUrl": "https://m.media-amazon.com/images/I/316t+ALq6FL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0CZ9VFQ2P?tag=deskfinds0d-20",
    "description": "The new Kindle Scribe in 16GB has a quarter of the storage of the top picks. It costs more than the refurbished 64GB option. It is included so buyers can see it is not the best value if storage is the priority.\n\nIt carries a full manufacturer warranty and is in new condition. The 16GB is enough for light use. It suits buyers who do not need much space.\n\nAgainst the Like-New 64GB it costs more for less storage. Compared with the reMarkable 2 it has a reading ecosystem. Choose it if you want a new-unit warranty and do not need maximum storage.",
    "specs": [
      "16GB fixed storage",
      "New condition, full warranty"
    ],
    "pros": [
      "Full manufacturer warranty as a new unit",
      "New condition",
      "Enough for light use",
      "Established Kindle ecosystem"
    ],
    "cons": [
      "Least storage of any pick here",
      "Higher tier than the refurbished 64GB option"
    ],
    "bestFor": "Buyers who specifically want a new-unit warranty and don't need maximum storage."
  },
  {
    "id": "b08hdl3xjr-storagedn",
    "rank": 5,
    "badge": "Most Proven, Fixed Storage Tier",
    "name": "reMarkable 2 with Marker Plus",
    "price": "$449.00",
    "rating": "4.4",
    "reviews": "1,354",
    "imageUrl": "https://m.media-amazon.com/images/I/31x5OLmX1ZL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B08HDL3XJR?tag=deskfinds0d-20",
    "description": "The reMarkable 2 with Marker Plus has the largest, best-regarded feedback pool of any device here. Its storage is a fixed tier without a removable expansion option, like the rest of the lineup. The Marker Plus stylus is included.\n\nThe listing says to check the current spec for the storage size. It is a writing-focused device. It costs more than the Kindle Scribe.\n\nAgainst the Kindle Scribe it is more writing-focused with no card slot either. Compared with the BOOX it has no Android cloud apps. Choose it for the most field-tested device if you can work within its fixed storage.",
    "specs": [
      "Fixed storage tier, check current spec",
      "Marker Plus stylus included"
    ],
    "pros": [
      "Largest, most proven feedback pool in this comparison",
      "Marker Plus stylus included",
      "Field-tested writing feel",
      "Writing-focused ecosystem"
    ],
    "cons": [
      "No removable storage expansion",
      "Storage size should be checked on the current spec"
    ],
    "bestFor": "Buyers who prioritize the most field-tested device and can work within its fixed storage tier."
  }
];

export interface HowWeEvaluatedItem { title: string; description: string; }
export const howWeEvaluated : HowWeEvaluatedItem[] = [
  {
    "title": "Expansion reality",
    "description": "We checked each listing for removable storage. None offers it, so we said so plainly. We compared fixed tiers instead."
  },
  {
    "title": "Fixed capacity",
    "description": "We compared storage tiers. The Kindle Scribe Colorsoft, BOOX and Like-New Scribe offer 64GB, and the new Scribe offers 16GB. More storage earned credit."
  },
  {
    "title": "Cloud and ecosystem flexibility",
    "description": "We looked at how each device extends storage through the cloud. The BOOX runs Android cloud apps. Closed ecosystems scored lower."
  },
  {
    "title": "Refurbished value",
    "description": "We weighed Like-New value against new. The Like-New 64GB is the best capacity per tier. Wear and warranty risks were flagged."
  },
  {
    "title": "Track record",
    "description": "We noted established feedback. The reMarkable 2 has the largest pool. Newer or refurbished listings carried more risk."
  }
];

export interface HowToChooseSection { subheading: string; intro?: string; table?: { headers: string[]; rows: string[][] }; cards?: { label: string; text: string }[]; note?: string; }
export const howToChoose : HowToChooseSection[] = [
  {
    "subheading": "By Storage Need",
    "intro": "Match the tier to your library.",
    "table": {
      "headers": [
        "Your need",
        "Recommended pick"
      ],
      "rows": [
        [
          "Maximum new storage with color",
          "Amazon Kindle Scribe Colorsoft 64GB."
        ],
        [
          "Fixed 64GB plus cloud apps",
          "BOOX Note Air 5 C 64GB."
        ],
        [
          "Most storage per dollar",
          "Like-New Amazon Kindle Scribe (64GB)."
        ],
        [
          "Light use, new with warranty",
          "Amazon Kindle Scribe (16GB, New)."
        ],
        [
          "Most field-tested writing device",
          "reMarkable 2 with Marker Plus."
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
          "Like-New Kindle Scribe (64GB)."
        ],
        [
          "Entry to mid tier",
          "Amazon Kindle Scribe (16GB, New)."
        ],
        [
          "Mid tier",
          "reMarkable 2 with Marker Plus."
        ],
        [
          "Mid to premium tier",
          "BOOX Note Air 5 C."
        ],
        [
          "Premium tier",
          "Amazon Kindle Scribe Colorsoft 64GB."
        ]
      ]
    }
  },
  {
    "subheading": "Fixed Storage vs Cloud Extension",
    "intro": "Built-in space against offloading.",
    "cards": [
      {
        "label": "Fixed storage",
        "text": "Everything on the device. Kindle Scribe and reMarkable 2 fit here."
      },
      {
        "label": "Cloud extension",
        "text": "Offload files to extend capacity. The BOOX Android cloud apps fit here."
      }
    ],
    "note": "Choose a bigger fixed tier for simplicity and Android cloud apps for flexibility."
  },
  {
    "subheading": "By Use",
    "intro": "Choose by what you store.",
    "table": {
      "headers": [
        "Use",
        "Recommended pick"
      ],
      "rows": [
        [
          "Large PDF library",
          "Like-New Kindle Scribe 64GB or Colorsoft 64GB."
        ],
        [
          "Mostly notes",
          "reMarkable 2."
        ],
        [
          "Notes plus cloud",
          "BOOX Note Air 5 C."
        ],
        [
          "Light reading and notes",
          "Kindle Scribe 16GB."
        ],
        [
          "Color notes",
          "Kindle Scribe Colorsoft."
        ]
      ]
    }
  },
  {
    "subheading": "For Heavy PDF and Notebook Users Specifically",
    "cards": [
      {
        "label": "Look for",
        "text": "A 64GB tier, cloud sync and a device you can offload from."
      },
      {
        "label": "In this comparison",
        "text": "The Colorsoft, BOOX and Like-New Scribe all offer 64GB."
      }
    ]
  },
  {
    "subheading": "When to Spend More",
    "cards": [
      {
        "label": "Spend more if",
        "text": "You want color and the largest new tier. The Colorsoft offers both."
      },
      {
        "label": "Save if",
        "text": "You want 64GB cheaply. The Like-New Scribe covers it."
      }
    ]
  }
];

export const buyingCriteria : BuyingCriterion[] = [
  {
    "criterion": "No removable card slot",
    "explanation": "None of the leading E Ink notebooks has a user-accessible microSD slot as a standard feature. The storage you buy is the storage you keep. Do not assume expansion later. Choose your tier carefully."
  },
  {
    "criterion": "Fixed tier sizing",
    "explanation": "Pick storage for your actual needs. 64GB suits large libraries and many notebooks, and 16GB suits light use. The Like-New Kindle Scribe 64GB is the cheapest way to 64GB. Running out means replacing the device."
  },
  {
    "criterion": "Cloud storage as an extension",
    "explanation": "Cloud services effectively extend usable capacity. The BOOX Note Air 5 C runs Android and cloud storage apps, while closed ecosystems offer fewer options. Plan to offload files. Connectivity matters."
  },
  {
    "criterion": "Refurbished for more storage",
    "explanation": "Refurbished units can offer more storage for less. The Like-New Kindle Scribe 64GB beats the new 16GB on capacity. Check grading and warranty. Savings change with listings."
  },
  {
    "criterion": "PDF and notebook size",
    "explanation": "Large PDFs and many notebooks use space. Heavy users need more storage. Light note-takers do not. Estimate your library."
  },
  {
    "criterion": "Ecosystem and sync",
    "explanation": "Syncing to cloud reduces on-device needs. The reMarkable 2 and Kindle sync through their own services. Check what syncs and what costs extra. A subscription may apply."
  }
];

export const faq : FaqItem[] = [
  {
    "q": "Do any digital notebooks have a removable microSD card slot?",
    "a": "None of the leading ones listed here do. The Kindle Scribe, BOOX and reMarkable models use fixed storage. Choose the tier you need."
  },
  {
    "q": "What is the best way to get more storage?",
    "a": "Buy a larger fixed tier or use cloud storage. The BOOX runs Android cloud apps, and the Like-New Kindle Scribe 64GB offers capacity cheaply. Plan before buying."
  },
  {
    "q": "Is refurbished a good way to get more storage for less?",
    "a": "Often yes. The Like-New Kindle Scribe 64GB offers four times the new base model's storage. Check grading and warranty."
  },
  {
    "q": "How much storage do I need?",
    "a": "Notes use little space, and large PDFs use more. 64GB suits big libraries. 16GB suits light use."
  },
  {
    "q": "Can I free up space on the device?",
    "a": "Yes. Delete unused files or offload to cloud services. The BOOX makes this easier through Android apps."
  },
  {
    "q": "Will storage be an issue later?",
    "a": "It can be if your library grows. Fixed storage cannot be expanded. Choose a larger tier if unsure."
  }
];

export const relatedGuides: { href: string; title: string }[] = [
  { href: "/guide/best-digital-notebooks-for-pdfs", title: "Best Digital Notebooks for PDFs (2026)" },
  { href: "/guide/best-refurbished-digital-notebooks", title: "Best Refurbished Digital Notebooks (2026)" },
  { href: "/guide/best-digital-notebooks", title: "Best Digital Notebooks (2026)" }
];
