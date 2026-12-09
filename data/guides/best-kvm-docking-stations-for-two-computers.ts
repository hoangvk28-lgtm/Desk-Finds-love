export const guideSlug = "best-kvm-docking-stations-for-two-computers";
export const guideTitle = "8 Best KVM Docking Stations for Two Computers in 2026";
export const metaTitle = "Best KVM Docking Stations for Two Computers in 2026";
export const metaDescription = "Eight KVM docks and dock alternatives for sharing monitors between two computers, compared on power delivery, EDID, display count and Thunderbolt trade-offs.";
export const mainKeyword = "kvm docking station two computers";
export const introParagraphs = [
  "A KVM docking station lets one keyboard, mouse and monitor setup serve two separate computers. That is a real convenience upgrade over swapping cables by hand, but it comes with trade-offs that a standard dock plus a separate KVM switch does not. All-in-one KVM docks split one connection across switching logic, display outputs and USB at the same time.",
  "The eight picks here are five true KVM docks from AV Access and UGREEN plus three non-KVM alternatives: the Anker Prime 14-port, the Anker Prime DL7400 and the Plugable Thunderbolt 4 dock. We compared power delivery per host, display counts, resolution and EDID support from the listings, not from personal use. The non-KVM docks need a separate KVM switch to serve two computers."
];
export const lastUpdated = "2026-07-18";
export const readTime = "9 min";
export const heroImage = "https://m.media-amazon.com/images/I/41e02xrYlyL._SL500_.jpg";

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
    "id": "av-access-kvm-2monitor-mst",
    "rank": 1,
    "badge": "Best Dual-Monitor MST",
    "name": "AV Access KVM Switch Dock 2 Monitors 2 Laptops",
    "price": "$207.97",
    "rating": "New listing",
    "reviews": "Not yet rated",
    "imageUrl": "https://m.media-amazon.com/images/I/41e02xrYlyL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0CP4PD3SM?tag=deskfinds0d-20",
    "description": "This AV Access dock drives 2 monitors from 2 laptops through MST-style USB-C ports. It supports 4K resolution and 60W power delivery to each connected PC. EDID emulation helps keep display settings stable when switching between the two hosts.\n\nGigabit Ethernet and support for up to 2K at 144Hz or 1080p at 240Hz make it a reasonable fit for a dual-monitor home office. The 60W PD per host is modest for higher-wattage laptops. It uses MST-based switching, not a certified Thunderbolt chipset, and 4K at high refresh is not confirmed.\n\nAgainst the 100W AV Access model it has less power per host. Compared with the 8K model it is more modest on resolution. Choose it for dual-monitor home offices shared between two laptops.",
    "specs": [
      "2 monitors, 2 laptops via 2 USB-C MST ports",
      "60W PD for each connected PC",
      "1G Ethernet",
      "EDID emulation",
      "Up to 2K@144Hz / 1080p@240Hz"
    ],
    "pros": [
      "Drives 2 monitors from 2 separate laptops",
      "EDID emulation reduces display flicker on switch",
      "Gigabit Ethernet included",
      "High refresh support at 1080p and 1440p"
    ],
    "cons": [
      "60W PD per host is modest for higher-wattage laptops",
      "MST-based switching, not a certified Thunderbolt chipset",
      "4K support not confirmed at high refresh"
    ],
    "bestFor": "Dual-monitor home office setups shared between 2 laptops"
  },
  {
    "id": "av-access-kvm-2monitor-100w",
    "rank": 2,
    "badge": "Best Power Delivery",
    "name": "AV Access Docking Station KVM Switch 2 Monitors 2 Laptops (100W)",
    "price": "$169.99",
    "rating": "New listing",
    "reviews": "Not yet rated",
    "imageUrl": "https://m.media-amazon.com/images/I/41NY0yTE9kL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0DD3X51XS?tag=deskfinds0d-20",
    "description": "This model steps up power delivery to 100W for each connected PC, a meaningful jump over the 60 to 65W many KVM docks offer. A dock rated for 100W typically delivers closer to 82 to 90W to the laptop after internal overhead. It still supports dual 4K monitors, gigabit Ethernet and EDID emulation for stable switching.\n\nBe aware that an idle host may charge slower than the active one. It uses proprietary switching rather than certified Thunderbolt 4. It offers the highest rated PD per host among the budget picks.\n\nAgainst the 60W model it adds charging headroom. Compared with the 13-in-1 it has fewer ports. Choose it for the highest available power delivery in a budget dual-laptop KVM dock.",
    "specs": [
      "2 monitors, 2 laptops",
      "100W PD for each PC (rated)",
      "1G Ethernet",
      "EDID emulation",
      "4K dual monitor support"
    ],
    "pros": [
      "Highest rated PD per host among the budget picks",
      "Dual 4K monitor support",
      "EDID emulation for switching stability",
      "Gigabit Ethernet included"
    ],
    "cons": [
      "Rated 100W delivers closer to 82 to 90W in practice",
      "Idle host may charge slower than the active host",
      "Proprietary switching rather than certified TB4"
    ],
    "bestFor": "Buyers who want the highest available power delivery in a budget dual-laptop KVM dock"
  },
  {
    "id": "av-access-8k-kvm-gbe",
    "rank": 3,
    "badge": "Best Resolution Support",
    "name": "AV Access 8K KVM Switch 2 Monitors 2 Computers",
    "price": "$212.78",
    "rating": "New listing",
    "reviews": "Not yet rated",
    "imageUrl": "https://m.media-amazon.com/images/I/41yf74dFdZL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0F6MTC9LR?tag=deskfinds0d-20",
    "description": "This AV Access model supports up to 8K resolution output and works across both laptop and desktop setups. That makes it flexible for buyers with a mixed hardware environment rather than two identical laptops. Gigabit Ethernet is built in for wired networking on both hosts.\n\nHigh-resolution KVM switching adds value for large or high-density monitors. Most buyers' monitors will not use the full 8K headroom. The listing does not disclose power delivery, and it is among the higher priced picks.\n\nAgainst the 100W model it focuses on resolution rather than charging. Compared with the UGREEN it supports two monitors, not three. Choose it for a high-resolution monitor or a mixed laptop and desktop setup.",
    "specs": [
      "2 monitors, 2 computers",
      "Up to 8K resolution support",
      "Works with laptop and desktop combinations",
      "GbE networking",
      "Dual-computer KVM switching"
    ],
    "pros": [
      "Highest resolution ceiling in this list at up to 8K",
      "Works across mixed laptop and desktop setups",
      "Gigabit Ethernet included",
      "Flexible for high-density monitor setups"
    ],
    "cons": [
      "Most monitors will not use the full 8K headroom",
      "Price is among the highest in this list",
      "Power delivery not disclosed for this listing"
    ],
    "bestFor": "Buyers with a high-resolution monitor or a mixed laptop and desktop setup"
  },
  {
    "id": "kvm-2monitor-13in1-aluminum",
    "rank": 4,
    "badge": "Best Port Selection",
    "name": "KVM Switch 2 Monitors 2 Computers Docking Station (13-in-1)",
    "price": "$159.99",
    "rating": "New listing",
    "reviews": "Not yet rated",
    "imageUrl": "https://m.media-amazon.com/images/I/41zZDSI+zhL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0FMQVLGX3?tag=deskfinds0d-20",
    "description": "This 13-in-1 dock combines USB-C and HDMI and DisplayPort inputs with 100W PD. It supports 4K at 60Hz or 4K at 120Hz dual monitor output in an aluminum case built for desktop presence rather than portability. The wide port selection covers most peripheral needs without extra adapters.\n\nAs with any budget KVM dock, verify your keyboard uses standard HID drivers before buying. Custom-firmware gaming keyboards may not trigger hotkey switching. The rated 100W will deliver somewhat less in practice.\n\nAgainst the 100W AV Access dock it has more ports and a heavier case. Compared with the Anker Prime it is a real KVM but offers less power. Choose it for the widest port selection in a dual-monitor KVM dock.",
    "specs": [
      "2 monitors, 2 computers",
      "USB-C + HDMI/DP inputs",
      "100W PD",
      "4K60Hz / 4K120Hz dual monitor output",
      "13-in-1 aluminum dock design"
    ],
    "pros": [
      "Wide 13-in-1 port selection reduces adapters",
      "Supports both 4K60Hz and 4K120Hz output",
      "100W PD rating",
      "Solid aluminum case construction"
    ],
    "cons": [
      "Custom-firmware gaming keyboards may not switch",
      "Rated 100W will deliver less in practice",
      "Aluminum case adds bulk versus slimmer docks"
    ],
    "bestFor": "Buyers who want the widest port selection in a dual-monitor KVM dock"
  },
  {
    "id": "ugreen-kvm-triple-monitor",
    "rank": 5,
    "badge": "Best Budget Triple Monitor",
    "name": "UGREEN 8K@60Hz KVM Switch 3 Monitors 2 Computers",
    "price": "$92.99",
    "rating": "New listing",
    "reviews": "Not yet rated",
    "imageUrl": "https://m.media-amazon.com/images/I/41r-g4mzwpL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0G34NJ11Y?tag=deskfinds0d-20",
    "description": "UGREEN's entry is the cheapest pick in this list while still supporting 3 monitors shared between 2 computers. It has an 8K at 60Hz ceiling on one output and 4K at 240Hz support, in an aluminum-cased unit. It ships with 4 DisplayPort and 2 HDMI cables, a power adapter and a physical controller.\n\nThis is the pick for buyers who specifically need triple-monitor output. It includes 4 USB 3.0 ports. Power delivery to connected laptops is not specified.\n\nAgainst the AV Access docks it adds a third monitor but loses documented charging. Compared with the Anker DL7400 it is a true KVM. Choose it for triple monitors shared between two computers on a budget.",
    "specs": [
      "3 monitors, 2 computers",
      "8K@60Hz / 4K@240Hz support",
      "Aluminum case",
      "4 USB 3.0 ports",
      "Includes 4 DP + 2 HDMI cables, power adapter, controller"
    ],
    "pros": [
      "Cheapest pick in this list",
      "Only pick supporting 3 monitors instead of 2",
      "Cables, power adapter and controller included",
      "4 USB 3.0 ports for peripherals"
    ],
    "cons": [
      "Power delivery to laptops not specified",
      "Triple-monitor setup needs more desk space and GPU outputs",
      "Physical controller adds a step versus hotkey-only"
    ],
    "bestFor": "Buyers who need triple-monitor output shared between 2 computers on a budget"
  },
  {
    "id": "anker-prime-docking-14port",
    "rank": 6,
    "badge": "Best Non-KVM Alternative (High Power)",
    "name": "Anker Prime Docking Station, 14-Port 160W",
    "price": "$169.99",
    "rating": "New listing",
    "reviews": "Not yet rated",
    "imageUrl": "https://m.media-amazon.com/images/I/31ptzq7E2JL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0CW9249DK?tag=deskfinds0d-20",
    "description": "The Anker Prime is not a KVM switch, but it is included as the alternative path. It is a single high-power dock with dual 4K display support and 160W max output, paired with a separate KVM switch. That suits buyers who want full dock-level specs on each host.\n\nThis approach avoids the reduced Thunderbolt-class performance of an all-in-one KVM dock. It offers 14 ports, 10Gbps data transfer, audio and Ethernet. The cost is an extra device, more cabling and a higher total price once a switch is added.\n\nAgainst the AV Access docks it offers far more power but needs a separate switch. Compared with the DL7400 it has dual displays instead of three. Choose it for full dock performance with a separate KVM switch.",
    "specs": [
      "14-port docking station",
      "160W max power output",
      "10Gbps fast data transfer",
      "Dual 4K display support",
      "Audio and Ethernet ports included"
    ],
    "pros": [
      "160W max output, far higher than any all-in-one KVM dock",
      "10Gbps data transfer speed",
      "Full dock-level specs with no KVM compromise",
      "Compatible with Dell, HP, Lenovo and more"
    ],
    "cons": [
      "Requires a separate KVM switch for 2 computers",
      "Adds an extra device and more cabling",
      "Higher total cost once a switch is added"
    ],
    "bestFor": "Buyers who want full dock performance and are willing to add a separate KVM switch"
  },
  {
    "id": "anker-prime-dl7400-displaylink",
    "rank": 7,
    "badge": "Best Triple 4K DisplayLink",
    "name": "Anker Prime Docking Station DL7400, Triple Display DisplayLink",
    "price": "$227.99",
    "rating": "New listing",
    "reviews": "Not yet rated",
    "imageUrl": "https://m.media-amazon.com/images/I/31hyr0S1C9L._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0DTSZC5Y7?tag=deskfinds0d-20",
    "description": "The DL7400 is another non-KVM dock, offering triple 4K at 60Hz output through DisplayLink alongside 140W max power and an active cooling fan. Like the standard Anker Prime, it needs a separate KVM switch to serve 2 computers. It has 14 ports and is aimed at Windows laptops.\n\nBecause it relies on DisplayLink for triple display output, it adds CPU overhead and is not ideal for color-critical work. The cooling fan reduces thermal throttling risk. It needs the latest DisplayLink driver.\n\nAgainst the Anker Prime it adds a third display and a fan but needs a driver. Compared with the UGREEN KVM it is not a switch. Choose it for triple-display output with a separate KVM switch.",
    "specs": [
      "14-port dock, triple 4K 60Hz via DisplayLink",
      "140W max power",
      "Active cooling fan",
      "Requires latest DisplayLink driver",
      "For Windows laptops"
    ],
    "pros": [
      "Triple 4K 60Hz output, more displays than most KVM docks",
      "140W max power for laptop charging",
      "Active cooling fan reduces throttling risk",
      "Smart display features from Anker's software"
    ],
    "cons": [
      "DisplayLink adds CPU overhead, not for color-critical work",
      "Requires a separate KVM switch for 2 computers",
      "Windows-focused with a driver dependency"
    ],
    "bestFor": "Buyers who want triple-display output and are pairing it with a separate KVM switch"
  },
  {
    "id": "plugable-tb4-dock-tbt-udm",
    "rank": 8,
    "badge": "Best Certified Thunderbolt Alternative",
    "name": "Plugable Thunderbolt 4 Dock (TBT-UDM)",
    "price": "$199.95",
    "rating": "New listing",
    "reviews": "Not yet rated",
    "imageUrl": "https://m.media-amazon.com/images/I/31mqa4FsYcL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0FGFW5FVD?tag=deskfinds0d-20",
    "description": "The Plugable TBT-UDM is a certified Thunderbolt 4 dock, not a KVM switch. It is included as the reference for what full-bandwidth, certified performance looks like versus the proprietary switching in dedicated KVM docks. It offers 100W charging, driverless operation and dual 4K HDMI or a single 6K display.\n\nBuyers who need full TB4-certified performance on each host can pair it with a separate switch. It has 6 USB ports, an SD reader and Ethernet. It is optimized primarily for Apple Silicon Macs.\n\nAgainst the AV Access docks it is certified but not a KVM. Compared with the Anker Prime it has less power but is driverless. Choose it for certified TB4 bandwidth with a separate KVM switch.",
    "specs": [
      "Thunderbolt 4 certified, driverless",
      "100W charging",
      "Dual 4K HDMI or single 6K display",
      "6x USB, SD card reader, Ethernet",
      "Optimized for M4/M5 MacBook Air & Pro"
    ],
    "pros": [
      "Genuinely TB4-certified, unlike most KVM docks",
      "Driverless setup",
      "100W charging with dual 4K or single 6K",
      "Wide port selection including SD reader and Ethernet"
    ],
    "cons": [
      "Not a KVM switch, needs a separate one",
      "Optimized primarily for Apple Silicon Macs",
      "Adds an extra device for 2-computer switching"
    ],
    "bestFor": "Buyers who want certified TB4 bandwidth and are pairing it with a separate KVM switch"
  }
];

export interface HowWeEvaluatedItem {
  title: string;
  description: string;
}

export const howWeEvaluated : HowWeEvaluatedItem[] = [
  {
    "title": "Switching approach",
    "description": "We compared all-in-one KVM docks with dock-plus-switch setups. The AV Access docks and UGREEN are KVM, while Anker and Plugable need a switch. We flagged the performance tradeoff."
  },
  {
    "title": "Power delivery per host",
    "description": "We checked listed PD and noted real output runs lower. The 100W AV Access dock leads among KVM docks, and the Anker Prime offers 160W. Unspecified PD counted against a pick."
  },
  {
    "title": "Display support and stability",
    "description": "We compared display counts, resolutions and EDID emulation. The UGREEN drives three monitors, and the AV Access docks list EDID. Stability counted."
  },
  {
    "title": "Ports and compatibility",
    "description": "We counted ports and checked keyboard hotkey caveats. The 13-in-1 dock leads on ports. Gaming keyboard issues were flagged."
  },
  {
    "title": "Value and setup effort",
    "description": "We weighed price tier, included cables and setup steps. The UGREEN includes cables and a controller, and separate-switch setups cost more overall. We scored value against what each dock actually delivers."
  }
];

export const buyingCriteria : BuyingCriterion[] = [
  {
    "criterion": "All-in-one KVM versus dock plus switch",
    "explanation": "An all-in-one KVM dock splits one connection across switching, displays and USB, which compromises bandwidth. A separate dock and KVM switch gives full dock performance at the cost of more devices. The AV Access docks are all-in-one, while the Anker Prime and Plugable need a switch. Choose by how much performance you need."
  },
  {
    "criterion": "Power delivery per host",
    "explanation": "KVM docks list PD per host, and rated wattage delivers less in practice. The 100W AV Access dock typically delivers closer to 82 to 90W, and the 60W model gives 60W. Idle hosts may charge slower. Check each laptop's charger rating."
  },
  {
    "criterion": "EDID emulation",
    "explanation": "EDID emulation keeps monitors recognized during switching so windows do not rearrange. The AV Access docks list it. Without it, switching can reset layouts. Check this for multi-window work."
  },
  {
    "criterion": "Display count and resolution",
    "explanation": "Docks range from two monitors to three, and from 4K to 8K. The UGREEN supports three monitors, and the AV Access 8K reaches 8K. Match your monitors and GPU outputs. More displays need more bandwidth."
  },
  {
    "criterion": "Keyboard hotkey compatibility",
    "explanation": "Hotkey switching depends on standard HID keyboards. Custom-firmware gaming keyboards may not trigger it on the 13-in-1 dock. Use the physical button or controller instead. Test before committing."
  },
  {
    "criterion": "Thunderbolt and DisplayLink trade-offs",
    "explanation": "KVM docks use MST or proprietary switching, not certified Thunderbolt 4. DisplayLink docks like the Anker DL7400 add CPU load and need a driver. Certified TB4 comes with the Plugable. Choose by your performance needs."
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
    "subheading": "By Setup",
    "intro": "Match the dock to your two computers.",
    "table": {
      "headers": [
        "Your setup",
        "Recommended pick"
      ],
      "rows": [
        [
          "Two laptops, two monitors",
          "AV Access KVM Switch Dock 2 Monitors 2 Laptops."
        ],
        [
          "Highest charging per host",
          "AV Access Docking Station KVM Switch (100W)."
        ],
        [
          "Mixed laptop and desktop, high resolution",
          "AV Access 8K KVM Switch."
        ],
        [
          "Widest port selection",
          "KVM Switch 2 Monitors 2 Computers Docking Station (13-in-1)."
        ],
        [
          "Three monitors",
          "UGREEN 8K@60Hz KVM Switch 3 Monitors 2 Computers."
        ],
        [
          "Full dock performance with a separate switch",
          "Anker Prime Docking Station 14-Port 160W."
        ],
        [
          "Triple 4K with a separate switch",
          "Anker Prime DL7400."
        ],
        [
          "Certified TB4 with a separate switch",
          "Plugable Thunderbolt 4 Dock (TBT-UDM)."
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
          "UGREEN 8K@60Hz KVM Switch."
        ],
        [
          "Entry to mid tier",
          "AV Access KVM Switch Dock 2 Monitors 2 Laptops."
        ],
        [
          "Mid tier",
          "AV Access 100W dock or the 13-in-1 dock."
        ],
        [
          "Mid to premium tier",
          "AV Access 8K KVM Switch."
        ],
        [
          "Premium tier with separate switch",
          "Anker Prime, Anker DL7400 or Plugable TBT-UDM."
        ]
      ]
    }
  },
  {
    "subheading": "All-in-One KVM vs Dock Plus Switch",
    "intro": "Convenience against performance.",
    "cards": [
      {
        "label": "All-in-one KVM",
        "text": "One box, fewer cables, but split bandwidth and modest PD. AV Access docks and the UGREEN fit here."
      },
      {
        "label": "Dock plus switch",
        "text": "Full dock performance but extra devices. Anker Prime, DL7400 and Plugable fit here."
      }
    ],
    "note": "Choose all-in-one for simplicity and dock plus switch for full power."
  },
  {
    "subheading": "By Laptop Wattage",
    "intro": "Choose by what your laptops draw.",
    "table": {
      "headers": [
        "Wattage",
        "Recommended pick"
      ],
      "rows": [
        [
          "Up to 60W",
          "AV Access KVM Switch Dock with 60W per host."
        ],
        [
          "Up to about 90W",
          "AV Access 100W KVM Dock."
        ],
        [
          "100W on a wide port set",
          "13-in-1 KVM docking station."
        ],
        [
          "Above 100W",
          "Anker Prime 160W with a separate switch."
        ],
        [
          "Unspecified PD, bring chargers",
          "UGREEN KVM Switch."
        ]
      ]
    }
  },
  {
    "subheading": "For Work-From-Home Two-Laptop Setups Specifically",
    "cards": [
      {
        "label": "Look for",
        "text": "Per-host charging, EDID emulation, Ethernet and a switch method that works with your keyboard."
      },
      {
        "label": "In this comparison",
        "text": "AV Access 100W dock offers PD and EDID, and the 13-in-1 offers ports."
      }
    ]
  },
  {
    "subheading": "When to Spend More",
    "cards": [
      {
        "label": "Spend more if",
        "text": "You need full dock power on each host. Anker Prime and Plugable TBT-UDM with a separate switch deliver it."
      },
      {
        "label": "Save if",
        "text": "You only need two displays and modest charging. AV Access docks cover it."
      }
    ]
  }
];

export const faq : FaqItem[] = [
  {
    "q": "Does a KVM dock charge both laptops?",
    "a": "Yes, within its power per host. The AV Access docks list 60W or 100W per PC, and delivered wattage is lower than rated. Idle hosts may charge slower."
  },
  {
    "q": "What mistake do buyers make with KVM docks?",
    "a": "Assuming one box matches a full dock. KVM docks split bandwidth and often use non-Thunderbolt switching. Check specs for each host."
  },
  {
    "q": "Is the Anker Prime worth it over an AV Access KVM dock?",
    "a": "If you need up to 160W and full dock specs, yes, but you must add a separate KVM switch. The AV Access docks are simpler for two laptops. Compare the total cost of both options."
  },
  {
    "q": "How do I switch between computers?",
    "a": "Use the dock's button, controller or hotkey. The UGREEN includes a physical controller. Gaming keyboards with custom firmware may not trigger hotkeys."
  },
  {
    "q": "Why do my windows rearrange when I switch?",
    "a": "The monitors may disconnect during the switch. EDID emulation helps, and the AV Access docks list it. Check that your dock supports it."
  },
  {
    "q": "Can I use a Mac with these docks?",
    "a": "Some. The Plugable is optimized for Apple Silicon Macs. Check each listing for macOS support."
  }
];

export const relatedGuides: { href: string; title: string }[] = [
  { href: "/guide/best-docking-stations-for-two-laptops", title: "Best Docking Stations for Two Laptops (2026)" },
  { href: "/guide/best-docking-stations-for-small-desks", title: "Best Docking Stations for Small Desks (2026)" },
  { href: "/guide/best-budget-docking-stations-under-100", title: "Best Budget Docking Stations Under $100 (2026)" }
];
