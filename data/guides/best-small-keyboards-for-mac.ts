export const guideSlug = "best-small-keyboards-for-mac";
export const guideTitle = "6 Best Small Keyboards for Mac in 2026";
export const metaTitle = "Best Small Keyboards for Mac (2026)";
export const metaDescription = "Six compact keyboards with Mac-friendly layouts for MacBook, iMac and Mac mini desks, from Apple's own to wireless, wired and mechanical alternatives.";
export const mainKeyword = "small keyboards for mac";
export const introParagraphs = [
  "A Mac keyboard is not just a PC keyboard with a different logo. Command and Option sit in different places from Windows and Alt, the top row carries Mission Control, Spotlight and dictation keys, and a Windows-first board can leave you remapping modifiers in System Settings before you type a sentence. For a compact Mac desk, those details matter more than the brand name on the box.",
  "Here the six picks split along clear lines. The Apple Magic Keyboard, ProtoArc K90-A and Logitech MX Mechanical Mini for Mac are Mac-native, the NuPhy Air75 V2 is a 75% mechanical board that works across systems, and the two Macally boards offer 78 keys and 13 shortcut keys in wireless and wired form. We compared Mac key mapping, connection type, battery claims and how much desk each one leaves for a mouse, using the listing details rather than personal use."
];
export const lastUpdated = "2026-10-28";
export const readTime = "11 min";
export const heroImage = "https://m.media-amazon.com/images/I/41F1+7Ee2hL._SL500_.jpg";

export interface GuideProduct {
  id: string; rank: number; badge: string; name: string; price: string; rating: number | null; reviews: number | null;
  imageUrl: string; amazonUrl: string; description: string; specs: string[]; pros: string[]; cons: string[]; bestFor: string;
}

export const products : GuideProduct[] = [
  {
    "id": "best-small-keyboards-for-mac-1",
    "rank": 1,
    "badge": "Best Native Mac Fit",
    "name": "Apple Magic Keyboard",
    "price": "$75 to $100",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/41F1+7Ee2hL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0DL6LV7Q6?tag=deskfinds0d-20",
    "description": "The Apple Magic Keyboard is wireless and rechargeable, with an internal battery that the listing says lasts about a month or more between charges. It pairs automatically with a Mac and has a USB-C port, with a woven USB-C cable supplied for pairing and charging. The layout has no number pad, so the body is already compact and leaves room for a mouse.\n\nThe tradeoff is that it is plain. It has no mechanical switches and the listing mentions no backlight, so a heavy typist who wants feedback or a lit keyboard in a dim room will find it basic. It is also a single-device board in practice, so moving between a Mac and an iPad means re-pairing rather than pressing one key.\n\nAgainst the two Macally boards it costs more, but it needs no key mapping and no learning curve on a Mac, and the system treats it as a first-party accessory. Compared with the ProtoArc K90-A it gives up the backlight in exchange for the native Apple finish. Choose it when you want the Mac to work exactly as designed with no extra settings, and look at the NuPhy or Logitech picks if you want mechanical switches.",
    "specs": [
      "Wireless, rechargeable, USB-C",
      "No number pad",
      "Pairs automatically with a Mac"
    ],
    "pros": [
      "Native Mac key layout and legends",
      "Pairs automatically with a Mac",
      "Month-long battery rating on a charge",
      "USB-C cable included for charging"
    ],
    "cons": [
      "Costs more than the basic boards here",
      "No backlight mentioned in the listing"
    ],
    "bestFor": "people who want a keyboard that just works with their Mac"
  },
  {
    "id": "best-small-keyboards-for-mac-2",
    "rank": 2,
    "badge": "Best Mechanical for Mac",
    "name": "NuPhy Air75 V2",
    "price": "$50 to $75",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/41EjoZwu9AL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0CMZ5VD9D?tag=deskfinds0d-20",
    "description": "The NuPhy Air75 V2 is a 75% low-profile mechanical keyboard with an aluminum frame. It connects over Bluetooth 5.1, 2.4GHz or USB-C, offers more than 21 RGB effects and supports QMK and VIA remapping. It works with Mac, Windows, Linux, Android and iOS.\n\nIt is the one pick here that gives you a mechanical typing feel on a slim board, and the 75% size keeps a function row and arrow keys without a number pad. The cost of that flexibility is that the layout is Windows-first, so you should check the mode switch for macOS and expect to confirm the legends. The RGB lighting also drains the battery faster, so turning it down helps longer sessions.\n\nCompared with the Logitech MX Mechanical Mini for Mac it costs much less and is far more customizable, though the software is less polished and the keys are not Mac-native. Against the Apple Magic Keyboard it trades native pairing for feel and remapping. Pick it for a Mac that sees heavy typing on a desk that is short on space, and accept a little setup in return.",
    "specs": [
      "75% low-profile mechanical",
      "Bluetooth 5.1, 2.4GHz, USB-C",
      "Aluminum frame, QMK/VIA"
    ],
    "pros": [
      "Mechanical feel in a slim aluminum body",
      "Bluetooth, 2.4GHz and USB-C connections",
      "QMK and VIA remapping support",
      "Works across Mac, Windows and Linux"
    ],
    "cons": [
      "Key legends may be Windows-first",
      "RGB lighting drains the battery faster"
    ],
    "bestFor": "heavy typists who want mechanical keys on a Mac"
  },
  {
    "id": "best-small-keyboards-for-mac-3",
    "rank": 3,
    "badge": "Best Backlit Mac Board",
    "name": "ProtoArc K90-A",
    "price": "$25 to $50",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/41WSpibsmwL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0FH6W6V4P?tag=deskfinds0d-20",
    "description": "The ProtoArc K90-A is a compact Bluetooth keyboard made only for Mac and iPad. It has backlit Mac keys, a metallic plate, three Bluetooth channels and three soft white backlight levels. The listing warns clearly that it is Mac only and does not work with Windows.\n\nThat narrow focus is the point. The key legends and shortcuts match macOS, and you can pair a Mac, an iPad and a third device and switch between them. The compact layout has no numeric keypad, which keeps the footprint small beside a laptop.\n\nCompared with the Macally wireless board it adds backlighting, and against the Apple Magic Keyboard it adds three device slots and a lit keyboard in a lower tier. It is Bluetooth only, so there is no wired fallback if pairing misbehaves. Choose it if you use only Macs and iPads and type in dim light, and do not buy it if you ever share the keyboard with a PC.",
    "specs": [
      "Compact, no numeric keypad",
      "3 Bluetooth channels",
      "3-level white backlight, Mac keys"
    ],
    "pros": [
      "Mac-specific key legends",
      "Backlit keys with three levels",
      "Three Bluetooth device slots",
      "Metal plate adds a sturdy feel"
    ],
    "cons": [
      "Mac and iPad only, no Windows",
      "Bluetooth only, no wired mode"
    ],
    "bestFor": "Mac and iPad users who type in low light"
  },
  {
    "id": "best-small-keyboards-for-mac-4",
    "rank": 4,
    "badge": "Best Value Wireless",
    "name": "Macally Wireless Bluetooth Keyboard for Mac",
    "price": "$25 to $50",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/415AUiTINfL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0CCK1DYQQ?tag=deskfinds0d-20",
    "description": "The Macally Wireless Bluetooth Keyboard for Mac has 78 keys and 13 shortcut keys. It uses Bluetooth with auto OS detection and an 800mAh rechargeable battery that the listing rates for up to two months. It works with Mac, PC, iOS and iPad and carries a warranty of up to two years.\n\nIt is the only pick with auto OS detection and a long warranty, which makes it the most flexible board for a mixed desk. The layout is not as tight as the mini boards, so it takes more room than the ProtoArc, and there is no backlight for late-night typing. The scissor keys are shallow and quiet.\n\nAgainst the ProtoArc K90-A it works with Windows but is not backlit, and against the Apple Magic Keyboard it costs less while giving up the native finish. It also sits between the wired Macally and the premium boards on convenience. Pick it as a flexible compact board for a Mac that sometimes shares a desk with a PC, and step to the ProtoArc if you want backlit keys.",
    "specs": [
      "78 keys, 13 shortcut keys",
      "Bluetooth, auto OS detection",
      "800mAh battery, up to 2 months"
    ],
    "pros": [
      "Auto-detects the operating system",
      "Up to two-year warranty",
      "Rechargeable battery rated up to two months",
      "Works with Mac, PC and iPad"
    ],
    "cons": [
      "No backlight for dim rooms",
      "Layout not as tight as the mini boards"
    ],
    "bestFor": "a Mac desk that sometimes connects to a PC"
  },
  {
    "id": "best-small-keyboards-for-mac-5",
    "rank": 5,
    "badge": "Best Wired Pick",
    "name": "Macally Small USB Wired Keyboard",
    "price": "$25 to $50",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/41OSEr8XJVL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B07WHHZ1H3?tag=deskfinds0d-20",
    "description": "The Macally Small USB Wired Keyboard has 78 scissor-switch keys and 13 shortcut keys. On a Mac they cover cut, copy, paste and iTunes, and on Windows they act as multimedia hotkeys. It uses a 4 foot 7 inch cable and is plug and play.\n\nIt is the simplest option here, with no battery, no pairing and no software to install. That makes it dependable for a fixed desk where you never move the keyboard. The tradeoff is the cable, which ties it to the Mac or to a dock and adds a cord to a tidy desk.\n\nAgainst the wireless Macally it costs less to own over time because there is nothing to recharge, but it is tethered. Compared with the Apple Magic Keyboard it has the same shallow scissor feel without the premium finish. Choose it for a fixed Mac desk where reliability matters most, and pick a wireless board if you want to move the keyboard around.",
    "specs": [
      "78 scissor-switch keys",
      "13 shortcut keys, 4 ft 7 in cable",
      "Mac and Windows compatible"
    ],
    "pros": [
      "Plug and play with no setup",
      "No battery to charge",
      "Shortcut keys for common Mac tasks",
      "Compact 78-key layout"
    ],
    "cons": [
      "Wired only, so the cable limits placement",
      "Plain design with no backlight"
    ],
    "bestFor": "a fixed Mac desk where reliability matters"
  },
  {
    "id": "best-small-keyboards-for-mac-6",
    "rank": 6,
    "badge": "Best Premium",
    "name": "Logitech MX Mechanical Mini for Mac",
    "price": "$100 to $150",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/41aQEgCoeRL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B09LK63PKB?tag=deskfinds0d-20",
    "description": "The MX Mechanical Mini for Mac is a low-profile wireless keyboard with a Mac key layout, Tactile Quiet switches and smart backlighting that lights the keys as your hands approach. It is described as compact with a minimalist form, and it can connect to multiple devices through Logi Options+.\n\nIt is the most expensive pick here and the quietest of the mechanical options. The Mac-native legends mean no remapping, and the adaptive backlight saves battery by lighting only when you reach for the keys. The cost is a premium and a limited choice of switches.\n\nCompared with the NuPhy Air75 V2, it gives up deep customization for polish and Mac-native keys. Against the Apple Magic Keyboard it adds mechanical feel, backlighting and multi-device switching. Choose it if you want a premium quiet mechanical feel in a Mac-first design, and look at the NuPhy if budget is tight.",
    "specs": [
      "Mac layout, low-profile mechanical",
      "Tactile Quiet switches",
      "Smart illumination, multi-device"
    ],
    "pros": [
      "Mac-native key layout",
      "Quiet tactile mechanical switches",
      "Backlight adapts as hands approach",
      "Low-profile body suits small desks"
    ],
    "cons": [
      "Costs the most of this group",
      "Limited switch choices"
    ],
    "bestFor": "a premium quiet mechanical board for a Mac"
  }
];

export const howWeEvaluated = [
  {
    "title": "Mac key layout and legends",
    "description": "A Mac keyboard needs Command and Option in the right order and Mac-labelled function keys. The Apple Magic Keyboard, ProtoArc K90-A and Logitech MX Mechanical Mini for Mac are Mac-native, while the NuPhy Air75 V2 may ship Windows-first legends. We checked how each listing handles that, and we marked down boards that leave Mac users to remap on their own."
  },
  {
    "title": "Function row and shortcut keys",
    "description": "The two Macally boards list 13 shortcut keys for brightness, volume and media, and the ProtoArc keeps Mac legends on a compact layout. We checked whether the function row maps to Mac controls out of the box. A Windows-first board needs a remap before brightness works, so that counted against it."
  },
  {
    "title": "Bluetooth pairing and device switching",
    "description": "ProtoArc lists three Bluetooth channels, the NuPhy adds 2.4GHz and Bluetooth 5.1, and Logitech works across several devices. We favored boards that switch between a Mac and an iPad in one keypress. A single-device pairing that must be repeated each time scored lower for anyone with more than one screen."
  },
  {
    "title": "Battery and charging port",
    "description": "The Apple board and the Macally Bluetooth board charge over USB-C or a rechargeable cell, and Macally lists an 800mAh battery for up to two months. We counted USB-C as a plus for a Mac that already uses that cable. We also noted that the NuPhy RGB lighting drains battery faster, which matters on long days."
  },
  {
    "title": "Typing feel at this size",
    "description": "The Apple board and both Macally boards use scissor-style switches with short travel, while the NuPhy Air75 V2 and Logitech MX Mechanical Mini are low-profile mechanical. We compared them on feel and noise, since a shallow key and a tactile low-profile switch suit different typists. The quiet Tactile Quiet switches on the Logitech earned credit for shared spaces."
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
    "subheading": "By Typing Feel",
    "intro": "Mac typists split between shallow scissor keys and a mechanical bump.",
    "table": {
      "headers": [
        "Preference",
        "Recommended pick"
      ],
      "rows": [
        [
          "Shallow, quiet, native Mac layout",
          "Apple Magic Keyboard, with auto-pairing and USB-C."
        ],
        [
          "Mechanical feel, quiet switches, Mac keys",
          "Logitech MX Mechanical Mini for Mac, with Tactile Quiet switches."
        ],
        [
          "Mechanical feel with remapping",
          "NuPhy Air75 V2, a 75% aluminum low-profile board with QMK and VIA."
        ],
        [
          "Backlit, Mac legends",
          "ProtoArc K90-A, with a three-level white backlight."
        ],
        [
          "Plain scissor keys with a warranty",
          "Macally Wireless Bluetooth Keyboard for Mac, 78 keys."
        ]
      ]
    }
  },
  {
    "subheading": "By Budget",
    "intro": "Spend by what you need to keep, not by brand. Tiers here are relative to the other picks.",
    "table": {
      "headers": [
        "Budget tier",
        "Recommended pick"
      ],
      "rows": [
        [
          "Entry tier, simple compact",
          "Macally Small USB Wired Keyboard or Macally Wireless Bluetooth Keyboard for Mac."
        ],
        [
          "Entry to mid tier, backlit Mac legends",
          "ProtoArc K90-A, which adds backlighting below the premium boards."
        ],
        [
          "Mid tier, mechanical",
          "NuPhy Air75 V2, the only low-profile mechanical below the premium tier."
        ],
        [
          "Mid tier, native Apple",
          "Apple Magic Keyboard."
        ],
        [
          "Premium tier, quiet mechanical",
          "Logitech MX Mechanical Mini for Mac."
        ]
      ]
    }
  },
  {
    "subheading": "Wired vs Bluetooth",
    "intro": "Reliability against desk neatness.",
    "cards": [
      {
        "label": "Wired",
        "text": "No battery, no pairing and no lag. Macally Small USB Wired Keyboard is plug and play with a 4 ft 7 in cable, but the cord ties it to the Mac or a dock."
      },
      {
        "label": "Bluetooth",
        "text": "A clean desk and easy device switching. Apple Magic Keyboard, ProtoArc K90-A, Macally Bluetooth and NuPhy Air75 V2 all use it, but they need charging."
      }
    ],
    "note": "Choose the wired Macally for a fixed desk and a Bluetooth board such as the ProtoArc K90-A for a Mac plus iPad."
  },
  {
    "subheading": "By Connection Need",
    "intro": "Match the board to the devices you switch between.",
    "table": {
      "headers": [
        "Need",
        "Recommended pick"
      ],
      "rows": [
        [
          "One Mac only",
          "Apple Magic Keyboard."
        ],
        [
          "Mac plus iPad and phone",
          "ProtoArc K90-A, with three Bluetooth channels."
        ],
        [
          "Mac and an occasional PC",
          "Macally Wireless Bluetooth Keyboard for Mac, with auto OS detection."
        ],
        [
          "Mac, PC and tablet with premium feel",
          "Logitech MX Mechanical Mini for Mac, multi-device through Logi Options+."
        ],
        [
          "Lowest latency",
          "NuPhy Air75 V2 on 2.4GHz."
        ]
      ]
    }
  },
  {
    "subheading": "For Small Desks and Laptops Specifically",
    "cards": [
      {
        "label": "Look for",
        "text": "No number pad, a thin body that fits a laptop bag, and a layout that keeps the arrow keys. Fewer keys means more room for the mouse."
      },
      {
        "label": "In this comparison",
        "text": "Apple Magic Keyboard and ProtoArc K90-A skip the number pad, and NuPhy Air75 V2 is a 75% board that keeps a function row. Macally Wireless is a little larger at 78 keys."
      }
    ]
  },
  {
    "subheading": "When to Spend More",
    "cards": [
      {
        "label": "Spend more if",
        "text": "You type for hours. Logitech MX Mechanical Mini for Mac and NuPhy Air75 V2 cost more because of their mechanical switches, and the Logitech adds Mac-native keys and quiet operation."
      },
      {
        "label": "Save if",
        "text": "You only need basic typing. ProtoArc K90-A, Macally Wired and Macally Bluetooth cover a Mac desk at the lower end of this guide."
      }
    ]
  }
];

export const buyingCriteria = [
  {
    "criterion": "Mac modifier layout",
    "explanation": "Mac keyboards put Control, Option and Command in a specific order, and the Windows order differs. A wrong order makes shortcuts feel off until you remap them in System Settings. Look for the words Mac layout or printed Command and Option on the keycaps, and check that a Windows-first board includes a mode toggle. The Apple Magic Keyboard and Logitech MX Mechanical Mini for Mac are Mac-native, while the NuPhy Air75 V2 needs its mode switch set for macOS."
  },
  {
    "criterion": "Function row and shortcut keys",
    "explanation": "Mac function keys control brightness, Mission Control, Spotlight and dictation, and a Windows-first board may not map them properly. Check the listing for shortcut keys, since a board with dedicated brightness and media keys avoids opening settings for common tasks. The two Macally boards list 13 shortcut keys, which is the clearest claim in this group. Ask whether F1 through F12 work as Mac controls out of the box before you buy."
  },
  {
    "criterion": "Bluetooth pairing and multi-device",
    "explanation": "Mac keyboards generally pair over Bluetooth, and boards with several channels let you switch between a Mac, an iPad and a phone without re-pairing. Check the number of device slots and whether the listing mentions auto OS detection. The ProtoArc K90-A lists three Bluetooth channels, which suits a Mac plus iPad desk. A single-device board such as the Apple Magic Keyboard needs re-pairing whenever you change devices."
  },
  {
    "criterion": "Battery and charging port",
    "explanation": "USB-C charging matches current Macs and removes the need for a separate cable. Rated life varies from a month to several months depending on lighting and use, so look for a runtime in months rather than only a capacity figure. The Macally Bluetooth board lists an 800mAh battery for up to two months, and the Apple board is rated for about a month. Bright RGB lighting on a board such as the NuPhy Air75 V2 will shorten these numbers."
  },
  {
    "criterion": "Mechanical versus scissor feel",
    "explanation": "Scissor keys are shallow and quiet and match the feel of a MacBook, while low-profile mechanical keys give more feedback. If you use a Mac laptop all day, shallow keys feel familiar, but heavy typists often prefer a mechanical board. The Apple Magic Keyboard and both Macally boards use scissor-style keys, and the NuPhy Air75 V2 and Logitech MX Mechanical Mini for Mac are low-profile mechanical. Try the feel if you can before committing."
  },
  {
    "criterion": "Footprint and number pad",
    "explanation": "A small Mac desk gains the most from dropping the number pad, which frees room for the mouse and keeps your hands closer together. A 75% board such as the NuPhy Air75 V2 keeps the function row and arrow keys in a tight body. The ProtoArc K90-A and Apple Magic Keyboard also skip the keypad. If you enter numbers often, a layout without a pad will feel limiting, so decide that before you choose."
  }
];

export const faq = [
  {
    "q": "Will a Windows keyboard work on a Mac?",
    "a": "It will connect, but the keys may be in the wrong places. Windows boards put Alt and the Windows key where a Mac expects Option and Command, and brightness keys may not work. Boards such as the ProtoArc K90-A and Logitech MX Mechanical Mini for Mac print Mac legends, which avoids that confusion."
  },
  {
    "q": "Does the Apple Magic Keyboard work with an iPad?",
    "a": "It pairs over Bluetooth with iPads as well as Macs, but it is effectively a single-device board that you re-pair when switching. If you move between a Mac and an iPad often, the ProtoArc K90-A with three Bluetooth channels is easier to switch. The Apple board is the better choice if the Mac is your only device."
  },
  {
    "q": "Is NuPhy Air75 V2 worth choosing over Apple Magic Keyboard?",
    "a": "For typing feel and customization, yes. The NuPhy is a 75% low-profile mechanical board with QMK and VIA remapping and three connection modes, but its legends can be Windows-first. Apple wins on native layout and automatic pairing, so choose by what you value more."
  },
  {
    "q": "Is a wired Macally keyboard better than a Bluetooth one?",
    "a": "For simplicity, yes. The Macally Small USB Wired has a 4 ft 7 in cable, 78 scissor keys and no battery to charge, so it works instantly. The Bluetooth Macally adds auto OS detection and two months of rated battery but needs pairing and an occasional charge."
  },
  {
    "q": "How do I remap keys on a Mac with a non-Mac keyboard?",
    "a": "Open System Settings, choose Keyboard, then Modifier Keys, and swap Option and Command. For the NuPhy Air75 V2 or the Logitech board, QMK and VIA or Logi software can do the same on the keyboard itself. Remapping fixes key position but not mismatched printed legends, so keep that in mind."
  },
  {
    "q": "Will a small Mac keyboard drain my laptop battery over Bluetooth?",
    "a": "Barely. Bluetooth keyboards draw a tiny amount, and the Apple Magic Keyboard is rated for about a month on its own charge. The bigger drain is the NuPhy RGB backlight on its own battery, so turn the lighting down if you want it to last longer between charges."
  }
];

export const relatedGuides: { href: string; title: string }[] = [{"href":"/guide/best-small-keyboards","title":"Best Small Keyboards"},{"href":"/guide/best-mechanical-keyboards-for-mac","title":"Best Mechanical Keyboards for Mac"},{"href":"/guide/keyboard-size-chart","title":"Keyboard Size Chart"},{"href":"/guide/best-small-wireless-keyboards","title":"Best Small Wireless Keyboards"}];
