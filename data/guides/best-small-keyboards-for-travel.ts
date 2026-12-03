export const guideSlug = "best-small-keyboards-for-travel";
export const guideTitle = "7 Best Small Keyboards for Travel in 2026";
export const metaTitle = "Best Small Keyboards for Travel (2026)";
export const metaDescription = "Seven travel keyboards compared on folded size, weight, hinge durability, touchpad support and how many devices each one can switch between.";
export const mainKeyword = "best small keyboard for travel";
export const introParagraphs = [
  "A travel keyboard is judged on two measurements that have nothing to do with typing: how small it gets when folded, and how flat it lies when opened on a surface that is not a desk. An airline tray table is roughly eleven inches deep, a cafe table wobbles, and a hotel bed is not a desk at all, which is why one maker here states openly that its board works best on a desk rather than a lap.",
  "The seven picks below split into three honest camps: two fold boards that shrink to pocket size, a tri fold that keeps a full numpad, and ultra slim boards that do not fold at all but are thin enough not to need to. We weighted folded dimensions, stated weight in ounces, hinge life where the maker publishes it, whether a touchpad removes the need to pack a mouse, and how many devices the board holds before you start re-pairing in a departure lounge.",
];
export const lastUpdated = "2026-12-03";
export const readTime = "10 min";
export const heroImage = "https://m.media-amazon.com/images/I/41XuBClCsWL._SL500_.jpg";

export interface GuideProduct {
  id: string; rank: number; badge: string; name: string; price: string; rating: number | null; reviews: number | null;
  imageUrl: string; amazonUrl: string; description: string; specs: string[]; pros: string[]; cons: string[]; bestFor: string;
}

export const products: GuideProduct[] = [
  {
    "id": "best-small-keyboards-for-travel-1",
    "rank": 1,
    "badge": "Best Overall",
    "name": "ProtoArc XK04 Foldable Compact Keyboard",
    "price": "$34.99",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/41XuBClCsWL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0D9PT9884?tag=deskfinds0d-20",
    "description": "The XK04 is a two fold board at 7.8 ounces that opens to 10.76 by 4.07 inches, which is the figure that matters because it fits an airline tray with room left for a phone. The keycaps are 0.55 inches, so the keys are close to full pitch rather than the cramped grid most pocket boards use, and a PU leather cover is bonded on so the keyboard is protected without packing a separate case.\n\nIt beats the cheaper folding boards below on connectivity and standby. Bluetooth 5.1 holds three devices with dedicated switching keys rather than a single pairing, and ProtoArc rates auto sleep standby at 150 days, so the board is awake when you are. Against the XKM01 just below, it gives up the numpad and the bundled mouse but weighs a fraction as much and costs less than half.\n\nBest for a traveller who types on a phone and a tablet as well as a laptop and wants one board that lives in a bag permanently. The caveat is that a two fold board has a hinge seam running down the middle of the key field, which takes a few sessions to stop noticing.",
    "specs": [
      "7.8 oz, two fold design",
      "10.76 by 4.07 inches unfolded",
      "Bluetooth 5.1, 3 devices"
    ],
    "pros": [
      "Fits an airline tray with room to spare",
      "Switches three devices on dedicated keys",
      "Leather cover built in, no separate case needed",
      "Standby rated at 150 days between charges"
    ],
    "cons": [
      "Hinge seam runs through the key field",
      "No numpad and no touchpad"
    ],
    "bestFor": "A permanent bag keyboard for phone, tablet and laptop"
  },
  {
    "id": "best-small-keyboards-for-travel-2",
    "rank": 2,
    "badge": "Best Full-Size Travel Kit",
    "name": "ProtoArc XKM01 Full-Size Foldable Keyboard Mouse Combo",
    "price": "$79.99",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/41E2LZyUlkL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0BTNMVJ43?tag=deskfinds0d-20",
    "description": "This is the only pick here that refuses to compromise on layout: 105 keys including a real numpad, achieved with a tri fold rather than a two fold. The kit is the point. A hard case stores the keyboard, a slim mouse and a foldable stand for tablets from 4 to 11 inches, so one zipped box becomes a working desk in a hotel room. ProtoArc tests the internal aluminium hinges past 100,000 folds, which is the only published hinge figure in this guide.\n\nAgainst the XK04 above, you are paying roughly double for the numpad, the mouse and the case, and carrying noticeably more. The mouse itself is specified properly rather than thrown in, with 1000, 1600 and 2400 DPI steps and 25dB switches for quiet clicking in a shared space. The listing is also honest that the board rests flat and is best used on a desk rather than a lap or sofa.\n\nBest for someone who works full days away from the office and enters numbers, where a numpad and a real mouse stop being luxuries. The caveat is bulk and price, both the highest here, and the keyboard is not backlit.",
    "specs": [
      "105 keys with numpad, tri fold",
      "Hinges tested past 100,000 folds",
      "Hard case, mouse and tablet stand"
    ],
    "pros": [
      "Only travel board here with a real numpad",
      "Hinge life is actually published, unlike rivals",
      "Mouse and tablet stand included in a hard case",
      "Quiet 25dB mouse switches for shared rooms"
    ],
    "cons": [
      "Heaviest and priciest pick in this guide",
      "No backlight for dim hotel rooms",
      "Maker advises against lap use"
    ],
    "bestFor": "Full working days away with spreadsheets to fill in"
  },
  {
    "id": "best-small-keyboards-for-travel-3",
    "rank": 3,
    "badge": "Best with Built-in Touchpad",
    "name": "DOGAIN Mini Wireless Keyboard with Touchpad",
    "price": "$35.99",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/41o1x5itHvL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0HBJJ37DV?tag=deskfinds0d-20",
    "description": "The DOGAIN is the pick for travellers who want to stop packing a mouse. It measures 7.6 by 3.3 by 0.8 inches at 9.9 ounces, folds to pocket size, and carries a large precision touchpad alongside a full F1 to F12 row, which is unusual on a board this small. A detail the listing gets right is a touchpad lock: hold Fn for two seconds and tap Escape, which stops the cursor jumping when your palm brushes it on a cramped tray.\n\nAgainst the Samsers board below, it adds a second Bluetooth device slot with Fn plus 1 and Fn plus 2 switching, an integrated leather cover and an adjustable kickstand, and a battery rated past 80 hours of use. Against the XK04 at the top, it trades three device switching and near full size keycaps for the touchpad, so the choice is really whether you would rather carry a mouse or accept smaller keys.\n\nBest for working from a phone or a folding phone where there is nowhere to put a mouse at all. The caveat is the key pitch: at 7.6 inches wide the keys are genuinely small, so this is a board for messages and edits rather than writing all day.",
    "specs": [
      "7.6 by 3.3 by 0.8 inches, 9.9 oz",
      "Touchpad with Fn lock, F1 to F12 row",
      "Over 80 hours per charge, 2 devices"
    ],
    "pros": [
      "Touchpad locks out so your palm cannot nudge it",
      "Keeps a full function row despite the size",
      "Leather cover and kickstand are built in",
      "Replaces a mouse entirely in a bag"
    ],
    "cons": [
      "Keys are genuinely cramped at this width",
      "Holds two devices rather than three"
    ],
    "bestFor": "Typing on a phone or folding phone with no room for a mouse"
  },
  {
    "id": "best-small-keyboards-for-travel-4",
    "rank": 4,
    "badge": "Best Foldable with Phone Stand",
    "name": "Samsers Foldable Bluetooth Keyboard with Touchpad",
    "price": "$29.69",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/41Nwa29rUIL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0CJ2ZKPSY?tag=deskfinds0d-20",
    "description": "The Samsers gets closer to full size keys than the DOGAIN while keeping a multi touch trackpad, and it builds in a phone stand so the device you are typing on has somewhere to sit. The shell is ABS and polycarbonate in a matte finish chosen to resist the scuffs a bag inflicts, and it charges over USB-C with a stable range quoted at 10 metres.\n\nIt ranks below the DOGAIN because it pairs to one device at a time, so moving between a phone and a laptop means re-pairing rather than pressing a key. What it gives back is a wider key field for the same folded convenience, which is the better trade if you write paragraphs rather than replies. Both boards share one important limitation worth reading twice: the touchpad needs iOS 13.4 or Android 3.0 and above, so it simply will not work on older tablets.\n\nBest for a traveller who writes at length on one device and wants a stand and a trackpad in the same object. The caveat is that single device pairing gets irritating fast if you genuinely switch screens through the day.",
    "specs": [
      "Foldable with phone stand holder",
      "Multi touch trackpad, USB-C",
      "Single device pairing, 10 m range"
    ],
    "pros": [
      "Wider key field than most pocket folding boards",
      "Phone stand built into the body",
      "Matte ABS and polycarbonate shell resists scuffs",
      "Trackpad removes the need for a travel mouse"
    ],
    "cons": [
      "Pairs to one device, so switching means re-pairing",
      "Touchpad needs iOS 13.4 or Android 3.0 or newer"
    ],
    "bestFor": "Writing at length on a single tablet or phone"
  },
  {
    "id": "best-small-keyboards-for-travel-5",
    "rank": 5,
    "badge": "Best Budget Foldable with Touchpad",
    "name": "Foldable Bluetooth Keyboard with Touchpad, Pocket-Size",
    "price": "$22.99",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/41ElBAtCg7L._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0D9V8YFMN?tag=deskfinds0d-20",
    "description": "This is the cheapest way here to get folding and a touchpad in the same board. It folds to palm size for a pocket or bag, the touchpad supports multi touch so it genuinely works as a mouse, and the rechargeable lithium cell is quoted at two months from a two hour charge with auto sleep after ten idle minutes.\n\nThe gap to the Samsers above is brand substance rather than features on paper: there is no named stand, no specified shell material and no stated weight or folded dimensions, which makes it harder to judge before it arrives. It carries the same touchpad platform requirement of iOS 13.4 or Android 3.0 and above, stated just as bluntly in its own listing.\n\nBest for an occasional trip where a folding keyboard with a cursor is wanted but not worth thirty five dollars. The caveat is the thin specification sheet, so treat the unpublished dimensions as the risk you are accepting for the lower price.",
    "specs": [
      "Folds to palm size",
      "Multi touch touchpad",
      "About two months per charge"
    ],
    "pros": [
      "Cheapest folding board here with a working touchpad",
      "Two months per charge from a two hour top up",
      "Auto sleep after ten idle minutes",
      "Covers iOS, Android, Windows and Linux"
    ],
    "cons": [
      "No published weight or folded dimensions",
      "Touchpad needs iOS 13.4 or Android 3.0 or newer"
    ],
    "bestFor": "An occasional trip that does not justify a premium board"
  },
  {
    "id": "best-small-keyboards-for-travel-6",
    "rank": 6,
    "badge": "Best Pocket Foldable",
    "name": "Ubxxziy Z1 Foldable Bluetooth Keyboard",
    "price": "$15.99",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/41LXv4jmS0L._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0FW45JCGZ?tag=deskfinds0d-20",
    "description": "At 5.93 ounces the Z1 is the lightest board in this guide, and it is the one that genuinely disappears into a jacket pocket rather than just a backpack. Despite the price it holds three Bluetooth channels with a 33 foot range, charges fully in about two hours over the included Type-C cable, and sleeps after 60 seconds of inactivity to stretch the small 150mAh cell.\n\nCompared with the touchpad boards above it has no cursor control at all, so a mouse or a touchscreen has to cover that. Compared with the XK04 at the top it is less than half the price and lighter, but the 150mAh battery is a fraction of what the pricier boards carry, which is why the standby story here is auto sleep rather than a long standby claim. The UV printed legends are a nicer touch than the price suggests.\n\nBest for a light packer who wants a real keyboard for a phone without noticing the weight. The caveat is that small battery: this is a board to charge alongside your phone rather than one to forget about for months.",
    "specs": [
      "5.93 oz, lightest pick here",
      "Triple Bluetooth channels, 33 ft",
      "150mAh cell, 2 hour full charge"
    ],
    "pros": [
      "Light enough to carry in a jacket pocket",
      "Three Bluetooth channels at a budget price",
      "Full charge in roughly two hours",
      "Sleeps after a minute to protect the small cell"
    ],
    "cons": [
      "No touchpad, so a mouse is still needed",
      "Smallest battery capacity in this guide"
    ],
    "bestFor": "The lightest possible real keyboard for a phone"
  },
  {
    "id": "best-small-keyboards-for-travel-7",
    "rank": 7,
    "badge": "Best Non-Folding Slim",
    "name": "Xukinroy Ultra-Slim Portable Bluetooth Keyboard",
    "price": "$10.99",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/41DqCDrq-eS._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B088ZQNNX5?tag=deskfinds0d-20",
    "description": "This board does not fold, and for some travellers that is the feature rather than the flaw. At 9.84 by 5.9 by 0.24 inches and 180 grams it is thin enough to slide down the back of a laptop sleeve, and because there is no hinge there is no seam under your fingers and nothing mechanical to wear out. The keys use a scissor structure with square chocolate caps, which is the same mechanism laptops use and the reason it types quietly.\n\nIt sits last because of what it leaves out rather than any defect: single device pairing, no touchpad and no case. Where it beats every folding board here is battery behaviour, with over 20 days of use from a charge against the two month figure the budget folding board claims at a much larger size, and the absence of a hinge means it will still be flat in three years.\n\nBest for a tablet user who wants the cheapest quiet keyboard that survives a bag and types like a laptop. The caveat is the footprint: it is slim, not small, so it needs a surface roughly the depth of a tray table to sit on properly.",
    "specs": [
      "9.84 by 5.9 by 0.24 inches, 180 g",
      "Scissor switch chocolate keycaps",
      "Over 20 days per charge"
    ],
    "pros": [
      "No hinge, so no seam and nothing to wear out",
      "Quiet scissor keys like a laptop keyboard",
      "Cheapest pick in this comparison",
      "Thin enough to slide into a laptop sleeve"
    ],
    "cons": [
      "Does not fold, so it needs tray depth",
      "Single device pairing and no touchpad"
    ],
    "bestFor": "A tablet user who wants quiet laptop style keys for little money"
  }
];

export interface BuyingCriterion { criterion: string; explanation: string; }
export const buyingCriteria: BuyingCriterion[] = [
  {
    "criterion": "Unfolded width against a tray table",
    "explanation": "The number almost every buyer checks is folded size, but the one that decides whether you can actually work is unfolded width. An economy airline tray is roughly eleven inches deep and narrower than a laptop at the hinge, and a cafe table shared with a cup gives you less. The boards here range from 7.6 inches to a full 105 key tri fold, and one maker publishes 10.76 by 4.07 inches precisely because that fits a tray with a phone beside it. Find the unfolded dimensions in the specification list rather than the headline, and if a listing only gives folded size, treat the unfolded figure as unknown rather than assuming it is small."
  },
  {
    "criterion": "Key pitch, not just key count",
    "explanation": "Pitch is the centre to centre distance between keycaps, and it is what makes a small board either usable or exhausting. A full size keyboard sits at about 0.75 inches; one pick here publishes 0.55 inch keycaps and reads as near full size, while a board only 7.6 inches wide has to compress much further whatever its key count says. Compressed pitch is fine for replies and edits and genuinely tiring for long documents. Listings rarely state pitch directly, so divide the unfolded width by the number of keys in the longest row, or look at the product photo and check whether the keycaps have visible gaps between them rather than butting together."
  },
  {
    "criterion": "Hinge life on a folding board",
    "explanation": "On a board you fold twice a day, the hinge is the part that ends the keyboard's life, and almost no maker publishes a figure for it. One pick here states internal aluminium hinges tested past 100,000 folds, which at four folds a day is well over fifty years, and that transparency is rare enough to be a buying signal in itself. A two fold board has one hinge through the middle of the key field and a tri fold has two, so more folds means a smaller packed size and more mechanical risk. Look for the words aluminium or metal hinge in the build description, and treat a folding board that describes no hinge material as using plastic."
  },
  {
    "criterion": "Whether the touchpad works on your device at all",
    "explanation": "A touchpad removes a mouse from your bag, which on a tray table is the difference between working and not. The catch is a platform floor that two listings here state outright: the touchpad requires iOS 13.4 or newer and Android 3.0 or newer, because those releases added pointer support to the operating system. On an older iPad the keyboard will still type perfectly and the touchpad will do nothing at all. Check your tablet's software version before buying, and if you are shopping for a touchpad board, also look for a touchpad lock shortcut, since one pick here uses Fn held for two seconds plus Escape to stop palm contact moving the cursor."
  },
  {
    "criterion": "Battery capacity against standby claims",
    "explanation": "Travel boards quote two different and easily confused numbers: hours of active use, and standby days before the board needs waking. Capacity is what connects them, and the spread here is wide, from a 150mAh cell to boards claiming 150 days of standby. A small cell with aggressive auto sleep, such as the board that sleeps after 60 seconds idle, can still last a trip because a keyboard draws almost nothing while asleep. What a small cell cannot do is survive months in a bag unused. If the keyboard lives in luggage between trips, prioritise the published standby figure in days; if it is used daily, the mAh capacity and charge time matter more."
  }
];

export interface HowWeEvaluatedItem { title: string; description: string; }
export const howWeEvaluated: HowWeEvaluatedItem[] = [
  {
    "title": "Packed and unfolded dimensions",
    "description": "We took published measurements in inches for both states where makers give them, and scored a board down when only folded size was stated, since unfolded width is what decides whether it fits a tray table."
  },
  {
    "title": "Stated weight in a bag",
    "description": "Weight was read in ounces as published, from 5.93 ounces up to a full tri fold kit with a hard case, and treated as a real constraint rather than a specification detail."
  },
  {
    "title": "Mechanical durability of the fold",
    "description": "Hinge material and any published fold count were credited directly, and non folding slim boards were credited for having no hinge to fail at all rather than penalised for not folding."
  },
  {
    "title": "Whether a mouse still has to be packed",
    "description": "Boards with a working multi touch touchpad were scored on that basis, including the platform version floor the listings state, since a touchpad that will not run on your tablet is not a feature."
  },
  {
    "title": "Device switching away from a desk",
    "description": "We credited dedicated switching keys over key combinations and both over single device pairing, because re-pairing in a departure lounge or a meeting is the friction travellers actually report."
  }
];

export interface HowToChooseSection { subheading: string; intro?: string; table?: { headers: string[]; rows: string[][] }; cards?: { label: string; text: string }[]; note?: string; }
export const howToChoose: HowToChooseSection[] = [
  {
    "subheading": "By How You Travel",
    "intro": "The trip shape decides the board more than the device does, so start here.",
    "table": {
      "headers": ["Your trip", "Recommended pick"],
      "rows": [
        ["Full working days in hotels, numbers to enter", "ProtoArc XKM01, 105 keys with a numpad and mouse"],
        ["Daily commute, bag always packed", "ProtoArc XK04, 7.8 oz with three device switching"],
        ["Working from a phone, no desk at all", "DOGAIN Mini Wireless Keyboard with Touchpad"],
        ["Light packing above everything", "Ubxxziy Z1, the 5.93 oz pick here"],
        ["Occasional trips, tablet only", "Xukinroy Ultra-Slim Portable Bluetooth Keyboard"]
      ]
    }
  },
  {
    "subheading": "By Budget",
    "intro": "The tiers here buy different things entirely, from a bare slim board to a complete portable office.",
    "table": {
      "headers": ["Price range", "Recommended pick", "What the money buys"],
      "rows": [
        ["Under $15", "Xukinroy Ultra-Slim Portable Bluetooth Keyboard", "Quiet scissor keys and no hinge to fail"],
        ["$15 to $20", "Ubxxziy Z1 Foldable Bluetooth Keyboard", "The lightest fold here plus three Bluetooth channels"],
        ["$20 to $25", "Foldable Bluetooth Keyboard with Touchpad", "Folding and a working touchpad together"],
        ["$25 to $30", "Samsers Foldable Bluetooth Keyboard with Touchpad", "A wider key field, trackpad and phone stand"],
        ["$30 to $40", "ProtoArc XK04 or DOGAIN Mini", "Three device switching, or a touchpad with a lock"],
        ["Over $75", "ProtoArc XKM01", "A numpad, a specified mouse, a stand and a hard case"]
      ]
    }
  },
  {
    "subheading": "Folding vs Ultra Slim",
    "intro": "Every board here answers portability one of two ways, and the right answer depends on your bag rather than your typing.",
    "cards": [
      {
        "label": "Folding",
        "text": "A hinge lets the board halve or third its footprint, so it fits a pocket or a small bag pouch, and the tradeoff is a seam running through the key field plus a mechanical part that wears. More folds means smaller packed size and more hinges. In this roundup that covers the ProtoArc XK04, the ProtoArc XKM01, the DOGAIN Mini, the Samsers board and the Ubxxziy Z1, so most of the guide."
      },
      {
        "label": "Ultra slim, no fold",
        "text": "The board stays one piece and gets portable by being thin instead, around a quarter of an inch, which means no seam under your fingers and nothing to break. It will not shrink for a pocket, so it needs a laptop sleeve or a bag with a flat section. Here that is the Xukinroy Ultra-Slim Portable Bluetooth Keyboard, the only non folding pick in the guide."
      }
    ],
    "note": "Most buyers should default to the folding ProtoArc XK04, and choose the non folding Xukinroy only if the board will ride in a laptop sleeve and you dislike hinge seams."
  },
  {
    "subheading": "By Whether You Can Pack a Mouse",
    "intro": "A separate decision from size: how the cursor gets controlled when there is no room beside the keyboard.",
    "table": {
      "headers": ["Your situation", "Recommended pick"],
      "rows": [
        ["No flat space beside the keyboard at all", "DOGAIN Mini, touchpad with an Fn lock"],
        ["Want a trackpad and a wider key field", "Samsers Foldable Bluetooth Keyboard with Touchpad"],
        ["Want a trackpad for the lowest spend", "Foldable Bluetooth Keyboard with Touchpad"],
        ["Happy to pack a proper mouse", "ProtoArc XKM01, which includes a specified one"],
        ["Tablet touchscreen covers the cursor", "ProtoArc XK04 or Ubxxziy Z1, both touchpad free"]
      ]
    }
  },
  {
    "subheading": "For Typing on an Airline Tray Specifically",
    "intro": "The hardest surface a travel keyboard faces, and the one that separates these picks fastest.",
    "cards": [
      {
        "label": "Look for",
        "text": "An unfolded width that leaves room for your device, published rather than guessed, plus a board that rests genuinely flat so it does not rock when the tray flexes. A touchpad lock matters here more than anywhere, because a cramped tray puts your palms directly over the pad. A kickstand or integrated stand saves you propping a phone against the seat back."
      },
      {
        "label": "In this comparison",
        "text": "The ProtoArc XK04 publishes 10.76 by 4.07 inches unfolded, which fits a tray with a phone alongside. The DOGAIN Mini is narrower again at 7.6 inches and adds the touchpad lock plus a kickstand, which makes it the better tray board if you accept the smaller keys. The ProtoArc XKM01 is explicitly recommended for desks rather than laps, so it is the wrong pick for seat back work."
      }
    ]
  },
  {
    "subheading": "When to Spend More",
    "cards": [
      {
        "label": "Spend more if",
        "text": "You work away from a desk for whole days rather than minutes. The ProtoArc XKM01 is the only pick that keeps a numpad and ships a specified mouse and stand, which pays off for spreadsheet work in hotels, and it is the only board here with a published hinge life. Stepping up to the ProtoArc XK04 from the budget folds also buys three device switching and near full size 0.55 inch keycaps, both of which you feel every session."
          },
      {
        "label": "Save if",
        "text": "The keyboard is for replies, notes and the occasional document on a tablet. The Xukinroy Ultra-Slim types on quiet scissor keys for the least money here and has no hinge to fail, and the Ubxxziy Z1 adds folding and three Bluetooth channels for a little more. Neither device switching depth nor a numpad changes anything if the board comes out twice a trip."
      }
    ]
  }
];

export interface FaqItem { q: string; a: string; }
export const faq: FaqItem[] = [
  {
    "q": "Do folding travel keyboards feel worse to type on?",
    "a": "The fold itself is not the problem; the seam and the key pitch are. A two fold board puts a hinge line through the middle of the key field, which most people stop noticing within a few sessions, and a tri fold adds a second one. What genuinely changes the feel is width: a board compressed to 7.6 inches has to shrink the gaps between keys, while one that opens to 10.76 inches with 0.55 inch keycaps types close to a laptop. Compare unfolded widths rather than worrying about the hinge."
  },
  {
    "q": "Will the touchpad work on my iPad?",
    "a": "Only on iPadOS 13.4 or newer, and the same floor applies to Android at version 3.0 or newer, because those releases added system level pointer support. Two listings in this guide state that requirement outright. On an older tablet the keyboard will type normally and the touchpad will simply do nothing, with no error to explain why. Check your tablet's software version in its settings before buying a touchpad board such as the DOGAIN Mini or the Samsers."
  },
  {
    "q": "What is the most common mistake buying a travel keyboard?",
    "a": "Choosing on folded size alone. Folded dimensions decide whether it fits your bag, which is the easy constraint; unfolded width decides whether you can work on a tray table or a cafe table, which is the one that matters daily. The second mistake is forgetting the mouse: three picks here include a touchpad and two do not, and discovering you have nowhere to put a mouse once you are already in a seat is a problem you cannot solve mid flight."
  },
  {
    "q": "Is Bluetooth or a 2.4 GHz dongle better for travel?",
    "a": "Bluetooth, for almost everyone, because it needs no USB port and tablets and phones have no spare ports to give. The exception is a travel setup that includes a laptop with ports, where a dongle avoids pairing entirely and is more reliable in crowded radio environments such as airports. One pick here, the ProtoArc XKM01, offers both and switches between three devices across 2.4 GHz and Bluetooth, which is the belt and braces answer if you carry a mix of hardware."
  },
  {
    "q": "How do I keep a travel keyboard charged on a long trip?",
    "a": "Standardise on USB-C so the keyboard shares your phone cable, which every rechargeable pick here does. Then read the right number for your pattern: boards quoting long standby, such as the 150 day figure on the ProtoArc XK04, can sit in luggage between trips, while a small cell like the 150mAh in the Ubxxziy Z1 wants charging alongside your phone. Aggressive auto sleep helps either way, and the Z1 sleeps after only 60 idle seconds."
  },
  {
    "q": "Can I use these keyboards on a bed or sofa rather than a desk?",
    "a": "Some, but not all, and one maker says so plainly. The ProtoArc XKM01 listing advises using it on a desk rather than a lap or sofa, because a tri fold board needs a flat surface to stay rigid across both hinges. Smaller two fold boards and the non folding Xukinroy cope better with a soft surface since they flex less across their width, and a board with a kickstand such as the DOGAIN Mini at least keeps the screen upright. For regular sofa use, a lap desk under the keyboard solves it properly."
  }
];

export const relatedGuides = [
  { "href": "/guide/best-small-keyboards", "title": "Best Small Keyboards" },
  { "href": "/guide/best-portable-ergonomic-keyboards", "title": "Best Portable Ergonomic Keyboards" },
  { "href": "/guide/best-small-wireless-keyboards", "title": "Best Small Wireless Keyboards" },
  { "href": "/guide/best-small-keyboards-under-50", "title": "Best Small Keyboards Under $50" },
  { "href": "/guide/best-small-power-strips-for-travel-and-desks", "title": "Best Small Power Strips for Travel" }
];
