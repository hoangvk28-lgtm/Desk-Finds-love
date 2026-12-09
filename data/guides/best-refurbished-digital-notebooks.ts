export const guideSlug = "best-refurbished-digital-notebooks";
export const guideTitle = "5 Best Refurbished Digital Notebooks in 2026";
export const metaTitle = "Best Refurbished Digital Notebooks (2026)";
export const metaDescription = "Five refurbished and new E Ink notebooks compared on storage, condition grading, warranty and how Like-New Kindle Scribe models stack up against buying new.";
export const mainKeyword = "refurbished digital notebook";
export const introParagraphs = [
  "The real discount on a refurbished device depends heavily on the specific listing, and it varies even within the same product family. A Like-New Kindle Scribe 64GB can cost less than the new 16GB base model in some configurations, which is the kind of pricing quirk worth checking before assuming more storage costs more. Always compare the refurbished listing against the new one on the day you buy.",
  "The five picks here are two Like-New Kindle Scribe models, a refurbished reMarkable 2 with the Marker Plus pen, a new reMarkable 2 and a new Kindle Scribe included as reference points. We compared storage, condition, warranty and how each stacks up against buying new, using listing details rather than personal use."
];
export const lastUpdated = "2026-08-08";
export const readTime = "8 min";
export const heroImage = "https://m.media-amazon.com/images/I/31vXCSmH+ML._SL500_.jpg";

export interface GuideProduct {
  id: string; rank: number; badge: string; name: string; price: string; rating: string; reviews: string;
  imageUrl: string; amazonUrl: string; description: string; specs: string[]; pros: string[]; cons: string[]; bestFor: string;
}
export interface BuyingCriterion { criterion: string; explanation: string; }
export interface FaqItem { q: string; a: string; }

export const products : GuideProduct[] = [
  {
    "id": "b0d4jkm1s7-refurbdn",
    "rank": 1,
    "badge": "Best Value",
    "name": "Like-New Amazon Kindle Scribe (64GB)",
    "price": "$323.99",
    "rating": "4.3",
    "reviews": "425",
    "imageUrl": "https://m.media-amazon.com/images/I/31vXCSmH+ML._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0D4JKM1S7?tag=deskfinds0d-20",
    "description": "The Like-New Kindle Scribe in 64GB offers four times the storage of the new 16GB base model, and in some listings it costs less. That makes it the clearest value pick in the refurbished comparison. It carries Like-New certified condition.\n\nThe extra storage means room for many books, notebooks and PDFs. Like-New condition means light cosmetic wear is possible, so check the listing's grading terms. Warranty terms on refurbished units are usually shorter than a new unit's.\n\nAgainst the 32GB Like-New model it adds storage for a small step up. Compared with the new Kindle Scribe it costs less for more storage. Choose it for the most storage for the least money in Like-New condition.",
    "specs": [
      "64GB storage",
      "Like-New certified condition"
    ],
    "pros": [
      "More storage than the new base model for less money",
      "64GB suits a large library and many notebooks",
      "Like-New certified condition",
      "Established listing for a refurbished unit"
    ],
    "cons": [
      "Light cosmetic wear is possible, so check the grading terms",
      "Refurbished warranty may be shorter than new"
    ],
    "bestFor": "Buyers who want the most storage for the least money and are comfortable with Like-New condition."
  },
  {
    "id": "b0d4jhqgw2-refurbdn",
    "rank": 2,
    "badge": "Best Lower-Storage Option",
    "name": "Like-New Amazon Kindle Scribe (32GB)",
    "price": "$302.39",
    "rating": "4.3",
    "reviews": "425",
    "imageUrl": "https://m.media-amazon.com/images/I/316t+ALq6FL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0D4JHQGW2?tag=deskfinds0d-20",
    "description": "The Like-New Kindle Scribe in 32GB is the cheapest Kindle Scribe in this comparison. The price gap to the 64GB Like-New model is small enough that most buyers should size up. It carries Like-New certified condition.\n\nIt makes sense only if storage genuinely does not matter to you. A small saving buys half the storage. Check the listing for the seller and the grading terms.\n\nAgainst the 64GB model it saves only a little. Compared with the new Kindle Scribe it has double the storage for less. Choose it only if you are certain 32GB is enough.",
    "specs": [
      "32GB storage",
      "Like-New certified condition"
    ],
    "pros": [
      "Lowest price of any Kindle Scribe option here",
      "32GB still doubles the new base model's 16GB",
      "Like-New certified condition",
      "Same Scribe hardware as the 64GB model"
    ],
    "cons": [
      "Only a small saving over the 64GB model, which is better value",
      "Light cosmetic wear is possible"
    ],
    "bestFor": "Buyers on the tightest possible budget who are certain 32GB is enough storage."
  },
  {
    "id": "b0d7bthtps-refurbdn",
    "rank": 3,
    "badge": "Best Refurbished reMarkable",
    "name": "reMarkable 2 Tablet with 10.3\" Digital Paper Display, Marker Plus Pen",
    "price": "$418.90",
    "rating": "3.7",
    "reviews": "26",
    "imageUrl": "https://m.media-amazon.com/images/I/31-hgq49eJL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0D7BTHTPS?tag=deskfinds0d-20",
    "description": "This refurbished reMarkable 2 offers a path into the reMarkable ecosystem at a discount versus the new listing. It has a 10.3 inch digital paper display and includes the Marker Plus pen. It is a different product from the Kindle Scribe, focused on writing.\n\nThe listing has a lower rating and a smaller feedback pool than the new reMarkable 2, so read current reviews carefully before choosing this over buying new. Verify the seller and the condition grading. The savings over new are smaller than for the Kindle.\n\nAgainst the new reMarkable 2 it costs less but carries more risk. Compared with the Like-New Kindle Scribe it is writing-focused and has no reading ecosystem. Choose it if you specifically want the reMarkable ecosystem and accept the lower-rated listing.",
    "specs": [
      "10.3 inch digital paper display",
      "Marker Plus pen included"
    ],
    "pros": [
      "Discount versus the new reMarkable 2",
      "Includes the Marker Plus pen",
      "10.3 inch digital paper display",
      "Access to the reMarkable ecosystem"
    ],
    "cons": [
      "Lower rating and smaller feedback pool than the new listing",
      "Verify the seller and condition grading before buying",
      "Smaller savings than the Kindle options"
    ],
    "bestFor": "Buyers who specifically want the reMarkable ecosystem and are comfortable with the lower rating relative to buying new."
  },
  {
    "id": "b08hdl3xjr-refurbdn",
    "rank": 4,
    "badge": "New, Included for Price Comparison",
    "name": "reMarkable 2 with Marker Plus (New)",
    "price": "$449.00",
    "rating": "4.4",
    "reviews": "1,354",
    "imageUrl": "https://m.media-amazon.com/images/I/31x5OLmX1ZL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B08HDL3XJR?tag=deskfinds0d-20",
    "description": "The new reMarkable 2 with the Marker Plus is included for price comparison. It costs more than the refurbished option, though the gap is smaller than you might expect. It comes with a full manufacturer warranty as a new unit.\n\nThe new listing has a much larger, higher-rated feedback pool than the refurbished one. That makes it the safer choice for most buyers who want a reMarkable. The Marker Plus stylus is included.\n\nAgainst the refurbished reMarkable 2 it costs a bit more for new condition and warranty. Compared with the Kindle Scribe it is writing-focused. Choose it if the small price gap to the refurbished option is worth the better rating and warranty.",
    "specs": [
      "Marker Plus stylus included",
      "New condition"
    ],
    "pros": [
      "Much larger, higher-rated feedback pool than the refurbished listing",
      "Full manufacturer warranty as a new unit",
      "Marker Plus stylus included",
      "New condition"
    ],
    "cons": [
      "Costs more than the refurbished option",
      "No reading ecosystem like the Kindle"
    ],
    "bestFor": "Buyers who see the small price gap to the refurbished option and decide the much better rating and warranty are worth it."
  },
  {
    "id": "b0cz9vfqp-refurbdn",
    "rank": 5,
    "badge": "New Kindle Scribe, Price Reference",
    "name": "Amazon Kindle Scribe (16GB, New)",
    "price": "$399.99",
    "rating": "n/a",
    "reviews": "0",
    "imageUrl": "https://m.media-amazon.com/images/I/316t+ALq6FL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0CZ9VFQ2P?tag=deskfinds0d-20",
    "description": "The new Kindle Scribe in 16GB is included as the direct new-condition comparison point. The Like-New 64GB Kindle Scribe costs a bit less than this new base model while offering four times the storage. That is the clearest reason to consider refurbished in this entire comparison.\n\nIt carries a full manufacturer warranty. The 16GB of storage is smaller than the refurbished options. It suits buyers who specifically want a new unit.\n\nAgainst the Like-New 64GB model it costs more for a quarter of the storage. Compared with the new reMarkable 2 it is a reading-and-writing device with a store. Choose it if you want a full new-unit warranty and accept less storage.",
    "specs": [
      "16GB storage",
      "New condition, full warranty"
    ],
    "pros": [
      "Full manufacturer warranty as a new unit",
      "New condition with no cosmetic wear",
      "Same Scribe experience as the refurbished models",
      "Clear price reference for comparison"
    ],
    "cons": [
      "Costs more than the Like-New 64GB option for a quarter of the storage",
      "Only 16GB of storage"
    ],
    "bestFor": "Buyers who specifically want a full new-unit warranty and are willing to pay more for less storage to get it."
  }
];

export interface HowWeEvaluatedItem { title: string; description: string; }
export const howWeEvaluated : HowWeEvaluatedItem[] = [
  {
    "title": "Real discount versus new",
    "description": "We compared each refurbished listing against its new counterpart. The Like-New Kindle Scribe 64GB gave the clearest advantage. The reMarkable refurbished savings were smaller."
  },
  {
    "title": "Storage value",
    "description": "We looked at storage per tier. The 64GB Scribe offered the most, and the 16GB new unit the least. More storage earned credit."
  },
  {
    "title": "Condition and warranty",
    "description": "We noted Like-New grading and warranty differences. New units carry full warranties. Refurbished risk was flagged."
  },
  {
    "title": "Listing quality",
    "description": "We checked how established each listing is. The new reMarkable 2 has a stronger listing than the refurbished one. We flagged the gap."
  },
  {
    "title": "Ecosystem and use",
    "description": "We matched each device to reading, writing and notes. Scribe suits reading plus writing, and reMarkable 2 suits writing. Fit counted."
  }
];

export interface HowToChooseSection { subheading: string; intro?: string; table?: { headers: string[]; rows: string[][] }; cards?: { label: string; text: string }[]; note?: string; }
export const howToChoose : HowToChooseSection[] = [
  {
    "subheading": "By Priority",
    "intro": "Match the choice to what matters most.",
    "table": {
      "headers": [
        "Your priority",
        "Recommended pick"
      ],
      "rows": [
        [
          "Most storage for the least money",
          "Like-New Amazon Kindle Scribe (64GB)."
        ],
        [
          "Tightest budget, enough with 32GB",
          "Like-New Amazon Kindle Scribe (32GB)."
        ],
        [
          "reMarkable ecosystem, refurbished",
          "reMarkable 2 Tablet with Marker Plus Pen (Refurbished)."
        ],
        [
          "reMarkable with full warranty",
          "reMarkable 2 with Marker Plus (New)."
        ],
        [
          "New Kindle with warranty",
          "Amazon Kindle Scribe (16GB, New)."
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
          "Like-New Kindle Scribe (32GB)."
        ],
        [
          "Entry to mid tier",
          "Like-New Kindle Scribe (64GB)."
        ],
        [
          "Mid tier",
          "Amazon Kindle Scribe (16GB, New)."
        ],
        [
          "Mid to premium tier",
          "reMarkable 2 Refurbished."
        ],
        [
          "Premium tier",
          "reMarkable 2 with Marker Plus (New)."
        ]
      ]
    }
  },
  {
    "subheading": "Refurbished vs New",
    "intro": "Savings against certainty.",
    "cards": [
      {
        "label": "Refurbished",
        "text": "Lower cost and sometimes more storage, with possible wear and a shorter warranty. Like-New Kindle Scribe models and the refurbished reMarkable 2 fit here."
      },
      {
        "label": "New",
        "text": "Full warranty and no wear at a higher tier. The new reMarkable 2 and new Kindle Scribe fit here."
      }
    ],
    "note": "Choose refurbished for value and new for peace of mind."
  },
  {
    "subheading": "By Use",
    "intro": "Choose by what you do.",
    "table": {
      "headers": [
        "Use",
        "Recommended pick"
      ],
      "rows": [
        [
          "Reading and notes, big library",
          "Like-New Kindle Scribe 64GB."
        ],
        [
          "Light notes, small library",
          "Like-New Kindle Scribe 32GB."
        ],
        [
          "Writing-focused, discount",
          "Refurbished reMarkable 2."
        ],
        [
          "Writing with warranty",
          "New reMarkable 2."
        ],
        [
          "Brand-new Kindle",
          "New Kindle Scribe 16GB."
        ]
      ]
    }
  },
  {
    "subheading": "For Value Shoppers Specifically",
    "cards": [
      {
        "label": "Look for",
        "text": "A listing with clear grading, a reputable seller and a price below new."
      },
      {
        "label": "In this comparison",
        "text": "The Like-New Kindle Scribe 64GB beats the new 16GB on storage and cost."
      }
    ]
  },
  {
    "subheading": "When to Spend More",
    "cards": [
      {
        "label": "Spend more if",
        "text": "You want a full warranty. New units carry one."
      },
      {
        "label": "Save if",
        "text": "You accept Like-New condition. The Like-New Kindle Scribe models cover it."
      }
    ]
  }
];

export const buyingCriteria : BuyingCriterion[] = [
  {
    "criterion": "Compare the refurbished price against new on the day you buy",
    "explanation": "Refurbished discounts change and sometimes vanish. A Like-New Kindle Scribe 64GB can cost less than the new 16GB, but only in certain listings. Compare the exact listings side by side. Do not assume refurbished is cheaper."
  },
  {
    "criterion": "Storage versus price",
    "explanation": "More storage can cost the same or less in refurbished form. The Like-New Kindle Scribe in 64GB offers four times the new base model's storage. Decide how much space you need. Running out means re-buying."
  },
  {
    "criterion": "Condition grading terms",
    "explanation": "Like-New means light cosmetic wear is possible. Read the listing's grading terms and photos. Ask the seller if unsure. A cosmetic flaw you accept is fine."
  },
  {
    "criterion": "Warranty and returns",
    "explanation": "New units come with a full manufacturer warranty, while refurbished units usually have shorter terms. The new reMarkable 2 and Kindle Scribe include full warranties. Check return windows. A short window leaves little time to test."
  },
  {
    "criterion": "Seller and listing quality",
    "explanation": "Not all refurbished listings are equal. The refurbished reMarkable 2 has a lower-rated listing than the new one. Verify the seller and read current reviews. A trusted seller matters."
  },
  {
    "criterion": "Ecosystem fit",
    "explanation": "Kindle Scribe fits reading and light writing with a store, and reMarkable 2 fits writing. Decide what you will do. Match the device to your main task. The cheapest device is not worth it if it does not fit your use."
  }
];

export const faq : FaqItem[] = [
  {
    "q": "Is the refurbished Kindle Scribe actually a good deal?",
    "a": "Often yes. The Like-New 64GB model can cost less than the new 16GB while offering four times the storage. Check the current listings, since prices change."
  },
  {
    "q": "Is the refurbished reMarkable 2 worth it over buying new?",
    "a": "The savings are smaller, and the refurbished listing has a lower rating and smaller feedback pool. A new unit adds a full warranty. Many buyers will prefer new."
  },
  {
    "q": "What does Like-New condition mean?",
    "a": "It means the device is in near-new condition, though light cosmetic wear is possible. Read the grading terms in the listing. Ask the seller if unsure."
  },
  {
    "q": "Should I get 32GB or 64GB refurbished?",
    "a": "The price gap between the two Kindle Scribe options is small, so most buyers should choose 64GB. Choose 32GB only if you are sure it is enough. Storage cannot be upgraded later."
  },
  {
    "q": "How do I verify a refurbished listing?",
    "a": "Check the seller, the grading terms and the return window. Read recent reviews and compare against the new listing. Test the device quickly after it arrives."
  },
  {
    "q": "Do refurbished devices come with a warranty?",
    "a": "Often a shorter one than new. New units come with the full manufacturer warranty. Check the terms before buying."
  }
];

export const relatedGuides: { href: string; title: string }[] = [
  { href: "/guide/best-digital-notebooks-under-200", title: "Best Digital Notebooks Under $200 (2026)" },
  { href: "/guide/best-digital-notebooks-that-feel-like-paper", title: "Best Digital Notebooks That Feel Like Paper (2026)" },
  { href: "/guide/best-digital-notebooks", title: "Best Digital Notebooks (2026)" }
];
