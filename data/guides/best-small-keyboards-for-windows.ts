export const guideSlug = "best-small-keyboards-for-windows";
export const guideTitle = "7 Best Small Keyboards for Windows in 2026";
export const metaTitle = "Best Small Keyboards for Windows (2026)";
export const metaDescription = "Seven compact Windows keyboards compared on connection type, device switching, battery life and whether the layout keeps a numpad or arrow keys.";
export const mainKeyword = "best small keyboard for windows";
export const introParagraphs = [
  "Almost every compact keyboard sold today is a multi platform board with a Windows mode, not a Windows keyboard. That distinction decides real things: which Fn keys do anything, whether the top row sends media commands or nothing at all, and whether the board remembers your layout when you switch back from a tablet.",
  "The seven boards below were chosen for how well they behave on a Windows desktop or laptop specifically. We looked at whether the connection suits a tower with no Bluetooth radio, how many devices the board can hold at once, how long it runs between batteries or charges, and which key blocks survived the shrink, because a compact board that dropped the numpad is a different tool for spreadsheet work than one that kept it.",
];
export const lastUpdated = "2026-12-03";
export const readTime = "10 min";
export const heroImage = "https://m.media-amazon.com/images/I/31Mp-Xd6XHL._SL500_.jpg";

export interface GuideProduct {
  id: string; rank: number; badge: string; name: string; price: string; rating: number | null; reviews: number | null;
  imageUrl: string; amazonUrl: string; description: string; specs: string[]; pros: string[]; cons: string[]; bestFor: string;
}

export const products: GuideProduct[] = [
  {
    "id": "best-small-keyboards-for-windows-1",
    "rank": 1,
    "badge": "Best Overall",
    "name": "Logitech Pebble Keys 2 K380s Bluetooth Keyboard",
    "price": "$28.49",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/31Mp-Xd6XHL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0BT4DP7SC?tag=deskfinds0d-20",
    "description": "The K380s holds three Bluetooth devices at once with dedicated Easy-Switch buttons, covers Windows alongside macOS, iPadOS and ChromeOS, and runs on a battery Logitech rates at three years. The ten Fn keys are customisable through the Logi Options plus app, which is the part that matters on Windows: you can point them at search, screen capture or the emoji menu rather than accepting whatever the factory chose.\n\nAgainst the K480 just below it, this board is far slimmer and lighter but gives up the integrated tablet cradle and the switching dial. Against the Microsoft Designer Compact further down, it costs less and switches devices with physical buttons rather than a key combination, which is quicker when you move between a work laptop and a desktop several times a day.\n\nBest for a Windows user who also types on a phone or tablet and wants one small board for all of them. The caveat is that remapping those Fn keys needs the Logitech app installed, so a locked down work machine may leave you with the defaults.",
    "specs": [
      "3 device Easy-Switch buttons",
      "3 year battery life claim",
      "10 customisable Fn keys"
    ],
    "pros": [
      "Switches between three devices with one button press",
      "Scooped keys give a laptop like typing feel",
      "Fn keys remap through Logi Options plus",
      "Quiet enough for a shared office"
    ],
    "cons": [
      "Remapping needs Logitech software installed",
      "No numpad, so heavy number entry suffers"
    ],
    "bestFor": "One small board across a Windows PC, phone and tablet"
  },
  {
    "id": "best-small-keyboards-for-windows-2",
    "rank": 2,
    "badge": "Best with Device Cradle",
    "name": "Logitech K480 Wireless Multi-Device Keyboard",
    "price": "$29.99",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/41fFi14g0VL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B00MUTWLW4?tag=deskfinds0d-20",
    "description": "The K480 solves a specific small desk problem: where the phone goes while you type. A channel moulded across the top holds a phone or tablet up to 0.4 inches thick and 10 inches wide at a readable angle, and a physical dial on the left switches typing between three paired Bluetooth devices. Logitech rates the two preinstalled AAA cells at up to 24 months and calls the body spill resistant.\n\nCompared with the slimmer K380s above, this is the thicker and heavier board, and the cradle is why. That extra bulk buys you a monitor substitute: on a desk too shallow for a second screen, propping a tablet in the cradle gives you somewhere to park a reference document. The dial is also easier to find by touch than buttons are.\n\nBest for a shallow desk where a phone or tablet needs to stand up next to the keyboard. The caveat is thickness, so this is not the board to slide into a laptop bag, and the cradle only fits devices under 0.4 inches thick, which rules out some tablets in chunky cases.",
    "specs": [
      "Integrated phone and tablet cradle",
      "Easy-Switch dial, 3 devices",
      "Up to 24 month AAA battery life"
    ],
    "pros": [
      "Cradle holds a phone or tablet while you type",
      "Switching dial is easy to find by touch",
      "Spill resistant body for a desk with drinks",
      "Batteries come preinstalled and last around two years"
    ],
    "cons": [
      "Thick and heavy for a compact board",
      "Cradle fits devices under 0.4 inches thick only"
    ],
    "bestFor": "Shallow desks that need a tablet propped beside the keys"
  },
  {
    "id": "best-small-keyboards-for-windows-3",
    "rank": 3,
    "badge": "Best for Windows Shortcuts",
    "name": "Microsoft Designer Compact Keyboard",
    "price": "$33.83",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/41mF3L1GA6S._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B08J8BLRZF?tag=deskfinds0d-20",
    "description": "This is the one board here built by the company that makes the operating system, and it shows in the key choices rather than the shape. There is a dedicated expressive input key that opens the emoji and symbol picker directly, the kind of shortcut that on other boards requires a Windows key combination you have to remember. It pairs with up to three Bluetooth devices and uses a low profile design with key spacing tuned for fast typing.\n\nIt sits below the two Logitech picks because device switching happens through a key combination rather than a dedicated button or dial, and because the specification sheet is thinner on battery figures than Logitech's. What it offers in exchange is first party Windows behaviour with nothing to install, which matters on a managed work machine where you cannot add a configuration app.\n\nBest for a Windows only desk, especially a work computer that blocks third party software. The caveat is that there is no numpad and no cradle, so it is the plainest board of the top three in features.",
    "specs": [
      "Dedicated expressive input key",
      "Pairs with up to 3 devices",
      "Low profile compact layout"
    ],
    "pros": [
      "Emoji and symbol picker on its own key",
      "First party Windows behaviour with nothing to install",
      "Low profile body suits a slim desk setup",
      "Holds three Bluetooth devices at once"
    ],
    "cons": [
      "Device switching needs a key combination",
      "Battery life is not clearly published"
    ],
    "bestFor": "A managed Windows machine that blocks extra software"
  },
  {
    "id": "best-small-keyboards-for-windows-4",
    "rank": 4,
    "badge": "Best Keyboard and Mouse Combo",
    "name": "Logitech MK250 Bluetooth Keyboard and Mouse Combo",
    "price": "$29.99",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/31WcNEJA2vL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0F36RKWDH?tag=deskfinds0d-20",
    "description": "The MK250 is the only pick here that keeps a numpad, and it still counts as compact because Logitech tightened the gaps rather than removing key blocks. You get the numpad, the arrow cluster and the F key row, which makes it the one board in this guide genuinely suited to spreadsheet work. It is Bluetooth only, with no dongle, and ships with a small ambidextrous M196 mouse.\n\nAgainst the K380s at the top, you trade slimness and device switching for a full key complement plus a mouse in the box. Logitech quotes 12 month keyboard battery life here against the three year figure on the K380s, which is the real cost of driving two devices from one purchase. The keys are deep profile rather than low profile, and there are tilt legs.\n\nBest for someone setting up a small Windows desk from nothing who needs both a keyboard and a mouse and enters numbers regularly. The caveat is the Bluetooth only connection: a desktop tower without a Bluetooth radio cannot use this at all without adding an adapter.",
    "specs": [
      "Keeps numpad, arrows and F row",
      "Bluetooth only, no dongle",
      "12 month keyboard battery life"
    ],
    "pros": [
      "Only pick here that keeps a real numpad",
      "Mouse included, so one purchase finishes the desk",
      "Spill resistant with adjustable tilt legs",
      "Deep profile keys for people who dislike flat boards"
    ],
    "cons": [
      "Bluetooth only, useless on a tower without a radio",
      "Shorter battery life than the single keyboards here",
      "Mouse buttons are not customisable"
    ],
    "bestFor": "Building a small Windows desk from scratch with numbers to enter"
  },
  {
    "id": "best-small-keyboards-for-windows-5",
    "rank": 5,
    "badge": "Best Rechargeable with Cradle",
    "name": "Arteck Wireless Bluetooth Keyboard with Built-in Cradle",
    "price": "$35.99",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/51dRWBkB3PL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B08BL9RSRJ?tag=deskfinds0d-20",
    "description": "This Arteck pairs the same cradle idea as the Logitech K480 with a rechargeable lithium battery instead of AAA cells, rated at six months per charge and topped up over USB-C. It holds three devices and switches between them with a single key press, and Arteck describes the body as heavy duty specifically so the board does not slide when a tablet is standing in the cradle.\n\nThe comparison that matters is against the K480 above. The Arteck removes the chore of buying AAA batteries and charges from the same cable as your phone, but the K480's cells last roughly four times longer between interventions and it comes from a brand with a wider service network. Arteck does back it with a 24 month warranty, which is longer than several picks here publish.\n\nBest for a buyer who refuses to own disposable batteries but still wants a tablet stand built into the keyboard. The caveat is the price, the highest in this guide, for a board without a numpad or brand name software support.",
    "specs": [
      "Rechargeable, 6 months per charge",
      "Built-in tablet and phone cradle",
      "3 device switching, USB-C charging"
    ],
    "pros": [
      "Recharges over USB-C, no disposable batteries",
      "Weighted body stays put with a tablet in the cradle",
      "Three devices on one key press",
      "Backed by a 24 month warranty"
    ],
    "cons": [
      "Most expensive pick in this guide",
      "Shorter run time between charges than AAA rivals"
    ],
    "bestFor": "A cradle keyboard without disposable batteries"
  },
  {
    "id": "best-small-keyboards-for-windows-6",
    "rank": 6,
    "badge": "Best Budget 2.4 GHz",
    "name": "TECKNET 2.4G Wireless Mini Compact Keyboard",
    "price": "$15.99",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/31kj9-NHA-L._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B072N471V4?tag=deskfinds0d-20",
    "description": "The TECKNET is the answer to a problem the Bluetooth boards above cannot solve: a desktop tower with no Bluetooth radio. It uses a 2.4 GHz USB-A receiver, works up to a listed 32.8 feet, and the listing states plainly that it does not support Bluetooth at all. The body measures 11.5 by 4.9 inches at 10.4 ounces, and TECKNET rates the two AAA cells at 12 months with a power saving mode and a physical on and off switch.\n\nPlaced against the Arteck budget Bluetooth board below, it is cheaper and will work on any machine with a free USB-A port with no pairing at all, which also makes it the easiest pick to hand to someone who finds pairing confusing. The tradeoff is that a 2.4 GHz board is tied to its dongle; lose the receiver and the keyboard is finished, and it cannot be shared with a tablet or phone.\n\nBest for a Windows tower, a smart TV, or anyone who wants plug and play with no pairing step. The caveat is that the AAA batteries are not in the box, and the receiver hides in a slot on the back that buyers regularly miss on first unboxing.",
    "specs": [
      "2.4 GHz USB-A receiver, no Bluetooth",
      "11.5 by 4.9 inches, 10.4 ounces",
      "12 month AAA battery life"
    ],
    "pros": [
      "Works on a tower with no Bluetooth radio",
      "Plug and play with no pairing step",
      "Cheapest pick here with a 36 month warranty",
      "Physical power switch saves battery between sessions"
    ],
    "cons": [
      "Tied to its dongle, no Bluetooth fallback",
      "AAA batteries are not included",
      "Cannot be shared with a phone or tablet"
    ],
    "bestFor": "A Windows desktop tower without Bluetooth"
  },
  {
    "id": "best-small-keyboards-for-windows-7",
    "rank": 7,
    "badge": "Best Budget Bluetooth",
    "name": "Arteck HB098 Compact Wireless Bluetooth Keyboard",
    "price": "$21.99",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/41aqK1JJxaL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B07PFCRWG9?tag=deskfinds0d-20",
    "description": "The HB098 is the cheapest way here to get a Bluetooth board that will also type on a phone or a tablet, since it needs no dongle and no USB port at all. It covers Windows alongside iOS, Android and macOS, runs about 10 metres, and Arteck rates the two included AAA cells at four months with automatic sleep.\n\nIt ranks last because of what it does not have rather than any flaw: no cradle, no multi device switching, and the shortest battery figure in this guide at four months against the K380s claim of three years. What it keeps from the pricier Arteck above is the 24 month warranty, which is unusual at this price, and the batteries are in the box.\n\nBest for a second keyboard, a spare for a tablet, or a first compact board on a strict budget. The caveat is the single device pairing: if you want to move between a laptop and a phone through the day, the K380s or either cradle board will save you re-pairing every time.",
    "specs": [
      "Bluetooth, no dongle needed",
      "About 10 metre range",
      "4 month AAA battery life, cells included"
    ],
    "pros": [
      "Cheapest Bluetooth pick that needs no USB port",
      "Batteries included and a 24 month warranty",
      "Hot keys for volume and music playback",
      "Types on Windows, Android and iPad alike"
    ],
    "cons": [
      "Pairs to one device, no quick switching",
      "Shortest battery life in this comparison"
    ],
    "bestFor": "A cheap spare Bluetooth board for a laptop or tablet"
  }
];

export interface BuyingCriterion { criterion: string; explanation: string; }
export const buyingCriteria: BuyingCriterion[] = [
  {
    "criterion": "2.4 GHz dongle versus Bluetooth",
    "explanation": "These are two different radios that solve different problems, and listings often bury which one you are buying. A 2.4 GHz board ships with a small USB-A receiver that creates a direct link to one machine, so it works the moment you plug it in with no pairing and no Bluetooth radio required. Bluetooth needs no USB port at all and can usually hold several devices, but a desktop tower frequently has no Bluetooth hardware, which makes a Bluetooth only board unusable until you add an adapter. One pick here states outright in its listing notes that it does not support Bluetooth. Check your own machine first, then read the listing's connectivity line for the words dongle, receiver or Bluetooth only before you buy."
  },
  {
    "criterion": "How many devices it holds, and how you switch",
    "explanation": "Multi device support means the keyboard stores several Bluetooth pairings at once so you can move between a work laptop, a home desktop and a phone without re-pairing. The mechanism differs more than the count does: some boards give you labelled buttons, one here uses a physical dial, and others hide switching behind an Fn key combination you have to remember. Buttons and dials are faster and findable without looking, which adds up if you switch several times a day. Look in the specification list for a device count followed by the switching method, and treat a board that claims multi device support but names no switching control as using a key combination."
  },
  {
    "criterion": "Which key blocks survived the shrink",
    "explanation": "Compact is not one layout. A board can lose the numpad and keep the arrow cluster and function row, it can tighten key gaps and keep everything including the numpad, or it can strip down to letters and symbols alone. Only one pick in this guide kept a real numpad, and that single difference decides whether the board suits accounting and spreadsheet work or fights you daily. Before buying, think about the last week of typing and list the keys you actually pressed outside the letters, then check the product photo rather than the description, since photos show the layout honestly and marketing copy rarely does."
  },
  {
    "criterion": "Battery type and the real interval between interventions",
    "explanation": "There are two camps: replaceable AAA cells, and a sealed rechargeable lithium pack you top up over USB-C. The figures in this guide range from four months to three years, and that spread matters more than the technology does. A rechargeable board saves you buying batteries but asks for a cable every few months, and when the pack eventually degrades you cannot swap it, so the keyboard's life is the pack's life. An AAA board is serviceable forever for the price of two cells. Look for the stated battery life and whether the number is based on two hours of daily use, which is the usual benchmark these listings quote, and check whether cells are included since several here do not include them."
  },
  {
    "criterion": "Whether the Fn row needs software to be useful",
    "explanation": "On most compact boards the top row doubles as media and system shortcuts, and the behaviour you get depends on the operating system the keys were drawn for. Several multi platform boards explicitly note that the multimedia shortcuts are designed for Windows and will simply follow system defaults elsewhere, while others only become useful once you install the maker's configuration app to remap them. That app is the catch on a managed work laptop, where you may not be able to install anything. Check whether the listing names a companion app for key remapping, and if your machine is locked down, prefer a board whose shortcut keys work out of the box, such as a first party Windows keyboard."
  }
];

export interface HowWeEvaluatedItem { title: string; description: string; }
export const howWeEvaluated: HowWeEvaluatedItem[] = [
  {
    "title": "Fit with real Windows hardware",
    "description": "We treated a desktop tower with no Bluetooth radio as a normal case rather than an edge case, so a board offering a 2.4 GHz receiver was credited for working where a Bluetooth only board cannot."
  },
  {
    "title": "Device switching in practice",
    "description": "Boards were scored on how quickly you can move between machines, with dedicated buttons and a physical dial rated above a hidden Fn key combination, and single pairing rated lowest."
  },
  {
    "title": "Layout cost against desk width",
    "description": "We looked at exactly which key blocks each board removed and credited the one pick that kept a numpad, arrows and function row while still tightening the footprint."
  },
  {
    "title": "Published battery figures",
    "description": "Battery life was taken only from the stated claim and read alongside whether cells are included, whether the pack is replaceable, and whether a power switch exists to stretch the interval."
  },
  {
    "title": "Software dependence",
    "description": "A board that needs a companion app before its shortcut keys do anything useful was scored down for buyers on managed work machines, and first party Windows behaviour was credited."
  }
];

export interface HowToChooseSection { subheading: string; intro?: string; table?: { headers: string[]; rows: string[][] }; cards?: { label: string; text: string }[]; note?: string; }
export const howToChoose: HowToChooseSection[] = [
  {
    "subheading": "By Connection Type",
    "intro": "Start here, because this single answer rules out several boards before you compare anything else.",
    "table": {
      "headers": ["Your machine", "Recommended pick"],
      "rows": [
        ["Desktop tower with no Bluetooth", "TECKNET 2.4G Wireless Mini, which uses a USB-A receiver"],
        ["Laptop plus a phone and tablet", "Logitech Pebble Keys 2 K380s, three devices on buttons"],
        ["Managed work laptop, no installs allowed", "Microsoft Designer Compact, first party shortcuts"],
        ["Need a mouse too, Bluetooth available", "Logitech MK250 Bluetooth Keyboard and Mouse Combo"],
        ["One tablet only, lowest spend", "Arteck HB098 Compact Wireless Bluetooth Keyboard"]
      ]
    }
  },
  {
    "subheading": "By Budget",
    "intro": "Each tier here buys a different capability rather than a better version of the same board.",
    "table": {
      "headers": ["Price range", "Recommended pick", "What the money buys"],
      "rows": [
        ["Under $20", "TECKNET 2.4G Wireless Mini", "Plug and play on any machine with a USB-A port"],
        ["$20 to $25", "Arteck HB098 Compact Wireless Bluetooth Keyboard", "Bluetooth with no dongle, batteries in the box"],
        ["$25 to $30", "Logitech Pebble Keys 2 K380s", "Three device switching and a three year battery claim"],
        ["Around $30", "Logitech K480 Wireless Multi-Device Keyboard", "A built-in cradle plus a switching dial"],
        ["Around $30, mouse needed", "Logitech MK250 Bluetooth Keyboard and Mouse Combo", "A numpad, arrows and a mouse in one purchase"],
        ["Over $33", "Microsoft Designer Compact or Arteck with cradle", "First party Windows keys, or a rechargeable cradle board"]
      ]
    }
  },
  {
    "subheading": "Replaceable AAA vs Sealed Rechargeable",
    "intro": "This is the genuine binary in compact Windows keyboards, and it decides how the board behaves years from now.",
    "cards": [
      {
        "label": "Replaceable AAA cells",
        "text": "Two cheap cells run the board, and the stated intervals here are the longest in the guide, from 12 months up to a claimed three years, because a keyboard draws very little power. When the cells die you swap them in seconds and the keyboard lasts as long as its switches do. In this roundup that covers the Logitech Pebble Keys 2 K380s, the Logitech K480, the Logitech MK250 and the Arteck HB098, which is most of the list."
      },
      {
        "label": "Sealed rechargeable lithium",
        "text": "A built-in pack charges over USB-C from the same cable as your phone, so you never buy batteries, but the interval is shorter at around six months and the pack cannot be swapped once it degrades, which eventually ends the keyboard. Here that is the Arteck Wireless Bluetooth Keyboard with Built-in Cradle, the only rechargeable pick in the guide."
      }
    ],
    "note": "Most buyers should default to the AAA based Logitech Pebble Keys 2 K380s, and choose the rechargeable Arteck only if owning disposable batteries is the thing you want to avoid."
  },
  {
    "subheading": "By What Sits Next to the Keyboard",
    "intro": "On a small desk the keyboard often has to do a second job, which narrows the field differently.",
    "table": {
      "headers": ["Desk situation", "Recommended pick"],
      "rows": [
        ["Phone needs to stand up and be readable", "Logitech K480, with its moulded cradle"],
        ["Tablet as a second screen, no batteries wanted", "Arteck Wireless Bluetooth Keyboard with Built-in Cradle"],
        ["Keyboard slides into a bag most days", "Logitech Pebble Keys 2 K380s, the slimmest pick"],
        ["Desk shared with drinks", "Logitech K480 or Logitech MK250, both spill resistant"],
        ["Keyboard also drives a smart TV", "TECKNET 2.4G Wireless Mini, listed as TV compatible"]
      ]
    }
  },
  {
    "subheading": "For Spreadsheet and Number Entry Specifically",
    "intro": "This is the one use case where most compact boards quietly fail, so it deserves its own answer.",
    "cards": [
      {
        "label": "Look for",
        "text": "A layout that kept the numpad rather than one that saved width by removing it, plus a dedicated arrow cluster for moving between cells and an F key row for the function shortcuts spreadsheets lean on. Tightened key gaps are the honest way to make a numpad board compact; removing the numpad and calling the result compact is the common one."
      },
      {
        "label": "In this comparison",
        "text": "The Logitech MK250 is the only pick that kept the numpad, the arrows and the F row together, which makes it the single sensible choice for regular number entry. Every other board here, including both Logitech cradle boards and the Microsoft Designer Compact, drops the numpad entirely and would mean typing figures along the top row."
      }
    ]
  },
  {
    "subheading": "When to Spend More",
    "cards": [
      {
        "label": "Spend more if",
        "text": "You switch between machines several times a day, where the Logitech Pebble Keys 2 K380s pays for itself in saved re-pairing over the cheaper Arteck HB098. Spend more again if a phone or tablet needs to stand beside the keys, which only the Logitech K480 and the Arteck cradle board solve, or if your work laptop blocks software and you need the Microsoft Designer Compact's built-in shortcuts."
      },
      {
        "label": "Save if",
        "text": "The keyboard will live on one Windows machine and never move. The TECKNET 2.4G Wireless Mini costs roughly half the top pick, needs no pairing, and runs a year on two AAA cells, and none of the device switching or remapping features above do anything for a single machine setup. The Arteck HB098 is the equivalent saving if that machine is a laptop with Bluetooth."
      }
    ]
  }
];

export interface FaqItem { q: string; a: string; }
export const faq: FaqItem[] = [
  {
    "q": "Will a Bluetooth keyboard work with a desktop PC?",
    "a": "Only if the PC has a Bluetooth radio, and many desktop towers do not. Laptops and all in one machines almost always include one, but a tower built from parts often has Bluetooth only if the motherboard shipped with a wireless card. Check Device Manager for a Bluetooth entry before buying. If there is none, either add a small USB Bluetooth adapter or buy a 2.4 GHz board such as the TECKNET 2.4G Wireless Mini, which brings its own receiver and needs no pairing at all."
  },
  {
    "q": "What is the most common mistake buying a small Windows keyboard?",
    "a": "Assuming compact only means narrower, when it usually means a key block was removed. Six of the seven boards here dropped the numpad, and buyers who enter numbers daily often discover that only after the keyboard arrives. The second common mistake is buying a Bluetooth only board for a desktop tower that has no Bluetooth hardware. Look at the product photo to confirm the layout, and check your machine's radio, before you look at anything else."
  },
  {
    "q": "Do the media keys on a multi platform keyboard work properly on Windows?",
    "a": "Usually yes, and in fact Windows is the platform these rows are drawn for. Several multi platform boards note that their multimedia shortcuts are designed for Windows specifically and will simply follow system defaults on macOS or Linux, so Windows users get the intended behaviour. Where it gets less certain is custom functions such as a search or screen capture key, which on some boards only work once the maker's app is installed, as with the Logitech Pebble Keys 2 K380s and its Logi Options plus remapping."
  },
  {
    "q": "Is a keyboard and mouse combo better value than buying separately?",
    "a": "For a desk being set up from nothing, usually yes, because one purchase and one pairing finishes the job. The real cost shows up in battery life and in the mouse itself: the Logitech MK250 quotes 12 month keyboard battery life where the standalone Logitech Pebble Keys 2 K380s claims three years, and its mouse buttons are not customisable. If you already own a mouse you like, a standalone keyboard is the better buy and will almost always last longer between batteries."
  },
  {
    "q": "How do I stop a compact keyboard from sliding on a small desk?",
    "a": "Weight and feet do most of the work, so check whether the board has rubber strips rather than hard plastic nubs, and whether it offers tilt legs you can lock down, as the Logitech MK250 does. Boards designed to hold a tablet are deliberately heavier for this reason, and the Arteck cradle board is described as heavy duty specifically so it stays put with a device standing in it. If a light board still slides, a thin desk mat under it solves the problem for very little money."
  },
  {
    "q": "How long do these keyboards really last between batteries?",
    "a": "The published figures in this guide run from four months to three years, and they are all quoted on the same basis of roughly two hours of use per day, so they are broadly comparable. AAA powered boards sit at the long end, with the Logitech K480 rated up to 24 months and the Logitech Pebble Keys 2 K380s claiming three years. The rechargeable Arteck cradle board is rated at six months per charge, and the Arteck HB098 is the shortest here at four months. A physical power switch, which the TECKNET has, extends any of these if the board sits unused for long stretches."
  }
];

export const relatedGuides = [
  { "href": "/guide/best-small-keyboards", "title": "Best Small Keyboards" },
  { "href": "/guide/best-small-wireless-keyboards", "title": "Best Small Wireless Keyboards" },
  { "href": "/guide/best-small-keyboard-with-numpad", "title": "Best Small Keyboards with Numpad" },
  { "href": "/guide/best-small-keyboards-for-mac", "title": "Best Small Keyboards for Mac" },
  { "href": "/guide/best-small-keyboards-under-50", "title": "Best Small Keyboards Under $50" }
];
