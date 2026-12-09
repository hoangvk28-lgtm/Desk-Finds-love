export const guideSlug = "best-mini-itx-pc-cases";
export const guideTitle = "Best Mini-ITX PC Cases (2026)";
export const metaTitle = "Best Mini-ITX PC Cases for Small Desks";
export const metaDescription = "Five small-form-factor cases from 4.3 to 26.3 liters, compared on listed dimensions, GPU room, cooler height and power supply type for a compact desk build.";
export const mainKeyword = "mini itx pc case";
export const introParagraphs = [
  "A mini-ITX build lets you put a real computer on a desk that could never take a tower, but the case is where the fun turns into arithmetic. Every millimeter of GPU length, cooler height and power supply depth has to fit inside a shell that may be smaller than a shoebox, and the box rarely forgives a wrong guess.",
  "These five cases cover a wide range, from a 4.3-liter aluminum shell that takes a 1U power supply to a 26.3-liter case that still takes a 415mm graphics card. Their listings are generous with dimensions, which is exactly what a small-desk buyer needs, so we lean on those figures throughout.",
  "We did not build in any of them, so nothing here is a thermal or noise measurement. We evaluated the stated sizes, supported parts and layout, and we flag the gaps you should check against your own components before you buy."
];
export const lastUpdated = "2026-12-09";
export const readTime = "12 min";
export const heroImage = "https://m.media-amazon.com/images/I/41vYlU+GgNL._SL500_.jpg";

export interface GuideProduct {
  id: string; rank: number; badge: string; name: string; price: string; rating: number | null; reviews: number | null;
  imageUrl: string; amazonUrl: string; description: string; specs: string[]; pros: string[]; cons: string[]; bestFor: string;
}

export const products: GuideProduct[] = [
  {
    "id": "best-mini-itx-pc-cases-1",
    "rank": 1,
    "badge": "Best Overall",
    "name": "Lian Li A4-H2O Mini-ITX Case",
    "price": "$154.99",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/41vYlU+GgNL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0GD7DFWCX?tag=deskfinds0d-20",
    "description": "The A4-H2O is an update to the well-known DAN A4-SFX, made with its designer, and the update adds support for a 240mm all-in-one liquid cooler. At 11 liters it is described as one of the smallest cases that still takes a triple-slot graphics card, which it does by using a sandwich layout: the GPU sits behind the motherboard and connects over a PCIe 5.0 riser cable. The listing says the included riser is 240mm long and delivers up to 32Gb/s.\n\nThat layout is the reason it works on a small desk and also the reason it asks more of the builder. You need an SFX power supply, a motherboard that is mini-ITX, and patience with the riser cable. The aluminum exterior with SPCC steel inside and mesh panels on the bottom, sides and top is aimed at airflow, and the case comes in black or silver. The listing does not state a cooler height limit or GPU length, so check the maker's page before choosing parts.\n\nNext to the 4.3-liter JOYJOM it is much larger but also takes full-size graphics cards, and next to the 26.3-liter A3-mATX it is less than half the volume. It is the best balance here of size and capability for someone ready to plan a build.",
    "specs": [
      "11-liter case",
      "Triple-slot GPU support",
      "240mm AIO support",
      "SFX power supply layout",
      "PCIe 5.0 riser, 240mm"
    ],
    "pros": [
      "11 liters with triple-slot GPU support",
      "Supports a 240mm all-in-one cooler",
      "Includes a 240mm PCIe 5.0 riser cable",
      "Aluminum shell with mesh vents on four sides"
    ],
    "cons": [
      "Needs an SFX power supply",
      "Sandwich layout is harder to build in",
      "Cooler height limit is not listed"
    ],
    "bestFor": "Compact desk builds that still need a triple-slot graphics card."
  },
  {
    "id": "best-mini-itx-pc-cases-2",
    "rank": 2,
    "badge": "Best for Big GPUs",
    "name": "Lian Li A3-mATX Case (Wood Black)",
    "price": "$89.99",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/41iqyvN33GL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0DFS88R2L?tag=deskfinds0d-20",
    "description": "The A3-mATX is the largest case here at 26.3 liters, and it takes a different approach from the tiny shells: it keeps a conventional layout and builds in room. The listing says it holds mATX and ITX boards with four expansion slots, graphics cards up to 415mm, a 360mm radiator and up to ten 120mm fans. It is also the only case in this group that accepts an ordinary ATX power supply as well as SFX and SFX-L, installed at the front or the side.\n\nFor a small desk it is still compact for what it can hold, and it comes with a walnut wood front panel and steel mesh side and top panels. The tradeoff is footprint, since 26.3 liters will not slide into a shelf the way a 4.3-liter shell will. Also note that no fans are included, so factor that into a build.\n\nAgainst the A4-H2O it is more than twice the volume, but it removes the riser cable and special power supply, which makes building easier and cheaper to plan. If you want a quiet, simple build with a long graphics card and are not squeezed for room, this is the sensible pick.",
    "specs": [
      "26.3-liter case",
      "mATX and ITX boards",
      "GPUs up to 415mm",
      "Supports 360mm radiator",
      "ATX, SFX and SFX-L PSU"
    ],
    "pros": [
      "Supports GPUs up to 415mm long",
      "Accepts ATX, SFX and SFX-L power supplies",
      "Fits a 360mm radiator and ten 120mm fans",
      "Walnut wood front panel with steel mesh"
    ],
    "cons": [
      "26.3 liters is the biggest in this group",
      "No fans are included",
      "Also takes mATX, so it is not ITX-only"
    ],
    "bestFor": "Builders who want a long GPU and a standard power supply."
  },
  {
    "id": "best-mini-itx-pc-cases-3",
    "rank": 3,
    "badge": "Smallest Case",
    "name": "JOYJOM Aluminum Mini-ITX Case with PCIe 3.0 Riser",
    "price": "$67.99",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/41dIB4HyxZL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0BLXY7S4Y?tag=deskfinds0d-20",
    "description": "This is the smallest case on the list, and the listing gives the tightest figures. At 4.3 liters it measures 18.4 by 10.4 by 22.3 centimeters, made of 2.0mm aluminum alloy. It takes a standard 17 by 17 centimeter ITX motherboard, a FLEX 1U power supply, two 2.5-inch SSDs under 9mm thick and a graphics card of up to 17 by 10 by 4 centimeters, connected with the PCIe 3.0 riser cable that is included.\n\nEvery number is a hard limit. The CPU cooler must be under 36mm, so you are limited to a low-profile cooler, and the 1U power supply is a specialist part. The graphics card allowance is a single-slot-style size, so a full gaming card is out. The package contains only the case, the riser and screws, so everything else is your own purchase.\n\nCompared with the RGEEK T40 it is smaller still but limits the cooler to under 36mm against that case's 70mm. It suits a quiet, low-power machine that must vanish into a corner of a desk, and it is a poor choice for a first-time builder who wants room to maneuver.",
    "specs": [
      "4.3-liter case",
      "18.4 x 10.4 x 22.3 cm",
      "Flex 1U power supply",
      "Cooler under 36mm",
      "PCIe 3.0 riser, 18.5cm"
    ],
    "pros": [
      "Only 4.3 liters in aluminum alloy",
      "Exact size and part limits are listed",
      "PCIe 3.0 riser cable is included",
      "Holds two 2.5-inch SSDs"
    ],
    "cons": [
      "Cooler must be under 36mm",
      "Needs a FLEX 1U power supply",
      "Case, riser and screws only"
    ],
    "bestFor": "Experienced builders making a tiny low-profile desk PC."
  },
  {
    "id": "best-mini-itx-pc-cases-4",
    "rank": 4,
    "badge": "Best Carry Handle",
    "name": "RGEEK Metalfish T40 Mini-ITX Case",
    "price": "$59.99",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/41LgPwaAKVL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0GVMSNY3J?tag=deskfinds0d-20",
    "description": "The Metalfish T40 pairs a stated size of 212 by 137 by 260 millimeters with a detachable top carry handle, which makes it the one for LAN trips or for moving a PC between desk and shelf. It supports SFX and SFX-L power supplies and allows a CPU cooler up to 70mm tall, which is twice the clearance of the JOYJOM and enough for a modest low-profile air cooler. The steel body is 1.0 to 1.2mm thick with a mesh front panel and dust filters on the top and bottom.\n\nGraphics card room is the catch. The listing allows a card up to 206 by 150 by 46 millimeters, and it says a 20cm double-reverse PCIe riser cable is required and not included. So budget for the riser, and note that the card must be a short, two-slot design. Front I/O is modest at one USB 3.0, one USB 2.0 and audio jacks, and there are drive bays for storage.\n\nBeside the A4-H2O it is far less capable on GPUs and cooling, but it is easier to carry and cheaper in complexity than that sandwich design. It is a sensible small case for a short GPU or no GPU at all.",
    "specs": [
      "212 x 137 x 260mm",
      "SFX and SFX-L power supply",
      "70mm CPU cooler limit",
      "206mm GPU with riser",
      "Top carry handle"
    ],
    "pros": [
      "Detachable carry handle on top",
      "Takes SFX or SFX-L power supplies",
      "Cooler clearance of 70mm is listed",
      "Dust filters on top and bottom"
    ],
    "cons": [
      "GPU needs a riser that is not included",
      "Limited to cards of 206mm length",
      "Front ports are only USB 3.0 and USB 2.0"
    ],
    "bestFor": "Portable small builds with SFX power and a short graphics card."
  },
  {
    "id": "best-mini-itx-pc-cases-5",
    "rank": 5,
    "badge": "Best for Shelves",
    "name": "T.F.SKYWIND D32R Mini-ITX Case",
    "price": "$41.99",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/41BoD0FdnsL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0F7LMZV5P?tag=deskfinds0d-20",
    "description": "The D32R is built around a home theater idea: the listing says it can stand upright or lie flat, and its stated size of 205 by 89 by 228 millimeters lets it slip onto a bookshelf or beside a TV. It is made from 0.8mm SPCC steel with circular mesh vent panels and an ARGB front. It accepts only mini-ITX boards of 170 by 170 millimeters and a flex power supply of 150 by 80 by 40 millimeters.\n\nThat is a very restrictive recipe. The listing does not mention a graphics card allowance or a cooler height, which suggests it is a low-power HTPC or media machine rather than a gaming build. Confirm cooler clearance and whether any discrete GPU fits before choosing parts, and do not count on the RGB lighting reaching a standard header without checking the 3-pin connection it describes.\n\nCompared with the JOYJOM it is a little larger but is the only one aimed at a living room shelf, while the RGEEK offers more stated cooler and GPU room. Choose it for a quiet media or office PC that has to disappear next to other equipment.",
    "specs": [
      "205 x 89 x 228mm as listed",
      "170 x 170mm boards only",
      "Flex PSU 150 x 80 x 40mm",
      "ARGB front panel",
      "Stands or lies flat"
    ],
    "pros": [
      "Stands upright or lies flat",
      "Size is stated as 205 x 89 x 228mm",
      "Circular mesh vents on the panels",
      "Flex power supply size is listed"
    ],
    "cons": [
      "No GPU or cooler limits are listed",
      "Only a flex power supply fits",
      "Lighting needs a 3-pin header or adapter"
    ],
    "bestFor": "Media or office PCs that live on a shelf or beside a TV."
  }
];

export interface BuyingCriterion { criterion: string; explanation: string; }
export const buyingCriteria: BuyingCriterion[] = [
  {
    "criterion": "Case volume and real footprint",
    "explanation": "Volume in liters is the quick way to compare small cases, but your desk cares about width, depth and height. The JOYJOM lists 4.3 liters at 18.4 by 10.4 by 22.3 centimeters, the Lian Li A4-H2O is 11 liters, and the Lian Li A3-mATX is 26.3 liters. A larger case buys easier builds but takes more desk, so draw the footprint on paper before ordering. Check which side holds the vents too, since a case pushed against a wall can choke itself."
  },
  {
    "criterion": "Graphics card clearance",
    "explanation": "Graphics cards are the part most likely to blow a small build, and cases express the limit in several ways: length in millimeters, slot width, or a riser layout. The A3-mATX allows cards up to 415mm, the A4-H2O supports a triple-slot card on a riser behind the motherboard, and the RGEEK T40 allows only 206 by 150 by 46 millimeters with a riser that is not included. Measure your card, including thickness, and leave a few millimeters of spare room. Remember that cases using a riser may need a separate cable of a given length, so read that line of the listing twice."
  },
  {
    "criterion": "CPU cooler height",
    "explanation": "Cooler height is the number most builders overlook, and tower coolers of 150mm or more simply do not fit in these shells. Among these picks the JOYJOM caps the cooler at under 36mm, the RGEEK T40 at 70mm, and the A4-H2O and A3-mATX are designed around 240mm and 360mm liquid coolers. Pick the case before the cooler, or the other way round, but never assume. A low-profile cooler also runs louder under load, so matching your processor's heat output to the case matters."
  },
  {
    "criterion": "Power supply format",
    "explanation": "Most small cases cannot take a standard ATX power supply and need SFX, SFX-L or even a smaller flex format. The A3-mATX accepts ATX, SFX and SFX-L, the RGEEK T40 accepts SFX and SFX-L, the A4-H2O uses an SFX layout, the JOYJOM needs a FLEX 1U unit of 15 by 4 by 8 centimeters, and the D32R takes a flex supply of 150 by 80 by 40 millimeters. Smaller formats cost more per watt and limit your wattage, so check what your graphics card requires. Add a margin of headroom on top of that figure, because a power supply running near its limit is noisier."
  },
  {
    "criterion": "Airflow and vent layout",
    "explanation": "Small cases run hot when airflow is poor, and the vent layout tells you how the maker planned to cool the parts. The A4-H2O lists mesh on the bottom, sides and top, the A3-mATX uses steel mesh side and top panels, and the RGEEK T40 has a mesh front with top and bottom dust filters. Dust filters matter on a desk near carpet or pets because they keep fins clean. Leave a few centimeters of clear space around any mesh panel."
  },
  {
    "criterion": "Build difficulty and included parts",
    "explanation": "A case that arrives as an empty box with a riser cable is very different from a larger case with room to reach. The JOYJOM includes only the case, a PCIe 3.0 riser and screws, the RGEEK needs a riser you buy separately, and the A3-mATX includes no fans. A small tight build can take an evening longer than you expect. Count the extras, such as a riser, SFX power supply and fans, before you decide the case is the cheaper route."
  }
];

export interface HowWeEvaluatedItem { title: string; description: string; }
export const howWeEvaluated: HowWeEvaluatedItem[] = [
  {
    "title": "Stated dimensions",
    "description": "We began with the size numbers each listing publishes, because a small-desk builder needs to know the real footprint. Four of the five give a size or volume, and the JOYJOM and RGEEK give full millimeter figures. We favored listings that state limits rather than only marketing language."
  },
  {
    "title": "Part clearance",
    "description": "We lined up the stated limits for GPU length, cooler height and power supply type, since those three decide whether a build fits. The A3-mATX leads on GPU length at 415mm, the RGEEK leads small cases on cooler height at 70mm, and the A4-H2O leads on mixing a triple-slot GPU with a 240mm cooler."
  },
  {
    "title": "Build effort",
    "description": "We noted how much extra you must buy or plan around, such as risers, special power supplies and fans. The A3-mATX is the most conventional to build, while the sandwich layout of the A4-H2O and the 1U supply for the JOYJOM ask more of the builder."
  },
  {
    "title": "Airflow design",
    "description": "We looked at mesh placement and filters as described, without claiming measured temperatures. Cases with mesh on several sides and listed filters scored better than those that mention vents only in passing. The D32R lists circular mesh vents but gives no clearance data."
  },
  {
    "title": "Desk and room placement",
    "description": "We considered where each case lives: on a desk, on a shelf or carried to another room. The RGEEK handle suits moving around and the D32R suits a TV shelf, while the A4-H2O fits a desk corner. This is a judgment from listed sizes and layouts, not a hands-on build."
  }
];

export interface HowToChooseSection { subheading: string; intro?: string; table?: { headers: string[]; rows: string[][] }; cards?: { label: string; text: string }[]; note?: string; }
export const howToChoose: HowToChooseSection[] = [
  {
    "subheading": "By Where It Will Sit",
    "intro": "Start from the spot you have in mind.",
    "table": {
      "headers": [
        "Location",
        "Pick",
        "Why"
      ],
      "rows": [
        [
          "Desk corner with a strong GPU",
          "Lian Li A4-H2O Mini-ITX Case",
          "11 liters with triple-slot GPU and 240mm AIO"
        ],
        [
          "Beside the monitor, long GPU, simple build",
          "Lian Li A3-mATX Case (Wood Black)",
          "415mm GPU room and ATX power supplies"
        ],
        [
          "Hidden in a tiny gap",
          "JOYJOM Aluminum Mini-ITX Case with PCIe 3.0 Riser",
          "4.3 liters at 18.4 x 10.4 x 22.3 cm"
        ],
        [
          "Moved between rooms",
          "RGEEK Metalfish T40 Mini-ITX Case",
          "Detachable carry handle"
        ],
        [
          "TV shelf or bookshelf",
          "T.F.SKYWIND D32R Mini-ITX Case",
          "Stands upright or lies flat"
        ]
      ]
    }
  },
  {
    "subheading": "By Budget",
    "intro": "Tiers are relative inside this group, and the extras change the total.",
    "table": {
      "headers": [
        "Tier",
        "Pick",
        "Extras to plan for"
      ],
      "rows": [
        [
          "Entry",
          "T.F.SKYWIND D32R Mini-ITX Case",
          "A flex power supply and your own cooler check"
        ],
        [
          "Entry",
          "JOYJOM Aluminum Mini-ITX Case with PCIe 3.0 Riser",
          "A FLEX 1U supply and a cooler under 36mm"
        ],
        [
          "Mid",
          "RGEEK Metalfish T40 Mini-ITX Case",
          "An SFX supply and a separate riser"
        ],
        [
          "Premium",
          "Lian Li A4-H2O Mini-ITX Case",
          "An SFX supply and a 240mm AIO"
        ],
        [
          "Premium",
          "Lian Li A3-mATX Case (Wood Black)",
          "Fans, since none are included"
        ]
      ]
    }
  },
  {
    "subheading": "Sandwich Layout vs Conventional Layout",
    "intro": "The GPU position changes how big the case must be.",
    "cards": [
      {
        "label": "Sandwich layout",
        "text": "The Lian Li A4-H2O puts the graphics card behind the motherboard on a riser, which lets it take a triple-slot card in 11 liters. The JOYJOM and RGEEK also use risers for their graphics cards. You trade easy building for a smaller shell."
      },
      {
        "label": "Conventional layout",
        "text": "The Lian Li A3-mATX and the GAMDIAS style micro towers mount the card directly on the board, which is simpler and allows a 415mm card, but the case is 26.3 liters. Choose the sandwich side if volume rules, and the conventional side if ease and card size rule."
      }
    ],
    "note": "A riser adds one more part that can fail, so buy a quality cable."
  },
  {
    "subheading": "Power Supply Format",
    "intro": "The power supply type narrows your options fast.",
    "table": {
      "headers": [
        "If you have or want",
        "Pick",
        "Reason"
      ],
      "rows": [
        [
          "A standard ATX supply",
          "Lian Li A3-mATX Case (Wood Black)",
          "Accepts ATX, SFX and SFX-L"
        ],
        [
          "An SFX or SFX-L supply",
          "RGEEK Metalfish T40 Mini-ITX Case",
          "Supports SFX and SFX-L"
        ],
        [
          "An SFX supply with a big GPU",
          "Lian Li A4-H2O Mini-ITX Case",
          "SFX sandwich layout"
        ],
        [
          "A FLEX 1U supply",
          "JOYJOM Aluminum Mini-ITX Case with PCIe 3.0 Riser",
          "Designed for 15 x 4 x 8 cm"
        ],
        [
          "A flex supply for a media PC",
          "T.F.SKYWIND D32R Mini-ITX Case",
          "Takes 150 x 80 x 40mm"
        ]
      ]
    }
  },
  {
    "subheading": "For a Quiet Home Office PC Specifically",
    "intro": "A quiet small PC is mostly about heat output and cooler room.",
    "cards": [
      {
        "label": "Look for",
        "text": "Enough cooler height for a larger, slower fan, mesh vents with dust filters, and a case roomy enough that the parts are not touching. Lower-wattage processors suit the smallest shells."
      },
      {
        "label": "In this comparison",
        "text": "The RGEEK Metalfish T40 Mini-ITX Case lists 70mm of cooler clearance and top and bottom dust filters, and the Lian Li A3-mATX Case (Wood Black) has room for large fans. The JOYJOM Aluminum Mini-ITX Case with PCIe 3.0 Riser limits you to under 36mm, so it suits only low-power parts."
      }
    ],
    "note": "We make no noise claims, since none of these listings give decibel figures."
  },
  {
    "subheading": "When to Spend More",
    "intro": "Spend on the case that removes your biggest constraint.",
    "table": {
      "headers": [
        "Spend more if",
        "Save if"
      ],
      "rows": [
        [
          "You want a real GPU and liquid cooling in a small box, choose the Lian Li A4-H2O Mini-ITX Case",
          "You only need basic computing, choose the T.F.SKYWIND D32R Mini-ITX Case"
        ],
        [
          "You want an easy build with a long card, choose the Lian Li A3-mATX Case (Wood Black)",
          "You can live with a short card and a riser, choose the RGEEK Metalfish T40 Mini-ITX Case"
        ],
        [
          "You need the smallest footprint, choose the JOYJOM Aluminum Mini-ITX Case with PCIe 3.0 Riser",
          "Space is not tight, so skip the 1U supply and take the RGEEK"
        ]
      ]
    },
    "note": "Parts that fit are worth more than a case that looks right."
  }
];

export interface FaqItem { q: string; a: string; }
export const faq: FaqItem[] = [
  {
    "q": "Which of these cases takes the longest graphics card?",
    "a": "The Lian Li A3-mATX lists GPUs up to 415mm, which is the longest in this group. The A4-H2O supports a triple-slot card on a riser but the listing does not give a length. The RGEEK T40 allows 206 by 150 by 46 millimeters and needs a separate riser."
  },
  {
    "q": "Do I need an SFX power supply?",
    "a": "For most of these, yes. The RGEEK T40 takes SFX or SFX-L and the A4-H2O uses an SFX layout. The A3-mATX accepts ATX as well, the JOYJOM needs a FLEX 1U unit, and the D32R takes a flex supply. Check wattage against your graphics card before ordering."
  },
  {
    "q": "Why does cooler height matter so much?",
    "a": "A cooler that is too tall cannot be closed in by the side panel, and many small cases have little vertical room. The JOYJOM allows under 36mm and the RGEEK T40 allows 70mm. A common tower cooler is far taller, so choose the cooler with the case in mind."
  },
  {
    "q": "How do I install a riser cable?",
    "a": "Mount the graphics card in its bracket, then connect the riser from the motherboard slot to the card, leaving the cable in a gentle curve without sharp bends. Fit the riser before you close the case, because the cable is stiff and awkward to move later. The A4-H2O includes a 240mm PCIe 5.0 riser, and the RGEEK T40 does not include one."
  },
  {
    "q": "How should I maintain a mesh case on a desk?",
    "a": "Clean the dust filters every month or two and blow out the fins with short bursts of air. Keep the mesh panels clear of papers and walls so air can move. The RGEEK T40 lists top and bottom filters, and the A3-mATX uses steel mesh panels you can wipe."
  },
  {
    "q": "Is the A4-H2O really better than the larger A3-mATX?",
    "a": "It depends on the constraint. The A4-H2O is 11 liters against 26.3 liters, so it saves a lot of desk, but it needs a riser and an SFX power supply. The A3-mATX is simpler and allows a 415mm card. Choose by desk space and by how much building effort you want."
  }
];

export const relatedGuides = [
  {
    "href": "/guide/best-10-inch-rack-mounts-for-mini-pcs",
    "title": "Best 10-Inch Rack Mounts for Mini PCs"
  },
  {
    "href": "/guide/best-barebones-mini-pcs",
    "title": "Best Barebones Mini PCs"
  },
  {
    "href": "/guide/best-mini-pc-mounts",
    "title": "Best Mini PC Mounts"
  },
  {
    "href": "/guide/best-mini-pc-cooling-stands",
    "title": "Best Mini PC Cooling Stands"
  },
  {
    "href": "/guide/best-cpu-stands-for-gaming-pcs",
    "title": "Best CPU Stands for Gaming PCs"
  }
];
