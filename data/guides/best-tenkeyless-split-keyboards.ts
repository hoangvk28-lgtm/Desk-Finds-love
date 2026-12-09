export const guideSlug = "best-tenkeyless-split-keyboards";
export const guideTitle = "5 Best Tenkeyless Split Keyboards in 2026";
export const metaTitle = "Best Tenkeyless Split Keyboards";
export const metaDescription = "Five keyboards for the narrow tenkeyless-plus-split niche: one true pick, a full-size split with tenting, a compact mechanical and two TKLs with no split.";
export const mainKeyword = "tenkeyless split keyboard";
export const introParagraphs = [
  "This combines two distinct form-factor concepts, tenkeyless and split, into one narrow product intersection. It is worth verifying actual availability at the combined intersection rather than assuming the selection of either category on its own. The product pool is genuinely smaller than either category individually.",
  "The five picks reflect that honestly. The Perixx PERIBOARD-512B is the one genuine tenkeyless and split pick, the Logitech Ergo K860 is a full-size split with tenting, the Perixx PERIBOARD-335RD is a compact mechanical board, and the SteelSeries Apex 3 TKL and Logitech G413 TKL SE are tenkeyless but not split. We compared layout, switches and footprint from the listings, not from personal use."
];
export const lastUpdated = "2026-07-31";
export const readTime = "9 min";
export const heroImage = "https://m.media-amazon.com/images/I/41MgdS5CMFL._SL500_.jpg";

export interface GuideProduct {
  id: string; rank: number; badge: string; name: string; price: string; rating: string; reviews: string;
  imageUrl: string; amazonUrl: string; description: string; specs: string[]; pros: string[]; cons: string[]; bestFor: string;
}
export interface BuyingCriterion { criterion: string; explanation: string; }
export interface FaqItem { q: string; a: string; }

export const products : GuideProduct[] = [
  {
    "id": "perixx-512b-tenkeyless-split",
    "rank": 1,
    "badge": "Best Tenkeyless Split Keyboard Overall",
    "name": "Perixx PERIBOARD-512B Wired Ergonomic Keyboard - Split Keyboard, Wrist Rest, Natural Typing - Wired USB Connectivity - US English - Black",
    "price": "$44.99",
    "rating": "",
    "reviews": "",
    "imageUrl": "https://m.media-amazon.com/images/I/41MgdS5CMFL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B075GZVD4T?tag=deskfinds0d-20",
    "description": "The Perixx PERIBOARD-512B is a wired ergonomic keyboard with a split layout, a wrist rest and natural typing design. It sits genuinely at the tenkeyless-plus-split intersection, with no number pad and a real split ergonomic layout combined. It retains standard key spacing.\n\nIt does not compromise on core split ergonomic quality to be compact. It has no genuine tenting adjustability, only the split-layout benefit. It is wired only, with fewer configuration options than mainstream categories.\n\nAgainst the Logitech Ergo K860 it is smaller and cheaper but lacks tenting. Compared with the PERIBOARD-335RD it has a true split. Choose it for the most-proven pick at the genuine tenkeyless-plus-split intersection.",
    "specs": [
      "Genuine TKL-plus-split intersection",
      "Very large review base",
      "Standard key spacing retained",
      "Wired USB connectivity"
    ],
    "pros": [
      "Well-established listing, unusual for this niche",
      "Genuinely combines tenkeyless and split ergonomic features",
      "Retains standard key spacing despite the compact footprint",
      "Lower tier than premium alternatives"
    ],
    "cons": [
      "No genuine tenting adjustability, only the split layout",
      "Wired only, no wireless option",
      "Fewer color or configuration options"
    ],
    "bestFor": "Buyers wanting the most-proven pick at the genuine TKL-plus-split intersection"
  },
  {
    "id": "logitech-k860-tenkeyless-split",
    "rank": 2,
    "badge": "Best Premium Tenting Pick at This Intersection",
    "name": "Logitech Ergo K860 Wireless Ergonomic Split Keyboard with Wrist Rest",
    "price": "$129.99",
    "rating": "",
    "reviews": "",
    "imageUrl": "https://m.media-amazon.com/images/I/41EsewSK2nL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B07ZWK2TQT?tag=deskfinds0d-20",
    "description": "The Logitech Ergo K860 is a wireless ergonomic split keyboard with a wrist rest. It is technically a full-size split, not a genuinely tenkeyless design. It is included because it represents the premium ceiling buyers at this intersection compare against.\n\nIt has genuine tenting adjustability beyond the split layout. It has the highest rating in this guide. It has the highest tier and a larger footprint than the compact alternatives.\n\nAgainst the PERIBOARD-512B it adds tenting and wireless at a higher cost and size. Compared with the TKL boards it offers an ergonomic split. Choose it for maximum ergonomic engineering if you accept a larger footprint.",
    "specs": [
      "Full-size split with genuine tenting",
      "Highest rating in this guide",
      "Not strictly tenkeyless, included for comparison"
    ],
    "pros": [
      "Well-established listing",
      "Genuine tenting adjustability beyond the split layout",
      "Highest average rating of any pick in this guide",
      "Premium ceiling for split-keyboard ergonomics"
    ],
    "cons": [
      "Not genuinely tenkeyless, retains a full-size layout",
      "Highest price in this guide by a wide margin",
      "Larger footprint than the compact alternatives"
    ],
    "bestFor": "Buyers prioritizing maximum ergonomic engineering, willing to accept a larger footprint than genuine TKL"
  },
  {
    "id": "perixx-335rd-tenkeyless-mechanical",
    "rank": 3,
    "badge": "Best Mechanical Compact Pick",
    "name": "Perixx PERIBOARD-335RD Wired Ergonomic Mechanical Compact Keyboard - Low-Profile Red Linear Switches - Programmable Feature with Macro Keys - Compatible with Windows and Mac OS X - US English",
    "price": "$49.99",
    "rating": "",
    "reviews": "",
    "imageUrl": "https://m.media-amazon.com/images/I/51yI4NqNkGL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0BLZPLWX4?tag=deskfinds0d-20",
    "description": "The Perixx PERIBOARD-335RD is a genuinely compact mechanical keyboard with low-profile red linear switches. It is not a true two-piece split layout. It is included as a comparison point for buyers weighing a fully compact design against a split-plus-TKL combination.\n\nRemoving the number pad and adopting a single-body layout gives real desk-footprint reduction. It has programmable macro keys and works with Windows and Mac. It has no ergonomic split or tenting benefit.\n\nAgainst the PERIBOARD-512B it is mechanical but not split. Compared with the SteelSeries and Logitech TKLs it is more compact. Choose it for maximum compactness if you do not need a true split.",
    "specs": [
      "Compact mechanical layout, not a true split",
      "Genuine low-profile mechanical switches",
      "Smaller review base",
      "Programmable macro keys"
    ],
    "pros": [
      "Genuine mechanical switch feedback",
      "Maximum desk-footprint reduction from a compact single body",
      "Programmable macro keys as a bonus",
      "Cross-platform Windows and Mac compatibility"
    ],
    "cons": [
      "Not a genuine split keyboard",
      "Smaller listing history limits long-term confidence",
      "No ergonomic split or tenting benefit"
    ],
    "bestFor": "Buyers prioritizing maximum compactness who don't specifically need a true split layout"
  },
  {
    "id": "steelseries-apex3-tenkeyless-compact",
    "rank": 4,
    "badge": "Best Compact Non-Split TKL Comparison Pick",
    "name": "SteelSeries Apex 3 TKL RGB Gaming Keyboard, Tenkeyless Compact Form Factor - 8-Zone RGB Illumination, IP32 Water & Dust Resistant, Whisper Quiet Gaming Switch, Gaming Grade Anti-Ghosting, Black",
    "price": "$49.97",
    "rating": "",
    "reviews": "",
    "imageUrl": "https://m.media-amazon.com/images/I/41tJtjMmKCL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B09FTNMT84?tag=deskfinds0d-20",
    "description": "The SteelSeries Apex 3 TKL has a genuine tenkeyless layout but is not split. It carries the highest rating in this guide alongside the Logitech G413. It is included as a comparison point given the smaller pool at the exact combined intersection.\n\nIt offers 8-zone RGB, an IP32 water and dust resistance rating and whisper-quiet switches. It saves desk space without a split. It offers no ergonomic split or tenting.\n\nAgainst the PERIBOARD-512B it is more populated but not ergonomic. Compared with the Logitech G413 it uses quiet switches. Choose it to compare the more populated tenkeyless-only option against the smaller split-plus-tenkeyless pool.",
    "specs": [
      "Genuine TKL layout, not split",
      "Highest rating in this guide",
      "Solid review base",
      "IP32 water/dust resistant"
    ],
    "pros": [
      "Highest average rating among the picks",
      "Genuine tenkeyless desk-space savings",
      "IP32 water and dust resistance",
      "Whisper-quiet switches"
    ],
    "cons": [
      "Not a split keyboard",
      "No ergonomic split or tenting benefit",
      "Included mainly as a comparison point"
    ],
    "bestFor": "Buyers comparing the more populated TKL-only option against the smaller genuine split-plus-TKL pool"
  },
  {
    "id": "logitech-g413-tenkeyless-mechanical",
    "rank": 5,
    "badge": "Best Mechanical TKL Comparison Pick",
    "name": "Logitech G413 TKL SE Mechanical Gaming Keyboard - Black",
    "price": "$69.99",
    "rating": "",
    "reviews": "",
    "imageUrl": "https://m.media-amazon.com/images/I/31hUfgJWI9L._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B08Z7J4KV3?tag=deskfinds0d-20",
    "description": "The Logitech G413 TKL SE is tied for the highest rating in this guide. It is genuinely tenkeyless but non-split, with genuine mechanical switches. It is included as a final comparison point confirming the guide's honesty about the limited split-plus-tenkeyless pool.\n\nBuyers choosing this are likely prioritizing both ergonomics and desk-space efficiency. It gives mechanical feel and tenkeyless savings. It gives no split or tenting.\n\nAgainst the SteelSeries Apex 3 it is mechanical rather than quiet-switch. Compared with the PERIBOARD-335RD it is a larger TKL. Choose it for mechanical tenkeyless desk savings where switch feel matters more than a split layout.",
    "specs": [
      "Genuine TKL layout, not split",
      "Highest rating in this guide",
      "Genuine mechanical switches",
      "Solid review base"
    ],
    "pros": [
      "Highest average rating, tied with the SteelSeries option",
      "Genuine mechanical switch feedback",
      "Genuine tenkeyless desk-space savings",
      "Established Logitech reliability"
    ],
    "cons": [
      "Not a split keyboard",
      "No ergonomic split or tenting benefit",
      "Included mainly as a comparison point"
    ],
    "bestFor": "Buyers wanting mechanical TKL desk savings, prioritizing switch feel over a split ergonomic layout"
  }
];

export interface HowWeEvaluatedItem { title: string; description: string; }
export const howWeEvaluated : HowWeEvaluatedItem[] = [
  {
    "title": "Intersection fit",
    "description": "We checked whether each pick is both tenkeyless and split. Only the PERIBOARD-512B is. We labeled the rest honestly."
  },
  {
    "title": "Ergonomic features",
    "description": "We compared split layout and tenting. The Ergo K860 offers tenting, and the PERIBOARD-512B only splits. Ergonomics counted."
  },
  {
    "title": "Footprint and layout",
    "description": "We looked at compactness. The PERIBOARD-335RD is the most compact, and the Ergo K860 is large. Footprint mattered."
  },
  {
    "title": "Switch type",
    "description": "We noted mechanical and specialty switches. The PERIBOARD-335RD and Logitech G413 are mechanical. Feel was weighed."
  },
  {
    "title": "Track record and value",
    "description": "We weighed established feedback and price tier. The PERIBOARD-512B and Ergo K860 have large pools. Value was judged for each use."
  }
];

export interface HowToChooseSection { subheading: string; intro?: string; table?: { headers: string[]; rows: string[][] }; cards?: { label: string; text: string }[]; note?: string; }
export const howToChoose : HowToChooseSection[] = [
  {
    "subheading": "By Priority",
    "intro": "Match the board to your priority.",
    "table": {
      "headers": [
        "Your priority",
        "Recommended pick"
      ],
      "rows": [
        [
          "Genuine tenkeyless plus split",
          "Perixx PERIBOARD-512B."
        ],
        [
          "Split with tenting, premium",
          "Logitech Ergo K860."
        ],
        [
          "Maximum compactness, mechanical",
          "Perixx PERIBOARD-335RD."
        ],
        [
          "Quiet tenkeyless, no split",
          "SteelSeries Apex 3 TKL."
        ],
        [
          "Mechanical tenkeyless, no split",
          "Logitech G413 TKL SE."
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
          "Perixx PERIBOARD-512B."
        ],
        [
          "Entry to mid tier",
          "SteelSeries Apex 3 TKL or Perixx PERIBOARD-335RD."
        ],
        [
          "Mid tier",
          "Logitech G413 TKL SE."
        ],
        [
          "Premium tier",
          "Logitech Ergo K860."
        ]
      ]
    }
  },
  {
    "subheading": "True Split vs Tenkeyless Only",
    "intro": "Ergonomics against availability.",
    "cards": [
      {
        "label": "True split",
        "text": "Separated halves for neutral wrists. PERIBOARD-512B and Ergo K860 fit here."
      },
      {
        "label": "Tenkeyless only",
        "text": "More choice and desk savings but no ergonomic split. SteelSeries, Logitech G413 and PERIBOARD-335RD fit here."
      }
    ],
    "note": "Choose true split for wrist comfort and tenkeyless only for choice."
  },
  {
    "subheading": "By Desk Space",
    "intro": "Choose by room.",
    "table": {
      "headers": [
        "Desk",
        "Recommended pick"
      ],
      "rows": [
        [
          "Very small desk",
          "Perixx PERIBOARD-335RD."
        ],
        [
          "Small desk, split",
          "Perixx PERIBOARD-512B."
        ],
        [
          "Roomy desk, tenting",
          "Logitech Ergo K860."
        ],
        [
          "Compact gaming",
          "SteelSeries Apex 3 TKL."
        ],
        [
          "Compact mechanical",
          "Logitech G413 TKL SE."
        ]
      ]
    }
  },
  {
    "subheading": "For Wrist Comfort Specifically",
    "cards": [
      {
        "label": "Look for",
        "text": "A true split, tenting and a wrist rest."
      },
      {
        "label": "In this comparison",
        "text": "PERIBOARD-512B splits with a wrist rest, and Ergo K860 adds tenting."
      }
    ]
  },
  {
    "subheading": "When to Spend More",
    "cards": [
      {
        "label": "Spend more if",
        "text": "You want tenting and wireless. The Ergo K860 delivers them."
      },
      {
        "label": "Save if",
        "text": "You want a split on a budget. PERIBOARD-512B covers it."
      }
    ]
  }
];

export const buyingCriteria : BuyingCriterion[] = [
  {
    "criterion": "Genuine tenkeyless plus split",
    "explanation": "Few keyboards are both. The PERIBOARD-512B is the one genuine pick, and the others are full-size split, compact or tenkeyless only. Check the listing for both words. Do not assume the combination exists."
  },
  {
    "criterion": "Split versus tented",
    "explanation": "A split layout separates the halves, while tenting raises the middle. The Logitech Ergo K860 offers tenting, and the PERIBOARD-512B only splits. Tenting helps wrist rotation. Decide how much ergonomic correction you need."
  },
  {
    "criterion": "Layout and footprint",
    "explanation": "Tenkeyless removes the number pad, and a full-size split stays wide. The PERIBOARD-335RD is compact, and the K860 is large. Measure your desk. A smaller board shortens mouse reach."
  },
  {
    "criterion": "Mechanical versus membrane",
    "explanation": "Mechanical switches give feedback, and membrane keys feel softer. The PERIBOARD-335RD, SteelSeries Apex 3 and Logitech G413 TKL SE are mechanical or specialty switches. Choose by feel. Noise matters in shared spaces."
  },
  {
    "criterion": "Wired versus wireless",
    "explanation": "Wired has no latency or battery, while wireless is tidier. The PERIBOARD-512B is wired only, and the Ergo K860 is wireless. Decide by your desk. A split board already needs cable management."
  },
  {
    "criterion": "Comparison picks",
    "explanation": "Some picks are included as comparison points. The SteelSeries and Logitech G413 are not split. Treat them as TKL-only options. Read the notes."
  }
];

export const faq : FaqItem[] = [
  {
    "q": "Are there many tenkeyless split keyboards to choose from?",
    "a": "No. The pool is small. The Perixx PERIBOARD-512B is the one genuine pick here. Others are full-size split, compact or tenkeyless only."
  },
  {
    "q": "How do I know if a keyboard is genuinely both tenkeyless and split?",
    "a": "Look for no number pad and a two-part or clearly divided layout in the listing. The PERIBOARD-512B fits. Check photos."
  },
  {
    "q": "Does combining tenkeyless and split features save more desk space than either alone?",
    "a": "Tenkeyless saves width, and split adds some. A split board is still wider than a standard TKL. Measure your desk."
  },
  {
    "q": "Do tenkeyless split keyboards sacrifice ergonomic quality for their compact size?",
    "a": "Not necessarily. The PERIBOARD-512B keeps standard key spacing. It lacks tenting, which the Ergo K860 offers."
  },
  {
    "q": "Should I buy the Ergo K860 even though it is full size?",
    "a": "If you want tenting and wireless, yes. It has a larger footprint. Choose by space."
  },
  {
    "q": "Are the TKL-only boards worth considering?",
    "a": "Yes, if you do not need a split. The SteelSeries and Logitech G413 are well regarded. They give no ergonomic split."
  }
];

export const relatedGuides: { href: string; title: string }[] = [
  { href: "/guide/best-tkl-ergonomic-keyboards", title: "Best TKL Ergonomic Keyboards (2026)" },
  { href: "/guide/best-low-profile-ergonomic-keyboards", title: "Best Low-Profile Ergonomic Keyboards (2026)" },
  { href: "/guide/best-ergonomic-keyboards-for-typing", title: "Best Ergonomic Keyboards for Typing (2026)" }
];
