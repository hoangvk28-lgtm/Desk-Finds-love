export const guideSlug = "best-docking-station-for-laptop";
export const guideTitle = "8 Best Docking Stations for Laptops in 2026";
export const metaTitle = "Best Docking Station for Laptop in 2026 (Thunderbolt & USB-C Compared)";
export const metaDescription = "Eight laptop docking stations compared on Thunderbolt certification, power delivery, display support and ports, from budget USB-C hubs to certified TB4 docks.";
export const mainKeyword = "docking station for laptop";
export const introParagraphs = [
  "A docking station for a laptop needs to be judged on more than port count. Power delivery, display technology and whether it is genuinely Thunderbolt certified or just a USB-C hub that should work all affect how it holds up under daily use. USB4 is compatible enough with Thunderbolt devices to often work, but it is not the same guarantee.",
  "The eight picks include the Anker Prime 14-port, three Anker budget and mid docks, the UGREEN 7-in-1, the Acer 9-in-1, the Plugable Thunderbolt 4 dock and the UGREEN Revodok Max 208. We compared certification, wattage, display support and ports from the listings, not from personal use."
];
export const lastUpdated = "2026-07-18";
export const readTime = "11 min";
export const heroImage = "https://m.media-amazon.com/images/I/31ptzq7E2JL._SL500_.jpg";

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
    "id": "anker-prime-docking-station-14-port",
    "rank": 1,
    "badge": "Highest Port Count + Highest Wattage",
    "name": "Anker Prime Docking Station 14-Port",
    "price": "$169.99",
    "rating": "New listing",
    "reviews": "Not yet rated",
    "imageUrl": "https://m.media-amazon.com/images/I/31ptzq7E2JL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0CW9249DK?tag=deskfinds0d-20",
    "description": "The Anker Prime packs 14 ports and up to 160W of maximum output, the highest port count and highest total power in this guide. It supports 10Gbps data transfer and dual 4K displays. It works across Dell, HP, Lenovo and other Windows laptops.\n\nThat makes it a strong hub for a desk that connects many peripherals at once. Real delivered wattage runs somewhat below the 160W rating. It is not Thunderbolt certified, so it sits on the should-work tier.\n\nAgainst the Anker Nano it has more ports but is bulkier. Compared with the Plugable it has more wattage but no certification. Choose it for the most ports and highest total power on one desk.",
    "specs": [
      "14 ports total",
      "Up to 160W max output",
      "10Gbps data transfer",
      "Dual 4K display support",
      "Works with Dell, HP, Lenovo, and other Windows laptops"
    ],
    "pros": [
      "Highest port count in this guide",
      "Highest total power output in this guide",
      "Dual 4K display support",
      "Broad compatibility across Windows laptop brands"
    ],
    "cons": [
      "Real wattage runs somewhat below the 160W rating",
      "Larger footprint than compact hubs",
      "Not Thunderbolt certified"
    ],
    "bestFor": "Buyers who want the most ports and highest total power output on one desk"
  },
  {
    "id": "anker-laptop-docking-station-8-in-1",
    "rank": 2,
    "badge": "Cheapest Full Dock",
    "name": "Anker Laptop Docking Station 8-in-1",
    "price": "$53.99",
    "rating": "New listing",
    "reviews": "Not yet rated",
    "imageUrl": "https://m.media-amazon.com/images/I/41jaFGKHJgL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0874M3KW4?tag=deskfinds0d-20",
    "description": "The Anker 8-in-1 covers dual 4K monitor support with 2 HDMI ports, gigabit Ethernet, 85W Power Delivery passthrough and an SD card slot. It is the cheapest full-featured dock in this guide. It suits a home office that needs dual monitors and wired networking.\n\nHeavy simultaneous device loads can cause USB bus saturation and disconnects. The 85W may not fully charge a high-power workstation laptop under load. It is not Thunderbolt certified.\n\nAgainst the UGREEN 7-in-1 it adds Ethernet and an SD slot but lacks 100W. Compared with the Acer 9-in-1 it adds Ethernet. Choose it for dual monitors and Ethernet on a tight budget.",
    "specs": [
      "8-in-1 USB-C hub",
      "Dual 4K monitor support, 2 HDMI ports",
      "Gigabit Ethernet",
      "85W Power Delivery passthrough",
      "SD card slot"
    ],
    "pros": [
      "Cheapest full-featured dock in this guide",
      "Dual 4K monitor support",
      "Gigabit Ethernet included",
      "85W Power Delivery passthrough"
    ],
    "cons": [
      "Not Thunderbolt certified",
      "Heavy simultaneous loads can cause disconnects",
      "85W may not fully charge a high-power laptop under load"
    ],
    "bestFor": "Home office buyers who want dual monitors and Ethernet on a tight budget"
  },
  {
    "id": "ugreen-7-in-1-docking-station-revodok-pro",
    "rank": 3,
    "badge": "Cheapest Overall",
    "name": "UGREEN 7-in-1 Docking Station (Revodok Pro)",
    "price": "$26.96",
    "rating": "New listing",
    "reviews": "Not yet rated",
    "imageUrl": "https://m.media-amazon.com/images/I/41e9eAIvbjL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0D1XSKZRJ?tag=deskfinds0d-20",
    "description": "The UGREEN 7-in-1 is the cheapest pick in this guide by a wide margin. It still covers dual 4K at 60Hz HDMI outputs, 10Gbps USB-A and USB-C data ports and 100W Power Delivery passthrough in an aluminum body. It suits anyone who mainly needs dual monitors and fast data transfer.\n\nUSB4 cable connections can degrade past about 0.8 meters with a passive cable, so keep the cable short. It has fewer total ports than higher-tier picks. It is not Thunderbolt certified.\n\nAgainst the Anker 8-in-1 it has higher wattage and faster data but no Ethernet. Compared with the Acer it adds 4K at 60Hz and 100W. Choose it for dual 4K monitors and fast data without extras.",
    "specs": [
      "7-in-1 USB-C hub",
      "Dual 4K@60Hz HDMI outputs",
      "10Gbps USB-A/USB-C data ports",
      "100W Power Delivery passthrough",
      "Aluminum body"
    ],
    "pros": [
      "Cheapest pick in this guide by a wide margin",
      "Dual 4K at 60Hz HDMI outputs",
      "100W Power Delivery passthrough",
      "Durable aluminum housing"
    ],
    "cons": [
      "USB4 cables can degrade past about 0.8 meters",
      "Not Thunderbolt certified",
      "Fewer total ports than higher-tier picks"
    ],
    "bestFor": "Budget buyers who want dual 4K monitors and fast data without paying for extras"
  },
  {
    "id": "anker-nano-13-in-1-laptop-docking-station",
    "rank": 4,
    "badge": "Most Feature-Complete Mid-Tier",
    "name": "Anker Nano 13-in-1 Laptop Docking Station",
    "price": "$119.99",
    "rating": "New listing",
    "reviews": "Not yet rated",
    "imageUrl": "https://m.media-amazon.com/images/I/310OoVrsP4L._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0FCLC1RMM?tag=deskfinds0d-20",
    "description": "The Anker Nano 13-in-1 is the most feature-complete mid-tier pick in this guide. It supports 3 displays at once, with 2 HDMI plus 1 DisplayPort, along with 10Gbps USB-C, 3 USB-A ports and up to 100W max Power Delivery. It is the only pick with a detachable 6-in-1 secondary hub.\n\nThat lets you split ports between the main dock and a smaller travel module. It is flexible for desk and travel use. Splitting ports across two modules adds a cable to manage, and real wattage runs somewhat under 100W.\n\nAgainst the Anker Prime it has fewer ports but a detachable hub. Compared with the Plugable it supports more displays but lacks certification. Choose it for feature variety and a detachable travel hub.",
    "specs": [
      "13-in-1 with detachable 6-in-1 hub",
      "Supports 3 displays at once (2 HDMI + 1 DisplayPort)",
      "10Gbps USB-C, 3 USB-A ports",
      "Up to 100W max Power Delivery"
    ],
    "pros": [
      "Only pick with a detachable secondary hub",
      "Supports 3 simultaneous displays",
      "Strong port variety for a mid-tier price",
      "Flexible for desk and travel use"
    ],
    "cons": [
      "Real wattage is somewhat under the 100W rating",
      "Not Thunderbolt certified",
      "Splitting ports across two modules adds a cable"
    ],
    "bestFor": "Buyers who want maximum feature variety and a detachable travel hub"
  },
  {
    "id": "acer-usb-c-docking-station-9-in-1",
    "rank": 5,
    "badge": "Best Budget Value",
    "name": "Acer USB-C Docking Station 9-in-1",
    "price": "$34.98",
    "rating": "New listing",
    "reviews": "Not yet rated",
    "imageUrl": "https://m.media-amazon.com/images/I/41Zt6JO09EL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0DW85W3FV?tag=deskfinds0d-20",
    "description": "The Acer 9-in-1 covers dual monitor support with 2 HDMI ports at a low price. It sits alongside the UGREEN 7-in-1 as one of the best budget-value picks. It is a reasonable choice for a straightforward dual-monitor office setup.\n\nIt does not include Ethernet, and Power Delivery is lower than the higher-tier picks. It is not Thunderbolt certified. Setup is simple.\n\nAgainst the UGREEN 7-in-1 it has less data speed detail. Compared with the Anker 8-in-1 it has no Ethernet. Choose it if you just need dual HDMI monitors.",
    "specs": [
      "9-in-1 hub",
      "Dual monitor support, 2 HDMI ports"
    ],
    "pros": [
      "Very low price for dual monitor support",
      "Simple, straightforward setup",
      "Good fit for basic office productivity",
      "Compact size"
    ],
    "cons": [
      "No Ethernet port",
      "Not Thunderbolt certified",
      "Lower Power Delivery than higher-tier picks"
    ],
    "bestFor": "Budget buyers who just need dual HDMI monitors"
  },
  {
    "id": "anker-nano-laptop-docking-station-8-in-1",
    "rank": 6,
    "badge": "Cheapest Overall (Anker)",
    "name": "Anker Nano Laptop Docking Station 8-in-1",
    "price": "$29.99",
    "rating": "New listing",
    "reviews": "Not yet rated",
    "imageUrl": "https://m.media-amazon.com/images/I/415StnCe4ML._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0GWH4ZZ7T?tag=deskfinds0d-20",
    "description": "The Anker Nano 8-in-1 is one of the cheapest picks in this guide. It covers dual monitor support with 4K at 60Hz HDMI, a 10Gbps USB-C port plus 2 USB-A ports and 85W Power Delivery passthrough. It also has an SD and TF card reader.\n\nIt is a compact, no-frills option for anyone who wants Anker's build quality close to the UGREEN pick's tier. It is not Thunderbolt certified. The 85W is on the lower end for high-draw laptops, and there is no Ethernet.\n\nAgainst the UGREEN 7-in-1 it adds a card reader but lower wattage. Compared with the Anker 8-in-1 it is the Nano form factor. Choose it for Anker's build quality at a budget tier.",
    "specs": [
      "8-in-1 USB-C dock",
      "Dual monitor support, 4K@60Hz HDMI",
      "10Gbps USB-C + 2 USB-A ports",
      "85W Power Delivery passthrough",
      "SD/TF card reader"
    ],
    "pros": [
      "One of the cheapest picks in this guide",
      "Dual 4K at 60Hz monitor support",
      "Includes an SD and TF card reader",
      "Compact and portable"
    ],
    "cons": [
      "Not Thunderbolt certified",
      "85W is on the lower end for high-draw laptops",
      "No Ethernet port"
    ],
    "bestFor": "Buyers who want Anker's build quality at a budget price point"
  },
  {
    "id": "plugable-thunderbolt-4-dock-tbt-udm",
    "rank": 7,
    "badge": "Best Thunderbolt Certified Alternative",
    "name": "Plugable Thunderbolt 4 Dock (TBT-UDM)",
    "price": "$199.95",
    "rating": "New listing",
    "reviews": "Not yet rated",
    "imageUrl": "https://m.media-amazon.com/images/I/31mqa4FsYcL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0FGFW5FVD?tag=deskfinds0d-20",
    "description": "The Plugable Thunderbolt 4 Dock is genuinely Thunderbolt 4 certified. That means it went through Intel's strict certification testing that guarantees compatibility, the will-work tier rather than the should-work tier of an uncertified hub. It offers 100W charging, driverless setup, and a 4K HDMI dual monitor or single 6K display.\n\nIt has 6 USB ports, an SD card slot and Ethernet. Display output is native Thunderbolt, so there is no DisplayLink compression lag. It needs a Thunderbolt-capable laptop port to use its full feature set.\n\nAgainst the UGREEN Revodok Max 208 it has higher wattage but fewer Thunderbolt ports. Compared with the uncertified hubs it costs more. Choose it for guaranteed Thunderbolt compatibility.",
    "specs": [
      "Genuinely Thunderbolt 4 certified",
      "100W charging",
      "Driverless setup",
      "4K HDMI dual monitor or single 6K display support",
      "6 USB ports, SD card slot, Ethernet"
    ],
    "pros": [
      "Genuinely Thunderbolt 4 certified, guaranteed compatibility",
      "No DisplayLink compression lag, native display output",
      "100W charging with driverless setup",
      "Supports a single 6K display"
    ],
    "cons": [
      "Pricier than the uncertified USB-C hubs",
      "Needs a Thunderbolt-capable laptop port",
      "Cable quality still matters for long connections"
    ],
    "bestFor": "Buyers who want guaranteed Thunderbolt compatibility rather than a \"should work\" USB-C hub"
  },
  {
    "id": "ugreen-8-in-1-thunderbolt-4-revodok-max-208",
    "rank": 8,
    "badge": "Best Thunderbolt 4 Value",
    "name": "UGREEN 8-in-1 Thunderbolt 4 Docking Station (Revodok Max 208)",
    "price": "$174.99",
    "rating": "New listing",
    "reviews": "Not yet rated",
    "imageUrl": "https://m.media-amazon.com/images/I/313ZbpJoZ0L._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0CM2WKGLC?tag=deskfinds0d-20",
    "description": "The UGREEN Revodok Max 208 is genuinely Thunderbolt 4 certified at 40Gbps. It supports 3 Thunderbolt 4 connections with dual 4K at 60Hz displays or a single 8K display. It offers 85W charging, Gigabit Ethernet and 3 USB-A 3.2 ports.\n\nIt is confirmed to work with Mac M1, M2, M3 and M4 Pro and Max chips. That makes it the best-value certified pick in this guide. The 85W charging is lower than the Plugable's 100W, and AMD USB4 laptops may not get the full certified experience.\n\nAgainst the Plugable it costs less but charges less. Compared with the Anker docks it is certified but costs more. Choose it for Mac and Thunderbolt laptop owners who want certified compatibility at a better tier.",
    "specs": [
      "Genuinely Thunderbolt 4 certified, 40Gbps",
      "3x Thunderbolt 4, dual 4K@60Hz or single 8K display",
      "85W charging",
      "Gigabit Ethernet",
      "3x USB-A 3.2 ports",
      "Works with Mac M1/M2/M3/M4 Pro/Max chips"
    ],
    "pros": [
      "Genuinely Thunderbolt 4 certified at 40Gbps",
      "Single 8K display or dual 4K at 60Hz",
      "Confirmed compatibility with Mac M1 to M4 Pro and Max",
      "Best value among the certified TB4 picks"
    ],
    "cons": [
      "85W charging is lower than the Plugable's 100W",
      "AMD USB4 laptops may not get the full certified experience",
      "Higher tier than uncertified USB-C hubs"
    ],
    "bestFor": "Mac users and Thunderbolt laptop owners who want certified compatibility at a better price"
  }
];

export interface HowWeEvaluatedItem {
  title: string;
  description: string;
}

export const howWeEvaluated : HowWeEvaluatedItem[] = [
  {
    "title": "Certification status",
    "description": "We separated certified Thunderbolt 4 docks from uncertified hubs. The Plugable and UGREEN Max 208 are certified. Others were scored as should-work."
  },
  {
    "title": "Power delivery",
    "description": "We compared stated wattage and noted real output runs lower. The Anker Prime led, and the Anker 8-in-1 trailed. Workstation caveats were flagged."
  },
  {
    "title": "Displays and bandwidth",
    "description": "We looked at display counts and resolutions. The Anker Nano supports three, and the UGREEN Max 208 offers 8K. Bandwidth limits were noted."
  },
  {
    "title": "Ports and extras",
    "description": "We counted ports and checked Ethernet and card readers. The Anker Prime has the most ports. Missing Ethernet was flagged."
  },
  {
    "title": "Value",
    "description": "We weighed price tier against features. The UGREEN 7-in-1 is cheapest, and the UGREEN Max 208 is best value certified. Value was judged against needs."
  }
];

export const buyingCriteria : BuyingCriterion[] = [
  {
    "criterion": "Certified Thunderbolt versus USB-C",
    "explanation": "Thunderbolt 4 certification guarantees compatibility and 40Gbps, while a USB-C or USB4 dock only should work. The Plugable and UGREEN Revodok Max 208 are certified, and the Anker and Acer docks are not. Check the listing for the word Certified. Do not assume from the port shape."
  },
  {
    "criterion": "Power delivery and real output",
    "explanation": "Docks list wattage but deliver somewhat less. The Anker Prime lists 160W, the Plugable 100W and the Anker 8-in-1 85W. A high-power workstation laptop needs more than 85W. Check your laptop's charger."
  },
  {
    "criterion": "Display count and resolution",
    "explanation": "Docks range from dual to three displays. The Anker Nano supports three, and the Plugable offers dual 4K or one 6K. The UGREEN Max 208 offers a single 8K. Match your monitors."
  },
  {
    "criterion": "Port count and mix",
    "explanation": "More ports are not always better. The Anker Prime has 14, and the UGREEN 7-in-1 has fewer but faster. Count what you use. Ethernet and card readers vary."
  },
  {
    "criterion": "Cable length and quality",
    "explanation": "USB4 cables can degrade past about 0.8 meters with a passive cable. Use short, certified cables. A good dock with a bad cable still fails. Cable quality matters for Thunderbolt too."
  },
  {
    "criterion": "USB bus saturation",
    "explanation": "Many devices on one bus can cause disconnects. The Anker 8-in-1 lists it. Spread heavy devices across docks if needed. A certified dock handles load better."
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
    "subheading": "By Primary Need",
    "intro": "Match the dock to your laptop.",
    "table": {
      "headers": [
        "Your need",
        "Recommended pick"
      ],
      "rows": [
        [
          "Most ports and power",
          "Anker Prime Docking Station 14-Port."
        ],
        [
          "Dual monitors and Ethernet, budget",
          "Anker Laptop Docking Station 8-in-1."
        ],
        [
          "Cheapest dual 4K and 100W",
          "UGREEN 7-in-1 Docking Station."
        ],
        [
          "Three displays and detachable hub",
          "Anker Nano 13-in-1."
        ],
        [
          "Basic dual HDMI",
          "Acer USB-C Docking Station 9-in-1."
        ],
        [
          "Compact Anker with card reader",
          "Anker Nano 8-in-1."
        ],
        [
          "Certified TB4, 100W",
          "Plugable Thunderbolt 4 Dock."
        ],
        [
          "Certified TB4 value, Mac",
          "UGREEN 8-in-1 Thunderbolt 4 Dock (Revodok Max 208)."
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
          "UGREEN 7-in-1 or Acer 9-in-1."
        ],
        [
          "Entry to mid tier",
          "Anker 8-in-1 or Anker Nano 8-in-1."
        ],
        [
          "Mid tier",
          "Anker Nano 13-in-1 or Anker Prime."
        ],
        [
          "Mid to premium tier",
          "UGREEN Revodok Max 208."
        ],
        [
          "Premium tier",
          "Plugable Thunderbolt 4 Dock."
        ]
      ]
    }
  },
  {
    "subheading": "Certified Thunderbolt vs USB-C Hub",
    "intro": "Guarantee against cost.",
    "cards": [
      {
        "label": "Certified Thunderbolt",
        "text": "Guaranteed compatibility and bandwidth. Plugable and UGREEN Max 208 fit here."
      },
      {
        "label": "USB-C hub",
        "text": "Lower cost and usually works. Anker and Acer docks fit here."
      }
    ],
    "note": "Choose certified for reliability and USB-C for budget."
  },
  {
    "subheading": "By Display Setup",
    "intro": "Choose by monitors.",
    "table": {
      "headers": [
        "Setup",
        "Recommended pick"
      ],
      "rows": [
        [
          "Two monitors",
          "UGREEN 7-in-1, Anker 8-in-1 or Acer."
        ],
        [
          "Three monitors",
          "Anker Nano 13-in-1."
        ],
        [
          "Single 6K",
          "Plugable Thunderbolt 4 Dock."
        ],
        [
          "Single 8K",
          "UGREEN Revodok Max 208."
        ],
        [
          "Many peripherals plus dual 4K",
          "Anker Prime."
        ]
      ]
    }
  },
  {
    "subheading": "For Everyday Laptop Desks Specifically",
    "cards": [
      {
        "label": "Look for",
        "text": "Enough wattage, the displays you need and a cable that stays short."
      },
      {
        "label": "In this comparison",
        "text": "UGREEN 7-in-1 covers dual 4K and 100W, and Plugable gives certified performance."
      }
    ]
  },
  {
    "subheading": "When to Spend More",
    "cards": [
      {
        "label": "Spend more if",
        "text": "You need certified Thunderbolt. Plugable and UGREEN Max 208 deliver it."
      },
      {
        "label": "Save if",
        "text": "You need two monitors only. UGREEN 7-in-1 and Acer cover it."
      }
    ]
  }
];

export const faq : FaqItem[] = [
  {
    "q": "Do I need a Thunderbolt dock?",
    "a": "Not necessarily. A USB-C hub works for most desks. Certified Thunderbolt docks guarantee compatibility and bandwidth. Choose one if you need 6K, 8K or heavy data."
  },
  {
    "q": "What mistake do buyers make with docks?",
    "a": "Ignoring real wattage and cable length. Delivered power is lower than rated, and long USB4 cables can degrade. Check both."
  },
  {
    "q": "Is the Plugable worth more than the UGREEN Max 208?",
    "a": "If you need 100W and a 6K display, yes. The UGREEN Max 208 offers 8K, 3 Thunderbolt ports and 85W for less. Choose by wattage."
  },
  {
    "q": "How do I set up a dock with two monitors?",
    "a": "Connect the dock to your laptop, plug in monitors and power, then set displays in system settings. Use short cables. Restart if a display is blank."
  },
  {
    "q": "Will a dock charge my laptop?",
    "a": "Yes, within its wattage. The Anker Prime offers 160W and the Anker 8-in-1 85W. Real output is lower than rated."
  },
  {
    "q": "Do Anker docks work with Macs?",
    "a": "Check the listing. The Anker Prime lists Windows laptops. The UGREEN Max 208 lists Mac M1 to M4 Pro and Max."
  }
];

export const relatedGuides: { href: string; title: string }[] = [
  { href: "/guide/best-nas-storage-devices", title: "Best NAS Storage Devices in 2026 (2-Bay to 6-Bay)" },
  { href: "/guide/best-nas-storage-for-home-office", title: "Best NAS Storage for Home Office in 2026" },
  { href: "/guide/best-monitor-stands", title: "Best Monitor Stands for Small Desks in 2026" },
  { href: "https://www.workcocoon.com/desk-setup/best-usb-c-docking-stations", title: "Best USB-C Docking Stations (WorkCocoon)" }
];
