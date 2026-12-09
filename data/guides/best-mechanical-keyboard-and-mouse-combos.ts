export const guideSlug = "best-mechanical-keyboard-and-mouse-combos";
export const guideTitle = "8 Best Mechanical Keyboard and Mouse Combos in 2026";
export const metaTitle = "Best Mechanical Keyboard and Mouse Combos in 2026 (Honest Picks)";
export const metaDescription = "Eight keyboard and mouse picks sorted honestly: one true mechanical combo, two mechanical boards with no mouse and five membrane combos for quiet or budget use.";
export const mainKeyword = "mechanical keyboard and mouse";
export const introParagraphs = [
  "Search for a mechanical keyboard and mouse combo and most results are not what the name promises. True pairs, where the keyboard uses real mechanical switches and ships with a matched mouse, are genuinely rare. The far more common product is a membrane or scissor-switch keyboard bundled with a mouse and labeled loosely.",
  "We sort the eight picks honestly. The Logitech POP Keys is the only true mechanical combo, two Redragon boards are mechanical but ship without a mouse, and five Logitech sets, the MX Keys S, MK540, MK295, MK250 and MK270, are not mechanical. We compared switches, connection and noise from the listings, not from personal use."
];
export const lastUpdated = "2026-07-23";
export const readTime = "10 min";
export const heroImage = "https://m.media-amazon.com/images/I/41Le3Kt7hgL._SL500_.jpg";

export interface GuideProduct {
  id: string;
  rank: number;
  badge: string;
  name: string;
  price: string;
  rating: string;
  reviews: string;
  imageUrl: string;
  amazonUrl: string;
  description: string;
  specs: string[];
  pros: string[];
  cons: string[];
  bestFor: string;
}

export interface BuyingCriterion {
  criterion: string;
  explanation: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export const products : GuideProduct[] = [
  {
    "id": "logitech-pop-keys-pop-mouse-cosmos",
    "rank": 1,
    "badge": "Only True Mechanical Keyboard in This List",
    "name": "Logitech POP Keys + POP Mouse Wireless Keyboard and Bluetooth Mouse Combo (Cosmos)",
    "price": "$102.49",
    "rating": "New listing",
    "reviews": "Not yet rated",
    "imageUrl": "https://m.media-amazon.com/images/I/41Le3Kt7hgL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0BNTN886Y?tag=deskfinds0d-20",
    "description": "POP Keys is the one keyboard in this list that genuinely uses mechanical switches, described by Logitech as typewriter-style mechanical keys. It pairs with the compact POP Mouse over Bluetooth. That makes it the closest thing to a true mechanical keyboard and mouse combo sold as a matched set.\n\nThe mouse is a standard optical Bluetooth mouse, not a mechanical-switch mouse. The compact layout skips a number pad. A fun emoji shortcut row suits casual use.\n\nAgainst the Redragon boards it includes a mouse but is more compact and wireless. Compared with the MX Keys S it has real mechanical switches. Choose it for a keyboard with genuine mechanical switches paired with a mouse.",
    "specs": [
      "Wireless keyboard, Bluetooth connection",
      "Typewriter-style mechanical keyboard switches",
      "Compact Bluetooth optical mouse included",
      "Emoji shortcut keys"
    ],
    "pros": [
      "The only genuinely mechanical keyboard in this combo list",
      "Compact, portable mouse included",
      "Distinctive typewriter-style key feel",
      "Fun emoji shortcut row for casual use"
    ],
    "cons": [
      "The mouse is a standard optical mouse, not mechanical",
      "Compact layout skips a number pad",
      "More suited to casual or creative use than serious productivity"
    ],
    "bestFor": "Buyers who specifically want a keyboard with genuine mechanical switches paired with a mouse"
  },
  {
    "id": "redragon-k668-rgb-hot-swap",
    "rank": 2,
    "badge": "Best True Mechanical Keyboard (No Bundled Mouse)",
    "name": "Redragon K668 RGB Gaming Keyboard, 108 Keys, Hot-Swappable, Red Switch",
    "price": "$36.99",
    "rating": "New listing",
    "reviews": "Not yet rated",
    "imageUrl": "https://m.media-amazon.com/images/I/31qNb+bxSwL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0CDWP1D58?tag=deskfinds0d-20",
    "description": "Worth being direct: the Redragon K668 is a genuinely mechanical keyboard with hot-swappable red switches and sound-absorbing foam. The current listing does not include a bundled mouse despite this guide's combo theme. It is a 108-key full layout with 4 extra hotkeys and two sets of mixed-color keycaps.\n\nIt is included because it is a strong mechanical board at a low tier. Pairing it with a separate mouse is often the more honest path to a real mechanical setup. It is wired only, and the RGB and extra hotkeys add clutter some office users will not want.\n\nAgainst POP Keys it has hot-swap switches and a full layout but no mouse. Compared with the cheaper Redragon it adds foam and keycap sets. Choose it for a true mechanical keyboard if you will pick your own mouse.",
    "specs": [
      "108-key full layout with 4 extra hotkeys",
      "Hot-swappable red mechanical switches",
      "Sound-absorbing foam inside the case",
      "2 sets of mixed-color keycaps included"
    ],
    "pros": [
      "Genuinely mechanical with hot-swappable switches",
      "Sound-absorbing foam included from the factory",
      "Very affordable for a hot-swap mechanical board",
      "Two keycap sets included for customization"
    ],
    "cons": [
      "No mouse included in the current listing",
      "Wired only, no wireless option",
      "RGB and extra hotkeys add clutter for office users"
    ],
    "bestFor": "Buyers who want a true mechanical keyboard and are willing to pick their own mouse separately"
  },
  {
    "id": "redragon-mechanical-11-modes-red",
    "rank": 3,
    "badge": "Best Budget True Mechanical Keyboard (No Bundled Mouse)",
    "name": "Redragon Mechanical Gaming Keyboard, 11 Programmable Backlit Modes, Hot-Swappable, Red Switch",
    "price": "$25.49",
    "rating": "New listing",
    "reviews": "Not yet rated",
    "imageUrl": "https://m.media-amazon.com/images/I/41khzfsV4mL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0CF3VGQFL?tag=deskfinds0d-20",
    "description": "Like the K668, this Redragon board is a real hot-swappable mechanical keyboard with red switches and double-shot PBT keycaps. Its current listing does not include a mouse either. It has anti-ghosting and 11 programmable backlit modes.\n\nAt a budget-friendly tier it is the cheapest genuinely mechanical option in this guide. It is worth pairing with a separate budget mouse if a true mechanical feel matters more than a matched set. It is wired, and the RGB modes lean toward gaming.\n\nAgainst the K668 it is cheaper but lacks the foam and extra keycaps. Compared with POP Keys it is wired and full size. Choose it if you want a genuinely mechanical keyboard and will source your own mouse.",
    "specs": [
      "Full-size hot-swappable mechanical keyboard",
      "Red linear mechanical switches",
      "Double-shot PBT keycaps",
      "Anti-ghosting, 11 backlit lighting modes"
    ],
    "pros": [
      "Cheapest genuinely mechanical pick in this list",
      "Hot-swappable switches for future customization",
      "Durable double-shot PBT keycaps",
      "Anti-ghosting for accurate multi-key input"
    ],
    "cons": [
      "No mouse included in the current listing",
      "Wired only",
      "RGB modes are more gaming-oriented than office-focused"
    ],
    "bestFor": "Budget buyers who want a genuinely mechanical keyboard and will source their own mouse"
  },
  {
    "id": "logitech-mx-keys-s-combo-graphite",
    "rank": 4,
    "badge": "Best Premium Combo (Not Mechanical)",
    "name": "Logitech MX Keys S Combo Performance Wireless Keyboard and Mouse (Graphite)",
    "price": "$199.99",
    "rating": "New listing",
    "reviews": "Not yet rated",
    "imageUrl": "https://m.media-amazon.com/images/I/31DsgOOj+1L._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0BKVY4WKT?tag=deskfinds0d-20",
    "description": "The MX Keys S combo is a premium combo built on Logitech's low-profile scissor-switch keyboard, not a mechanical one. It pairs with a performance mouse from the MX Master line. It is wireless, supports multi-device Bluetooth or a Logi Bolt receiver and has backlit keys.\n\nIt is the most expensive pick in this guide, and the price buys excellent ergonomics and precision rather than a mechanical typing feel. For buyers who came expecting mechanical switches, it is worth skipping unless build quality matters most. It is overkill for basic typing.\n\nAgainst POP Keys it has better ergonomics but no mechanical switches. Compared with the MK540 it is far more refined and costs far more. Choose it for a premium wireless combo if you accept scissor switches.",
    "specs": [
      "Full-size low-profile scissor-switch keyboard",
      "Precision performance mouse included",
      "Wireless, multi-device Bluetooth or Logi Bolt receiver",
      "Backlit keyboard keys"
    ],
    "pros": [
      "Excellent build quality and mouse precision",
      "Backlit keyboard for low-light offices",
      "Multi-device wireless switching",
      "Strong ergonomics for all-day desk use"
    ],
    "cons": [
      "Not a mechanical keyboard despite the search intent",
      "Highest price in this list by a wide margin",
      "Overkill for basic typing and clicking"
    ],
    "bestFor": "Buyers who want a premium wireless combo and are fine trading mechanical switches for build quality"
  },
  {
    "id": "logitech-mk540-full-size-advanced",
    "rank": 5,
    "badge": "Best Full-Size Combo (Not Mechanical)",
    "name": "Logitech MK540 Full Size Advanced Wireless Keyboard and Mouse Combo",
    "price": "$59.99",
    "rating": "New listing",
    "reviews": "Not yet rated",
    "imageUrl": "https://m.media-amazon.com/images/I/31proj8-YIL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0CBPNWCVS?tag=deskfinds0d-20",
    "description": "The MK540 is a standard membrane keyboard matched with a full-size mouse in a single wireless receiver setup. It is not mechanical. It is a reliable, no-frills full-size combo for a home office.\n\nIts main strength is simplicity: one receiver for both devices, a spill-resistant keyboard design and a comfortable full-size layout with a number pad. It sits at a mid-range tier. It has no backlighting and a basic mouse.\n\nAgainst the MK270 it adds more refinement at a higher tier. Compared with the MK295 it is not silent. Choose it for a dependable full-size wireless combo without mechanical switches.",
    "specs": [
      "Full-size membrane keyboard with number pad",
      "Full-size wireless mouse included",
      "Single USB receiver for both devices",
      "Spill-resistant keyboard design"
    ],
    "pros": [
      "Simple single-receiver wireless setup",
      "Spill-resistant keyboard construction",
      "Comfortable full-size layout with number pad",
      "Reliable, well-established Logitech combo"
    ],
    "cons": [
      "Not a mechanical keyboard",
      "No backlighting",
      "Basic mouse with no advanced DPI or button customization"
    ],
    "bestFor": "Buyers who want a dependable full-size wireless combo without paying for mechanical switches"
  },
  {
    "id": "logitech-mk295-silent-graphite",
    "rank": 6,
    "badge": "Quietest Combo (Not Mechanical)",
    "name": "Logitech MK295 Full Size Silent Wireless Keyboard Mouse Combo (Graphite)",
    "price": "$32.95",
    "rating": "New listing",
    "reviews": "Not yet rated",
    "imageUrl": "https://m.media-amazon.com/images/I/41ofUJaw9XL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B089KV4YYX?tag=deskfinds0d-20",
    "description": "Logitech built the MK295 around SilentTouch technology, reducing keyboard and mouse click noise by a meaningful margin compared with a standard membrane combo. It is not a mechanical keyboard. For a shared office or a video-call-heavy day, its quietness is arguably a bigger practical win.\n\nIt has a full-size layout with a number pad and a single wireless receiver. The price is low. It has no backlighting and a mouse with fixed DPI.\n\nAgainst the MK270 it is quieter at a similar tier. Compared with POP Keys it is silent rather than clicky. Choose it for shared or open-plan offices where quiet clicks matter more than mechanical feel.",
    "specs": [
      "Full-size layout with number pad",
      "SilentTouch quiet keyboard and mouse technology",
      "Single USB receiver for both devices",
      "Membrane keyboard switches, not mechanical"
    ],
    "pros": [
      "Genuinely quiet keyboard and mouse clicks",
      "Very affordable",
      "Full-size layout with number pad",
      "Simple single-receiver setup"
    ],
    "cons": [
      "Not a mechanical keyboard",
      "No backlighting",
      "Basic mouse with fixed DPI"
    ],
    "bestFor": "Buyers in a shared or open-plan office who prioritize quiet clicks over mechanical feel"
  },
  {
    "id": "logitech-mk250-bluetooth-graphite",
    "rank": 7,
    "badge": "Best Budget Combo (Not Mechanical)",
    "name": "Logitech MK250 Bluetooth Wireless Keyboard and Mouse Combo (Graphite)",
    "price": "$22.79",
    "rating": "New listing",
    "reviews": "Not yet rated",
    "imageUrl": "https://m.media-amazon.com/images/I/31WcNEJA2vL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0F36RKWDH?tag=deskfinds0d-20",
    "description": "The MK250 connects over Bluetooth rather than a USB receiver, which frees up a USB-A port. That is a genuine advantage on a laptop with limited ports. It is a basic membrane keyboard and compact mouse pairing, not mechanical.\n\nIt is aimed squarely at budget desk setups and is one of the cheapest combos in this list. It suits a secondary computer or a spare desk. Bluetooth adds slightly more input latency than a 2.4GHz receiver.\n\nAgainst the MK270 it uses Bluetooth instead of a receiver. Compared with the MK540 it is compact and basic. Choose it if you want a Bluetooth combo and have no spare USB port.",
    "specs": [
      "Compact membrane keyboard, not mechanical",
      "Bluetooth connection, no USB receiver needed",
      "Compact mouse included",
      "Multi-device Bluetooth pairing"
    ],
    "pros": [
      "Bluetooth connection frees up a USB port",
      "Very low price",
      "Multi-device pairing support",
      "Compact footprint for a small desk"
    ],
    "cons": [
      "Not a mechanical keyboard",
      "Bluetooth adds slightly more latency than 2.4GHz",
      "Basic mouse with no advanced features"
    ],
    "bestFor": "Budget buyers who want a Bluetooth combo and don't have a spare USB port to give up"
  },
  {
    "id": "logitech-mk270-full-size-black",
    "rank": 8,
    "badge": "Best Value Wireless Combo (Not Mechanical)",
    "name": "Logitech MK270 Full Size Wireless Keyboard and Mouse Combo (Black)",
    "price": "$22.90",
    "rating": "New listing",
    "reviews": "Not yet rated",
    "imageUrl": "https://m.media-amazon.com/images/I/41N1LPbRaCL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B079JLY5M5?tag=deskfinds0d-20",
    "description": "The MK270 is the most basic, most affordable combo in this entire list. It is a standard full-size membrane keyboard and mouse pair connected through a single 2.4GHz USB receiver. It makes no claim to mechanical switches, which makes its listing more honest than several pricier combos.\n\nIt is a fine choice for a spare desk, a guest workstation or any setup where the priority is a reliable wireless pair. It has a full-size layout with a number pad and a spill-resistant keyboard. It has no backlighting or advanced features.\n\nAgainst the MK295 it is not silent. Compared with the MK250 it uses a USB receiver. Choose it for the cheapest reliable wireless combo for a secondary or guest desk.",
    "specs": [
      "Full-size membrane keyboard with number pad",
      "Full-size mouse included",
      "Single 2.4GHz USB receiver",
      "Spill-resistant design"
    ],
    "pros": [
      "Lowest price in this list",
      "Reliable single-receiver 2.4GHz connection",
      "Full-size layout with number pad",
      "Spill-resistant keyboard construction"
    ],
    "cons": [
      "Not a mechanical keyboard",
      "No backlighting or advanced features",
      "Basic mouse with fixed DPI"
    ],
    "bestFor": "Buyers who want the cheapest reliable wireless combo for a secondary or guest desk"
  }
];

export interface HowWeEvaluatedItem {
  title: string;
  description: string;
}

export const howWeEvaluated : HowWeEvaluatedItem[] = [
  {
    "title": "Switch honesty",
    "description": "We separated true mechanical from membrane and scissor boards. Three picks are mechanical, and five are not. We said so plainly."
  },
  {
    "title": "Combo completeness",
    "description": "We checked whether a mouse is included. The Redragon boards have none. Matched sets scored higher for combo buyers."
  },
  {
    "title": "Connection and latency",
    "description": "We compared Bluetooth and 2.4GHz receivers. The MK250 and POP Keys use Bluetooth. Latency and port use were noted."
  },
  {
    "title": "Noise and office fit",
    "description": "We looked at click noise. The MK295 stands out for quiet. Mechanical boards were flagged for noise."
  },
  {
    "title": "Value and build",
    "description": "We weighed price tier against build. The MX Keys S is the premium, and the MK270 is the cheapest. Value was judged per use."
  }
];

export const buyingCriteria : BuyingCriterion[] = [
  {
    "criterion": "True mechanical versus the combo label",
    "explanation": "A combo called mechanical may not be. Only the Logitech POP Keys, Redragon K668 and the other Redragon are mechanical, and the Logitech MK sets and MX Keys S are not. Check the switch type in the listing. Do not trust the word combo."
  },
  {
    "criterion": "Switch type and typing feel",
    "explanation": "Mechanical switches give distinct feedback, scissor switches are low and short, and membrane keys are soft. POP Keys uses typewriter-style mechanical keys, and the MX Keys S uses scissor switches. Choose by feel. Try them if you can."
  },
  {
    "criterion": "Bundled mouse or not",
    "explanation": "Some mechanical boards ship without a mouse. The two Redragon boards include none. If you want a combo, pick POP Keys or a Logitech set. Otherwise pair a board with your own mouse."
  },
  {
    "criterion": "Wireless connection type",
    "explanation": "Bluetooth frees a USB port but adds a little latency, while a 2.4GHz receiver is steadier. The MK250 and POP Keys use Bluetooth, and the MK270 and MK540 use a receiver. Choose by your ports and tolerance. Gamers may prefer a receiver."
  },
  {
    "criterion": "Noise level",
    "explanation": "Mechanical switches can be loud. The MK295 is built around SilentTouch quiet clicks. For shared offices, quiet matters. A hot-swap board lets you change switches later."
  },
  {
    "criterion": "Layout and desk space",
    "explanation": "Full-size layouts include a number pad, and compact ones do not. POP Keys skips a pad, and the MK540, MK295 and MK270 include one. Choose by whether you enter numbers. Compact saves desk space."
  }
];

export interface HowToChooseSection {
  subheading: string;
  intro?: string;
  table?: { headers: string[]; rows: string[][] };
  cards?: { label: string; text: string }[];
  note?: string;
}

export const howToChoose : HowToChooseSection[] = [
  {
    "subheading": "By What You Want",
    "intro": "Match the pick to your real need.",
    "table": {
      "headers": [
        "Your need",
        "Recommended pick"
      ],
      "rows": [
        [
          "True mechanical keyboard with a mouse",
          "Logitech POP Keys + POP Mouse Combo."
        ],
        [
          "True mechanical, full size, no mouse",
          "Redragon K668 RGB Gaming Keyboard."
        ],
        [
          "Cheapest true mechanical, no mouse",
          "Redragon Mechanical Gaming Keyboard, 11 Backlit Modes."
        ],
        [
          "Premium wireless combo, not mechanical",
          "Logitech MX Keys S Combo."
        ],
        [
          "Full-size wireless combo",
          "Logitech MK540 Advanced Combo."
        ],
        [
          "Quiet shared office",
          "Logitech MK295 Silent Combo."
        ],
        [
          "Bluetooth, free USB port",
          "Logitech MK250 Bluetooth Combo."
        ],
        [
          "Cheapest reliable combo",
          "Logitech MK270 Wireless Combo."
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
          "Logitech MK270 or MK250."
        ],
        [
          "Entry to mid tier",
          "Logitech MK295 or the budget Redragon."
        ],
        [
          "Mid tier",
          "Logitech MK540 or Redragon K668."
        ],
        [
          "Mid to premium tier",
          "Logitech POP Keys Combo."
        ],
        [
          "Premium tier",
          "Logitech MX Keys S Combo."
        ]
      ]
    }
  },
  {
    "subheading": "Mechanical Board vs Membrane Combo",
    "intro": "Feel against convenience.",
    "cards": [
      {
        "label": "Mechanical",
        "text": "Distinct feedback and customizable. POP Keys and the Redragon boards fit here, but two lack a mouse."
      },
      {
        "label": "Membrane or scissor combo",
        "text": "Quiet and matched with a mouse. Logitech MK sets and MX Keys S fit here."
      }
    ],
    "note": "Choose mechanical for feel and a membrane combo for simplicity."
  },
  {
    "subheading": "By Office Setting",
    "intro": "Choose by where you type.",
    "table": {
      "headers": [
        "Setting",
        "Recommended pick"
      ],
      "rows": [
        [
          "Open-plan office",
          "Logitech MK295."
        ],
        [
          "Home office, full size",
          "Logitech MK540 or MK270."
        ],
        [
          "Laptop with few ports",
          "Logitech MK250 or POP Keys."
        ],
        [
          "Gaming and customizing",
          "Redragon K668."
        ],
        [
          "Premium workstation",
          "Logitech MX Keys S."
        ]
      ]
    }
  },
  {
    "subheading": "For Mechanical Beginners Specifically",
    "cards": [
      {
        "label": "Look for",
        "text": "A mechanical board with hot-swap switches and a mouse you like."
      },
      {
        "label": "In this comparison",
        "text": "Redragon K668 offers hot-swap and foam, and POP Keys is the matched mechanical set."
      }
    ]
  },
  {
    "subheading": "When to Spend More",
    "cards": [
      {
        "label": "Spend more if",
        "text": "You want build quality and precision. The MX Keys S delivers it."
      },
      {
        "label": "Save if",
        "text": "You need a basic pair. The MK270 and MK250 cover it."
      }
    ]
  }
];

export const faq : FaqItem[] = [
  {
    "q": "Why do two of the picks in this list not include a mouse if this is a combo guide?",
    "a": "Because true mechanical combos are rare. The two Redragon boards are genuinely mechanical but ship without a mouse. We include them so you can pair a board with your own mouse."
  },
  {
    "q": "Which combo is quietest for a shared office?",
    "a": "The Logitech MK295, which uses SilentTouch technology for quiet clicks. It is membrane, not mechanical. The MK540 and MK270 are not silent."
  },
  {
    "q": "If I want a real mechanical keyboard and a genuinely good mouse, what should I buy?",
    "a": "A mechanical board such as the Redragon K668 plus a separate mouse of your choice. POP Keys is the only matched mechanical set, with a basic mouse. Pairing your own gives more control."
  },
  {
    "q": "What does hot-swappable mean?",
    "a": "You can change switches without soldering. The Redragon boards are hot-swappable. It lets you try different feels."
  },
  {
    "q": "Is Bluetooth good enough for a keyboard?",
    "a": "Yes for typing, though latency is slightly higher than a 2.4GHz receiver. The MK250 and POP Keys use Bluetooth. A receiver is steadier for gaming."
  },
  {
    "q": "Do I need a number pad?",
    "a": "Only if you enter numbers often. POP Keys skips it, while the MK540 and MK270 include one. Choose by your work."
  }
];

export const relatedGuides: { href: string; title: string }[] = [
  { href: "/guide/best-mechanical-keyboards-for-quiet-typing-office", title: "Best Mechanical Keyboards for Quiet Typing and Office Use (2026)" },
  { href: "/guide/best-mechanical-keyboards-for-mac", title: "Best Mechanical Keyboards for Mac (2026)" },
  { href: "/guide/best-mechanical-keyboard-under-100", title: "Best Mechanical Keyboard Under $100 (2026)" }
];
