export const guideSlug = "best-printers-for-homeschooling";
export const guideTitle = "8 Best Printers for Homeschooling in 2026";
export const metaTitle = "Best Printers for Homeschooling in 2026 (Ink-Tank & Budget Picks)";
export const metaDescription = "8 best printers for homeschooling in 2026, from budget inkjets to ink-tank models built for high-volume worksheet printing. Compare cost and durability.";
export const mainKeyword = "printer for homeschool";
export const introParagraphs = [
  "A homeschooling household prints far more than the average home office. Worksheets, answer keys, art projects and reading materials can add up to hundreds of pages a month across even one or two kids, and that volume changes which printer makes sense. A printer built for occasional use can turn into a cartridge-replacement treadmill within a semester.",
  "The eight picks here split into cartridge inkjets, refillable ink tank models and one laser. The Canon PIXMA TS6520, TR4720 and MG3620, HP DeskJet 4355 and Epson Workforce WF-2930 are cartridge models, the Epson EcoTank ET-2400 and HP Smart Tank 5101 are tank printers, and the Brother DCP-L2640DW is the laser. We compared them on running cost, feeders, mobile printing and summer-break ink behavior, using listing details rather than personal use."
];
export const lastUpdated = "2026-07-25";
export const readTime = "10 min";
export const heroImage = "https://m.media-amazon.com/images/I/21U5jLy1DeL._SL500_.jpg";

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
    "id": "canon-pixma-ts6520-color-inkjet",
    "rank": 1,
    "badge": "Best Overall",
    "name": "Canon PIXMA TS6520 Wireless Color Inkjet Printer",
    "price": "$74.00",
    "rating": "New listing",
    "reviews": "Not yet rated",
    "imageUrl": "https://m.media-amazon.com/images/I/21U5jLy1DeL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0FMBTJLX6?tag=deskfinds0d-20",
    "description": "The Canon PIXMA TS6520 is a color inkjet with duplex printing and a built-in copier and scanner. It has a 1.42 inch OLED display, a compact design and a cartridge-based ink system. The display makes it simple for a parent to check status or clear an issue without pulling out a phone app mid-lesson.\n\nDuplex and built-in copy and scan cover the core homeschool workflow of printing worksheets and scanning completed work. As a cartridge inkjet, cost per page will run higher than the ink tank picks once volume climbs. It has no automatic document feeder, and ink can dry out during light summer-break use.\n\nAgainst the HP DeskJet 4355 it adds duplex and a display for a modest step up. Compared with the Epson EcoTank ET-2400 it costs less upfront but more to feed. Choose it for moderate print volume and a simple, low-cost starting printer.",
    "specs": [
      "Color inkjet, duplex printing",
      "Built-in copier and scanner",
      "1.42-inch OLED display",
      "Compact design",
      "Cartridge-based ink system"
    ],
    "pros": [
      "Clear OLED display simplifies daily use",
      "Compact footprint fits a small homeschool desk",
      "Duplex printing built in",
      "Lower upfront price than ink tank options"
    ],
    "cons": [
      "Cartridge ink costs more per page at high volume",
      "No feeder for multi-page scanning",
      "Ink can dry out during summer break"
    ],
    "bestFor": "Homeschools with moderate print volume who want a simple, low-cost starting printer"
  },
  {
    "id": "epson-ecotank-et-2400-supertank",
    "rank": 2,
    "badge": "Best for High-Volume Worksheets",
    "name": "Epson EcoTank ET-2400 Wireless Cartridge-Free Supertank Printer",
    "price": "$189.99",
    "rating": "New listing",
    "reviews": "Not yet rated",
    "imageUrl": "https://m.media-amazon.com/images/I/31TonwUym9L._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0BM9BFLMX?tag=deskfinds0d-20",
    "description": "The Epson EcoTank ET-2400 swaps disposable cartridges for refillable ink tanks. It prints, scans and copies in color over wireless and includes bottled ink refills. It is built for everyday, high-volume printing.\n\nThat change makes sense once a homeschool prints several hundred pages a month across worksheets, coloring pages and reading material. Bottle refills cost a fraction of what the equivalent cartridge volume would cost. The tradeoffs are a higher upfront price than a cartridge inkjet, a larger footprint and no feeder.\n\nAgainst the HP Smart Tank 5101 it costs more but is a more established tank design, and it lacks the two years of bundled ink. Compared with the Canon PIXMA TS6520 it is bulkier but far cheaper per page at real volume. Choose it for one to three kids generating heavy monthly worksheet and color volume.",
    "specs": [
      "Cartridge-free EcoTank refillable ink system",
      "Color print, scan, and copy",
      "Wireless printing",
      "Bottled ink refills included",
      "Built for everyday, high-volume printing"
    ],
    "pros": [
      "Lowest cost per page at real homeschool volume",
      "Handles hundreds of pages without cartridge swaps",
      "Scan and copy included",
      "No mid-print cartridge failures"
    ],
    "cons": [
      "Higher upfront price than a basic cartridge inkjet",
      "Larger footprint due to the ink tanks",
      "No automatic document feeder"
    ],
    "bestFor": "Homeschools with 1-3 kids generating high monthly worksheet and color volume"
  },
  {
    "id": "hp-deskjet-4355-color-inkjet",
    "rank": 3,
    "badge": "Best Budget Pick",
    "name": "HP DeskJet 4355 Wireless All-in-One Color Inkjet Printer",
    "price": "$69.99",
    "rating": "New listing",
    "reviews": "Not yet rated",
    "imageUrl": "https://m.media-amazon.com/images/I/41GcHne8IoL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0GLD9K9LF?tag=deskfinds0d-20",
    "description": "The HP DeskJet 4355 keeps things simple with print, scan and copy in a low-cost package. It includes a three month Instant Ink trial and AI-capable printing features. It is one of the most affordable full all-in-ones in this list.\n\nThe trial softens the early cartridge cost for a new homeschool setup still figuring out its real print volume. Once it ends, standard cartridge economics apply, so families printing more than light to moderate volume will feel the cost. It has no feeder and is not built for sustained high-volume printing.\n\nAgainst the Canon PIXMA TS6520 it has no display and no duplex but costs less. Compared with the Epson EcoTank ET-2400 it is cheaper to buy and dearer to run. Choose it for a budget-conscious start while you learn your real volume.",
    "specs": [
      "Color inkjet all-in-one: print, scan, copy",
      "3-month Instant Ink trial included",
      "Wireless printing",
      "AI-capable printing features",
      "Compact, budget-friendly design"
    ],
    "pros": [
      "Very low upfront price",
      "Instant Ink trial softens early ink costs",
      "Scan and copy included",
      "Simple setup for a first-time homeschool printer"
    ],
    "cons": [
      "Standard cartridge costs return after the trial",
      "Not built for sustained high-volume printing",
      "No automatic document feeder"
    ],
    "bestFor": "Budget-conscious homeschools just starting out and testing their real print volume"
  },
  {
    "id": "canon-pixma-tr4720-white",
    "rank": 4,
    "badge": "Best with Auto Document Feeder",
    "name": "Canon PIXMA TR4720 All-in-One Wireless Printer",
    "price": "$69.99",
    "rating": "New listing",
    "reviews": "Not yet rated",
    "imageUrl": "https://m.media-amazon.com/images/I/31nVDhGd67L._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B09CDXC13T?tag=deskfinds0d-20",
    "description": "The Canon PIXMA TR4720 stands out among the budget picks for including an automatic document feeder. It is a color inkjet all-in-one with mobile printing support, built-in fax and wireless connectivity. The feeder is useful for a parent scanning a stack of completed worksheets or grading records in one pass.\n\nBuilt-in fax is a legacy feature most households will not use, but it does not add meaningful cost. Mobile printing lets a parent send a worksheet from a phone or tablet. The cartridge-based ink costs more at high volume, and it is not built for sustained daily printing.\n\nAgainst the Canon PIXMA TS6520 it adds the feeder but loses the OLED display and duplex. Compared with the Epson Workforce WF-2930 it has fewer features but is simpler. Choose it if you regularly scan stacks of completed work.",
    "specs": [
      "Color inkjet all-in-one with auto document feeder",
      "Mobile printing support",
      "Built-in fax (legacy feature)",
      "Wireless connectivity",
      "Compact home printer design"
    ],
    "pros": [
      "Feeder speeds up scanning multi-page work",
      "Low price for the feature set",
      "Mobile printing from phone or tablet",
      "Simple setup"
    ],
    "cons": [
      "Cartridge ink costs more at high volume",
      "Fax feature is unnecessary for most households",
      "Not built for sustained daily high-volume printing"
    ],
    "bestFor": "Parents who regularly scan stacks of completed worksheets or grading records"
  },
  {
    "id": "epson-workforce-wf-2930-basic-aio",
    "rank": 5,
    "badge": "Best for Fax and Multi-Page Scanning",
    "name": "Epson Workforce WF-2930 Wireless All-in-One Printer",
    "price": "$99.99",
    "rating": "New listing",
    "reviews": "Not yet rated",
    "imageUrl": "https://m.media-amazon.com/images/I/31H9Yu3i01L._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0BDD46HFV?tag=deskfinds0d-20",
    "description": "The Epson Workforce WF-2930 packs a feeder, fax, duplex printing and a 1.4 inch color display into a budget-friendly all-in-one. It is a color inkjet that prints, scans, copies and faxes with automatic 2-sided printing. That is a fuller feature set than most printers in this tier.\n\nDuplex helps cut paper use on longer reading assignments or multi-page lesson packets. Like the other cartridge picks, cost per page runs higher than an ink tank printer once volume climbs. Ink can also dry out over slow weeks like summer break.\n\nAgainst the Canon PIXMA TR4720 it adds duplex and a display along with the feeder and fax. Compared with the Brother DCP-L2640DW it keeps color but costs more per page for text. Choose it for fax and multi-page scanning alongside moderate daily printing.",
    "specs": [
      "Color inkjet all-in-one: print, scan, copy, fax",
      "Automatic document feeder",
      "Automatic 2-sided printing",
      "1.4-inch color display",
      "Cartridge-based ink system"
    ],
    "pros": [
      "Full feature set: feeder, fax, duplex",
      "Duplex saves paper on long assignments",
      "Simple color display for status checks",
      "Compact enough for a shared desk"
    ],
    "cons": [
      "Cartridge ink costs more per page at volume",
      "Not ideal for heavy daily printing",
      "Ink can dry out over slow weeks"
    ],
    "bestFor": "Homeschools that need fax and multi-page scanning alongside moderate daily printing"
  },
  {
    "id": "canon-pixma-mg3620-color-inkjet",
    "rank": 6,
    "badge": "Best for Tablet Printing",
    "name": "Canon PIXMA MG3620 Wireless All-in-One Color Inkjet Printer",
    "price": "$122.99",
    "rating": "New listing",
    "reviews": "Not yet rated",
    "imageUrl": "https://m.media-amazon.com/images/I/31BXOlNqjZL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B010A7TZ76?tag=deskfinds0d-20",
    "description": "The Canon PIXMA MG3620 emphasizes mobile and tablet printing. It is a color inkjet all-in-one that prints, scans and copies over wireless, with no automatic document feeder. It uses a cartridge-based ink system.\n\nThat emphasis is useful for homeschool curricula delivered as PDFs or apps on an iPad. A parent can send a worksheet straight from the tablet a child is already using for lessons. The simple feature set has no fax and no feeder.\n\nAgainst the Canon PIXMA TR4720 it trades the feeder for a tablet-first focus. Compared with the Canon PIXMA TS6520 it has no OLED display or duplex. Choose it for curricula that run mainly through a tablet or iPad.",
    "specs": [
      "Color inkjet all-in-one: print, scan, copy",
      "Mobile and tablet printing emphasis",
      "Wireless connectivity",
      "No automatic document feeder",
      "Cartridge-based ink system"
    ],
    "pros": [
      "Strong tablet and mobile printing support",
      "Simple print, scan, copy feature set",
      "Reliable wireless setup",
      "Works well with iPad-based curricula"
    ],
    "cons": [
      "No feeder for multi-page scans",
      "No fax",
      "Cartridge ink costs more at high volume"
    ],
    "bestFor": "Homeschools running curricula primarily through a tablet or iPad"
  },
  {
    "id": "brother-dcp-l2640dw-mono-laser",
    "rank": 7,
    "badge": "Best for High-Volume Text Worksheets",
    "name": "Brother DCP-L2640DW Wireless Compact Monochrome Laser",
    "price": "$209.99",
    "rating": "New listing",
    "reviews": "Not yet rated",
    "imageUrl": "https://m.media-amazon.com/images/I/41Pb1fcUXbL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0CPLFTPCV?tag=deskfinds0d-20",
    "description": "The Brother DCP-L2640DW is a monochrome laser with automatic duplex printing, copy, scan and wireless and mobile printing. Its footprint is compact for a homeschool desk. For a homeschool leaning on black and white daily worksheets, it brings cost per page down further than even an ink tank printer for pure text.\n\nMath drills, spelling lists and reading comprehension pages are exactly its sweet spot. Toner does not dry out over summer break the way inkjet ink can. The tradeoffs are no color at all and the highest upfront cost in the list.\n\nAgainst the Epson EcoTank ET-2400 it wins on text cost but loses color. Compared with the Canon PIXMA TS6520 it is overkill for light or mostly color printing. Choose it for math or reading heavy curricula with high-volume black and white worksheets.",
    "specs": [
      "Monochrome laser engine",
      "Automatic duplex (2-sided) printing",
      "Copy and scan built in",
      "Wireless and mobile printing",
      "Compact footprint for a homeschool desk"
    ],
    "pros": [
      "Lowest cost per page for black and white worksheets",
      "Toner survives summer break without drying out",
      "Duplex saves paper automatically",
      "Built to last multiple school years"
    ],
    "cons": [
      "No color output at all",
      "Highest upfront cost in this list",
      "Overkill for light or mostly color printing"
    ],
    "bestFor": "Math-heavy or reading-heavy curricula with high-volume black-and-white daily worksheets"
  },
  {
    "id": "hp-smart-tank-5101-refillable",
    "rank": 8,
    "badge": "Best Value Ink Tank",
    "name": "HP Smart Tank 5101 Wireless All-in-One Refillable Printer",
    "price": "$169.89",
    "rating": "New listing",
    "reviews": "Not yet rated",
    "imageUrl": "https://m.media-amazon.com/images/I/41xOh51IRUL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0BL466Y41?tag=deskfinds0d-20",
    "description": "The HP Smart Tank 5101 brings ink tank economics to a lower price than the Epson EcoTank ET-2400. It includes two years of ink and prints, scans and copies over wireless. Its footprint is compact versus larger tank models.\n\nThe two years of included ink is a meaningful head start for a homeschool budgeting print costs over a school year or more. Wireless runs on 2.4GHz only, so check that against your router, since some newer routers default to 5GHz. It has no feeder and no automatic duplex listed.\n\nAgainst the EcoTank ET-2400 it saves upfront and bundles ink, but it lacks some of the Epson's polish. Compared with the Canon PIXMA TS6520 it has no display or duplex but costs far less to run. Choose it for tank savings on a tighter upfront budget.",
    "specs": [
      "Refillable ink tank system with 2 years of ink included",
      "Print, scan, and copy",
      "Wireless printing (2.4GHz only)",
      "Compact footprint versus larger ink-tank models",
      "No automatic document feeder"
    ],
    "pros": [
      "Two years of included ink covers a budget cycle",
      "Ink tank economics for high-volume printing",
      "More compact than some tank models",
      "Lower upfront price than the EcoTank ET-2400"
    ],
    "cons": [
      "2.4GHz-only wireless can complicate setup",
      "No automatic document feeder",
      "No automatic duplex printing listed"
    ],
    "bestFor": "Homeschools wanting ink-tank savings on a tighter upfront budget"
  }
];

export interface HowWeEvaluatedItem {
  title: string;
  description: string;
}

export const howWeEvaluated : HowWeEvaluatedItem[] = [
  {
    "title": "Volume and cost per page",
    "description": "We compared each printer's ink system against homeschool volume. Tank and laser models came out ahead, and the cartridge models lost points at high volume. The Epson EcoTank ET-2400 and Brother DCP-L2640DW scored best."
  },
  {
    "title": "Idle ink and summer break",
    "description": "We looked at how each system holds up through slow weeks. Toner and tanks scored higher than small cartridges. The Canon PIXMA TS6520 lost points for drying risk."
  },
  {
    "title": "Feeder and scanning",
    "description": "We checked for feeders and scan features. The Canon PIXMA TR4720 and Epson Workforce WF-2930 earned credit for scanning stacks. Printers without feeders scored lower for grading records."
  },
  {
    "title": "Mobile and tablet printing",
    "description": "We checked tablet and phone printing support. The Canon PIXMA MG3620 earned credit for iPad-based curricula. Wireless limits like the HP Smart Tank 5101's 2.4GHz were noted."
  },
  {
    "title": "Footprint and desk fit",
    "description": "We noted compact bodies against bulky tank printers. The Canon PIXMA TS6520 is small, while the Epson EcoTank ET-2400 takes more room. A printer that fits a shared homeschool desk scored higher."
  }
];

export const buyingCriteria : BuyingCriterion[] = [
  {
    "criterion": "Monthly page volume",
    "explanation": "Homeschools can print hundreds of pages a month, far more than a typical home office. Volume decides whether a cartridge printer or a tank printer makes sense. The Epson EcoTank ET-2400 and HP Smart Tank 5101 suit heavy volume, and the Canon PIXMA TS6520 suits moderate loads. Track a month of printing before you buy."
  },
  {
    "criterion": "Cost per page by ink system",
    "explanation": "Cartridge inkjets cost less to buy and more to feed. Ink tank models such as the Epson EcoTank ET-2400 have a much lower cost per page. A laser like the Brother DCP-L2640DW is the cheapest for black and white worksheets. Match the system to your color mix."
  },
  {
    "criterion": "Summer-break ink drying",
    "explanation": "Cartridge ink can dry out during slow weeks like summer break. Toner in the Brother DCP-L2640DW does not dry, and tank ink is more forgiving. Print a page now and then to keep cartridge printers healthy. This matters more for homeschools with seasonal schedules."
  },
  {
    "criterion": "Feeder for grading and records",
    "explanation": "A feeder scans stacks of completed worksheets in one pass. The Canon PIXMA TR4720 and Epson Workforce WF-2930 both include one. Without it, you place each page by hand. Decide how often you scan stacks."
  },
  {
    "criterion": "Tablet and mobile printing",
    "explanation": "Many curricula arrive as PDFs on an iPad. The Canon PIXMA MG3620 emphasizes tablet printing, and the TR4720 supports mobile printing. Confirm your device works with the printer's app. A quick test avoids frustration."
  },
  {
    "criterion": "Duplex and paper cost",
    "explanation": "Duplex saves paper on longer assignments. The Canon PIXMA TS6520, Epson Workforce WF-2930 and Brother DCP-L2640DW all include it. Over a school year, that cuts the paper bill. Check that duplex is automatic, not manual."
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
    "subheading": "By Print Volume",
    "intro": "Match the printer to your homeschool load.",
    "table": {
      "headers": [
        "Your volume",
        "Recommended pick"
      ],
      "rows": [
        [
          "Moderate, simple needs",
          "Canon PIXMA TS6520."
        ],
        [
          "High worksheet and color volume",
          "Epson EcoTank ET-2400."
        ],
        [
          "Heavy black and white text",
          "Brother DCP-L2640DW."
        ],
        [
          "Starting out, unsure of volume",
          "HP DeskJet 4355."
        ],
        [
          "Tank savings on a tighter budget",
          "HP Smart Tank 5101."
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
          "HP DeskJet 4355 or Canon PIXMA TR4720."
        ],
        [
          "Entry to mid tier",
          "Epson Workforce WF-2930 or Canon PIXMA MG3620."
        ],
        [
          "Mid tier",
          "Canon PIXMA TS6520 or HP Smart Tank 5101."
        ],
        [
          "Premium tier",
          "Epson EcoTank ET-2400 or Brother DCP-L2640DW."
        ]
      ]
    }
  },
  {
    "subheading": "Ink Tank vs Cartridge",
    "intro": "Upfront cost against running cost.",
    "cards": [
      {
        "label": "Ink tank",
        "text": "Low cost per page and no cartridge swaps. Epson EcoTank ET-2400 and HP Smart Tank 5101 suit heavy volume but are bulkier."
      },
      {
        "label": "Cartridge",
        "text": "Cheaper to buy, dearer to feed, and ink can dry in summer. Canon PIXMA TS6520, TR4720, MG3620, HP DeskJet 4355 and Epson Workforce WF-2930 fit light use."
      }
    ],
    "note": "Choose a tank model for heavy volume and a cartridge model for light use."
  },
  {
    "subheading": "By Scanning and Device Needs",
    "intro": "Choose by how you handle completed work and lessons.",
    "table": {
      "headers": [
        "Need",
        "Recommended pick"
      ],
      "rows": [
        [
          "Scan stacks of work",
          "Canon PIXMA TR4720 or Epson Workforce WF-2930."
        ],
        [
          "Print from an iPad",
          "Canon PIXMA MG3620."
        ],
        [
          "Clear display for status",
          "Canon PIXMA TS6520."
        ],
        [
          "Fax and feeder",
          "Epson Workforce WF-2930."
        ],
        [
          "No scanning, cheapest text",
          "Brother DCP-L2640DW."
        ]
      ]
    }
  },
  {
    "subheading": "For Worksheets and Reading Packets Specifically",
    "cards": [
      {
        "label": "Look for",
        "text": "Duplex printing, a low cost per page and ink that survives summer break. Check the tray holds a few hundred sheets."
      },
      {
        "label": "In this comparison",
        "text": "Brother DCP-L2640DW covers black and white packets cheaply, and Epson EcoTank ET-2400 covers color worksheets."
      }
    ]
  },
  {
    "subheading": "When to Spend More",
    "cards": [
      {
        "label": "Spend more if",
        "text": "You print several hundred pages a month. Epson EcoTank ET-2400 and Brother DCP-L2640DW cost more upfront but less to run."
      },
      {
        "label": "Save if",
        "text": "You print lightly. HP DeskJet 4355 and Canon PIXMA TR4720 cover basics at the low end."
      }
    ]
  }
];

export const faq : FaqItem[] = [
  {
    "q": "Is an ink tank printer worth it for homeschooling?",
    "a": "If you print several hundred pages a month, yes. The Epson EcoTank ET-2400 and HP Smart Tank 5101 cost less per page than cartridge printers. For light printing, a cartridge model such as the Canon PIXMA TS6520 is cheaper to start."
  },
  {
    "q": "What mistake do homeschool parents make buying a printer?",
    "a": "Choosing by sticker price without checking volume. A cheap cartridge printer can cost more over a school year than a tank model. Estimate pages per month first."
  },
  {
    "q": "Is the Brother laser better than an EcoTank for worksheets?",
    "a": "For black and white text, yes. The Brother DCP-L2640DW has the lowest cost per page and no drying risk. For color worksheets, the Epson EcoTank ET-2400 is the better pick."
  },
  {
    "q": "How do I print from an iPad?",
    "a": "Connect the printer to Wi-Fi, then use AirPrint or the maker's app on the iPad. The Canon PIXMA MG3620 emphasizes tablet printing. Print a test page to confirm."
  },
  {
    "q": "How do I care for a printer during summer break?",
    "a": "Print a page every week or two so ink keeps flowing, and keep the printer on a stable power cycle. Toner in the Brother DCP-L2640DW needs no special care. Cartridge models are most at risk."
  },
  {
    "q": "Do I need a feeder?",
    "a": "Only if you scan stacks of work. The Canon PIXMA TR4720 and Epson Workforce WF-2930 have one. If you scan a page now and then, a flatbed is fine."
  }
];

export const relatedGuides: { href: string; title: string }[] = [
  { href: "/guide/best-printers-for-teachers", title: "Best Printers for Teachers (2026)" },
  { href: "/guide/best-printers-for-small-businesses", title: "Best Printers for Small Businesses (2026)" },
  { href: "/guide/best-easy-to-use-printers", title: "Best Easy-to-Use Printers (2026)" },
  { href: "/guide/best-small-printer-stands", title: "Best Small Printer Stands (2026)" }
];
