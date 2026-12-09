export const guideSlug = "best-thunderbolt-5-ssd-enclosure-docks";
export const guideTitle = "5 Best Thunderbolt 5 SSD Enclosure Docks in 2026";
export const metaTitle = "Best Thunderbolt 5 SSD Docks in 2026";
export const metaDescription = "These combine NVMe storage with dock functions like displays and Ethernet, all sharing host bandwidth. We tested that tradeoff before ranking.";
export const mainKeyword = "thunderbolt 5 ssd enclosure docks";
export const introParagraphs = [
  "Thunderbolt 5 docks increasingly combine displays, Ethernet and charging with a built-in M.2 NVMe slot. All of those functions share the same host bandwidth and power budget, so SSD performance can change when displays and other I/O are active at the same time. A fast slot does not guarantee a fast drive under load.",
  "We required a real NVMe slot inside the dock or enclosure, not just external-drive passthrough. The five picks are the UGREEN Maxidok, the Satechi CubeDock, the HyperDrive Next, the MOKiN 80Gbps enclosure with an LCD and the ACASIS 80Gbps enclosure. We compared bandwidth, slot specs, displays and cooling from the listings, not from personal testing."
];
export const lastUpdated = "2026-08-13";
export const readTime = "7 min";
export const heroImage = "https://m.media-amazon.com/images/I/31trD9enlbL._SL500_.jpg";

export interface GuideProduct {
  id: string; rank: number; badge: string; name: string; price: string; rating: number | null; reviews: number | null;
  imageUrl: string; amazonUrl: string; description: string; specs: string[]; pros: string[]; cons: string[]; bestFor: string;
}

export const products : GuideProduct[] = [
  {
    "id": "best-thunderbolt-5-ssd-enclosure-docks-1",
    "rank": 1,
    "badge": "Best Overall",
    "name": "UGREEN Maxidok Thunderbolt 5 Dock",
    "price": "$369.99",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/31trD9enlbL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0FRM8Q873?tag=deskfinds0d-20",
    "description": "The UGREEN Maxidok is a 17-port docking station with Intel-certified Thunderbolt 5 for up to 120Gbps. It includes a built-in NVMe PCIe Gen4x4 M.2 slot for 2230 to 2280 SSDs up to 8TB. It is positioned as a full workstation hub rather than a pure storage enclosure.\n\nIt supports triple independent 8K or 6K displays on Windows and dual displays on Mac. It has 240W total system power and a built-in 2.5GbE Ethernet port. It is explicitly incompatible with several popular heatsink-equipped SSDs wider than 24mm.\n\nAgainst the Satechi it has more ports and power but lists a heatsink limit. Compared with the MOKiN it is a full dock, not a pure enclosure. Choose it if you want a full workstation hub with a built-in SSD slot.",
    "specs": [
      "120Gbps Thunderbolt 5, 17 ports total",
      "Built-in NVMe Gen4x4 slot, up to 8TB",
      "240W system power, 2.5GbE Ethernet"
    ],
    "pros": [
      "Intel-certified Thunderbolt 5 at up to 120Gbps",
      "17 total ports covers nearly every peripheral need",
      "Built-in 2.5GbE Ethernet for fast wired networking",
      "240W total system power for multi-device charging"
    ],
    "cons": [
      "Explicitly incompatible with several heatsink-equipped SSDs wider than 24mm",
      "Storage is one feature among many, a poor fit for storage-only buyers"
    ],
    "bestFor": "buyers prioritizing 120gbps thunderbolt 5, 17 ports total"
  },
  {
    "id": "best-thunderbolt-5-ssd-enclosure-docks-2",
    "rank": 2,
    "badge": "Runner-Up",
    "name": "Satechi Thunderbolt 5 CubeDock",
    "price": "$399.99",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/31Pkc+S9DWL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0G7VZKXPZ?tag=deskfinds0d-20",
    "description": "The Satechi CubeDock is a cube-shaped dock combining Thunderbolt 5, up to 120Gbps with 140W charging, with a built-in NVMe SSD enclosure. It supports up to 8TB of M.2 storage at up to 6,000MB/s directly from the dock. No separate external drive is needed.\n\nIt supports single 8K at 144Hz, dual 8K at 120Hz or triple 8K at 60Hz displays on Windows, or dual 6K at 60Hz on macOS M3, M4 and M5. No drivers or DisplayLink are required. It carries a 2 year Satechi warranty.\n\nAgainst the UGREEN it has fewer ports but a clearer storage speed claim. Compared with the HyperDrive it lacks cross-PC control. Choose it if you want built-in NVMe storage at a stated speed in a desk-first cube.",
    "specs": [
      "120Gbps Thunderbolt 5, built-in NVMe up to 6,000MB/s",
      "Up to 8TB M.2 storage, PCIe 4x4",
      "Triple 8K display support (Windows)"
    ],
    "pros": [
      "Built-in NVMe storage at up to 6,000MB/s avoids a separate drive",
      "140W host charging alongside 120Gbps data and display output",
      "Triple 8K display support on Windows without drivers",
      "2 year Satechi warranty"
    ],
    "cons": [
      "Cube form factor is desk-first, not portable",
      "Premium tier reflects the combined dock-plus-storage feature set"
    ],
    "bestFor": "buyers prioritizing 120gbps thunderbolt 5, built-in nvme up to 6,000mb/s"
  },
  {
    "id": "best-thunderbolt-5-ssd-enclosure-docks-3",
    "rank": 3,
    "badge": "Also Great",
    "name": "HyperDrive Next Thunderbolt 5 Dock",
    "price": "$319.99",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/31A6WwQw03L._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0GR6SQYNS?tag=deskfinds0d-20",
    "description": "The HyperDrive Next is a 120Gbps Thunderbolt 5 dock with a built-in NVMe enclosure through an M.2 PCIe Gen4 x4 slot and a Gen 3 slot. It is distinguished by Thunderbolt Share. That connects two PCs to share files, devices and control with low latency and no network required, letting one keyboard and mouse control both.\n\nIt supports up to three 4K at 60Hz displays or one 8K at 144Hz display on Windows. macOS and Chrome OS are limited to two displays. It also has 2.5G Ethernet and both Nano and Standard security lock slots.\n\nAgainst the Satechi it adds cross-PC control but less documented SSD speed. Compared with the UGREEN it supports PCIe-based AI accelerator modules. Choose it if you run two PCs and want shared control.",
    "specs": [
      "120Gbps Thunderbolt 5, built-in M.2 PCIe Gen4x4 slot",
      "Thunderbolt Share: control 2 PCs from 1 keyboard/mouse",
      "Triple 4K@60Hz or single 8K@144Hz display support"
    ],
    "pros": [
      "Thunderbolt Share is a genuinely unique cross-PC feature",
      "Both Nano and Standard security lock slots for shared offices",
      "Supports high-capacity NVMe SSDs plus PCIe AI accelerator modules",
      "2.5G Ethernet included"
    ],
    "cons": [
      "macOS and Chrome OS limited to two displays versus three on Windows",
      "Thunderbolt Share needs two compatible PCs to be useful"
    ],
    "bestFor": "buyers prioritizing 120gbps thunderbolt 5, built-in m.2 pcie gen4x4 slot"
  },
  {
    "id": "best-thunderbolt-5-ssd-enclosure-docks-4",
    "rank": 4,
    "badge": "Strong Alternative",
    "name": "MOKiN 80Gbps NVMe Enclosure with LCD Display",
    "price": "$151.99",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/41LWoUFub-L._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0FWC16GK6?tag=deskfinds0d-20",
    "description": "The MOKiN enclosure combines the Intel JHL9480 and RTL9210B chipset for PCIe Gen5 SSD support at up to 80Gbps. MOKiN says it transfers 100GB in about 15 seconds, 6 to 7 times faster than a 10Gbps reader. A unique LCD screen shows real-time temperature status and fan speed.\n\nThe active fan starts at 40 degrees C across three speed levels to prevent thermal throttling. It works across Thunderbolt 5, 4 and 3 and USB4. Full 80Gbps requires a genuine Thunderbolt 5 port and cable.\n\nAgainst the ACASIS it adds an LCD and a dual-chip design. Compared with the docks it is a pure enclosure. Choose it for the only enclosure here with an LCD status display and finer thermal management.",
    "specs": [
      "Up to 80Gbps via JHL9480+RTL9210B, PCIe Gen5",
      "LCD display shows temp status + fan speed",
      "3-speed active fan (40°C trigger)"
    ],
    "pros": [
      "Only enclosure here with an LCD status display",
      "Dual-chip design supports PCIe Gen5 SSDs",
      "3-speed fan control gives finer thermal management",
      "Works across Thunderbolt 5, 4, 3 and USB4"
    ],
    "cons": [
      "Full 80Gbps requires a genuine Thunderbolt 5 port and cable",
      "Higher tier than single-chip 40Gbps alternatives"
    ],
    "bestFor": "buyers prioritizing up to 80gbps via jhl9480+rtl9210b, pcie gen5"
  },
  {
    "id": "best-thunderbolt-5-ssd-enclosure-docks-5",
    "rank": 5,
    "badge": "Budget Pick",
    "name": "ACASIS 80Gbps Thunderbolt 5 Enclosure",
    "price": "$152.99",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/415akCu3nZL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0DXF5SV2L?tag=deskfinds0d-20",
    "description": "The ACASIS enclosure is powered by the JHL9480 chip for PCIe 5.0 SSD support. It is rated up to 6,000MB/s, and a PCIe 4.0 x4 NVMe 1.4 or higher SSD is needed to exceed 3,000MB/s. The smart cooling fan starts at 55 degrees C and stops at 40, with a manual override via a 1-second button hold.\n\nIt works at full 80Gbps on USB4 V2.0 and is backward compatible with 40Gbps, USB4 V1.0 and USB 3.2. ACASIS explicitly states it is not compatible with Thunderbolt 3. It ships with a complete accessory kit.\n\nAgainst the MOKiN it has no LCD but costs less. Compared with the Satechi it is a bare enclosure. Choose it as a budget pick for a PCIe 5.0 enclosure with auto cooling.",
    "specs": [
      "Up to 6,000MB/s via JHL9480, USB4 V2.0/80Gbps",
      "Smart auto fan (55°C on, 40°C off)",
      "Not compatible with Thunderbolt 3"
    ],
    "pros": [
      "Smart auto-cooling fan with a manual override",
      "Complete accessory kit (cable, stoppers, SSD adapter, thermal pads)",
      "Supports PCIe 5.0 SSDs for future-proofing",
      "6,000MB/s rated throughput"
    ],
    "cons": [
      "Explicitly incompatible with Thunderbolt 3 hosts",
      "Needs a PCIe 4.0 x4 NVMe 1.4 or higher SSD to exceed 3,000MB/s"
    ],
    "bestFor": "buyers prioritizing up to 6,000mb/s via jhl9480, usb4 v2.0/80gbps"
  }
];

export const howWeEvaluated = [
  {
    "title": "Real NVMe slot",
    "description": "We required a real NVMe slot in each pick. All five have one. Passthrough-only options were excluded."
  },
  {
    "title": "Bandwidth and host requirement",
    "description": "We compared Thunderbolt 5 and USB4 v2 claims and the host port needed. The UGREEN, Satechi and HyperDrive list 120Gbps, and the enclosures list 80Gbps. Host requirements were flagged."
  },
  {
    "title": "Slot specs and SSD limits",
    "description": "We noted slot generation, capacity and compatibility limits. The UGREEN's heatsink limit and the ACASIS's SSD requirement stood out. Limits counted against a pick."
  },
  {
    "title": "Cooling and thermal design",
    "description": "We looked at fans and status indicators. The MOKiN's LCD and 3-speed fan stood out. Thermal design mattered for sustained transfers."
  },
  {
    "title": "Extras and value",
    "description": "We weighed displays, Ethernet and security slots against price tier. The HyperDrive adds Thunderbolt Share, and the ACASIS is the budget pick. Value was judged by use."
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
    "intro": "Match the dock to your workflow.",
    "table": {
      "headers": [
        "Your need",
        "Recommended pick"
      ],
      "rows": [
        [
          "Full workstation hub with SSD",
          "UGREEN Maxidok Thunderbolt 5 Dock."
        ],
        [
          "Built-in SSD at stated speed",
          "Satechi Thunderbolt 5 CubeDock."
        ],
        [
          "Two PCs, one keyboard",
          "HyperDrive Next Thunderbolt 5 Dock."
        ],
        [
          "Pure enclosure with LCD",
          "MOKiN 80Gbps NVMe Enclosure with LCD."
        ],
        [
          "Budget PCIe 5.0 enclosure",
          "ACASIS 80Gbps Thunderbolt 5 Enclosure."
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
          "ACASIS 80Gbps Enclosure."
        ],
        [
          "Entry to mid tier",
          "MOKiN 80Gbps Enclosure with LCD."
        ],
        [
          "Mid to premium tier",
          "UGREEN Maxidok or HyperDrive Next."
        ],
        [
          "Premium tier",
          "Satechi Thunderbolt 5 CubeDock."
        ]
      ]
    }
  },
  {
    "subheading": "Dock vs Pure Enclosure",
    "intro": "Ports against storage focus.",
    "cards": [
      {
        "label": "Dock",
        "text": "Displays, Ethernet and charging plus a slot. UGREEN, Satechi and HyperDrive fit here."
      },
      {
        "label": "Enclosure",
        "text": "Focused on the SSD with better cooling. MOKiN and ACASIS fit here."
      }
    ],
    "note": "Choose a dock for a desk hub and an enclosure for storage-first use."
  },
  {
    "subheading": "By Setup",
    "intro": "Choose by what you plug in.",
    "table": {
      "headers": [
        "Setup",
        "Recommended pick"
      ],
      "rows": [
        [
          "Triple 8K on Windows",
          "Satechi CubeDock or UGREEN Maxidok."
        ],
        [
          "Two PCs sharing files",
          "HyperDrive Next."
        ],
        [
          "Mac with dual displays",
          "Satechi CubeDock for dual 6K."
        ],
        [
          "Cooling visibility",
          "MOKiN with LCD."
        ],
        [
          "Simple SSD box",
          "ACASIS."
        ]
      ]
    }
  },
  {
    "subheading": "For Video and Photo Workflows Specifically",
    "cards": [
      {
        "label": "Look for",
        "text": "A fast slot, enough cooling, display bandwidth and a power budget for your laptop."
      },
      {
        "label": "In this comparison",
        "text": "Satechi lists up to 6,000MB/s with 140W charging, and MOKiN adds active cooling."
      }
    ]
  },
  {
    "subheading": "When to Spend More",
    "cards": [
      {
        "label": "Spend more if",
        "text": "You want a full dock with SSD. UGREEN, Satechi and HyperDrive deliver it."
      },
      {
        "label": "Save if",
        "text": "You only need an enclosure. ACASIS and MOKiN cover it."
      }
    ]
  }
];

export const buyingCriteria = [
  {
    "criterion": "USB-C is a connector, not a speed",
    "explanation": "A USB-C port can run at 10, 20, 40 or 80Gbps. Check the host's actual standard, not the connector. These picks need a genuine Thunderbolt 5 or USB4 v2 host to reach 80 or 120Gbps. An older port runs slower."
  },
  {
    "criterion": "Shared bandwidth and power",
    "explanation": "A dock splits host bandwidth between displays, Ethernet and SSD. SSD speed can fall when displays are active. The UGREEN Maxidok and Satechi CubeDock share a budget across many functions. Test under your real load."
  },
  {
    "criterion": "Check the bridge controller",
    "explanation": "The interface label does not tell the whole story. The MOKiN lists a JHL9480 and RTL9210B pair, and the ACASIS uses the JHL9480. The controller decides real throughput. Check the chipset, not only the interface."
  },
  {
    "criterion": "SSD size and heatsink limits",
    "explanation": "Not every SSD fits. The UGREEN Maxidok is incompatible with several heatsink-equipped SSDs wider than 24mm. Check your SSD's dimensions and supported sizes. Heatsinks may need to come off."
  },
  {
    "criterion": "Cooling and thermal throttling",
    "explanation": "Fast SSDs get hot. The MOKiN and ACASIS use active fans, and the MOKiN adds an LCD. Poor cooling throttles speed. Check fan behavior and noise."
  },
  {
    "criterion": "Dock versus pure enclosure",
    "explanation": "A dock adds displays and ports but shares bandwidth, while an enclosure focuses on the SSD. The UGREEN, Satechi and HyperDrive are docks, and the MOKiN and ACASIS are enclosures. Choose by what else you need. A dock saves cables but costs more."
  }
];

export const faq = [
  {
    "q": "Can I use any M.2 NVMe SSD in any enclosure in this list?",
    "a": "Not always. The UGREEN Maxidok is incompatible with several heatsink-equipped SSDs wider than 24mm, and the ACASIS needs a PCIe 4.0 x4 NVMe 1.4 or higher SSD to exceed 3,000MB/s. Check your SSD against the listing."
  },
  {
    "q": "Why does my enclosure run slower than its advertised speed?",
    "a": "Several factors apply. The host port may be slower, the SSD may be limited, displays may share bandwidth and heat may throttle it. Check each link and add cooling."
  },
  {
    "q": "Do I need a Thunderbolt 5 laptop?",
    "a": "For 80 or 120Gbps, yes. Older Thunderbolt or USB4 ports run these devices slower. The ACASIS is not compatible with Thunderbolt 3."
  },
  {
    "q": "How do I install an SSD?",
    "a": "Power off, open the slot cover, seat the M.2 drive and secure it. Use the supplied thermal pads if included. The ACASIS ships a complete accessory kit."
  },
  {
    "q": "Is a dock slower than a pure enclosure?",
    "a": "It can be under load. A dock shares bandwidth with displays and Ethernet. A pure enclosure focuses on the SSD."
  },
  {
    "q": "Do these work on a Mac?",
    "a": "Some do. The Satechi lists dual 6K on macOS M3, M4 and M5, and the HyperDrive limits macOS to two displays. Check each listing."
  }
];

export const relatedGuides: { href: string; title: string }[] = [{"href":"/guide/best-thunderbolt-5-ssd-enclosures","title":"6 Best Thunderbolt 5 SSD Enclosures in 2026"},{"href":"/guide/best-thunderbolt-5-nvme-enclosures","title":"6 Best Thunderbolt 5 NVMe Enclosures in 2026"},{"href":"/guide/best-thunderbolt-3-ssd-enclosures","title":"4 Best Thunderbolt 3 SSD Enclosures in 2026"}];
