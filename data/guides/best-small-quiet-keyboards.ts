export const guideSlug = "best-small-quiet-keyboards";
export const guideTitle = "7 Best Small Quiet Keyboards in 2026";
export const metaTitle = "Best Small Quiet Keyboards (2026)";
export const metaDescription = "Seven compact quiet keyboards compared on switch mechanism, whether the switches are truly silenced, connection options and battery life.";
export const mainKeyword = "best small quiet keyboard";
export const introParagraphs = [
  "Quiet keyboards get sold on one word, and that word covers three mechanisms that sound nothing alike. A scissor switch board is quiet because the key barely travels. A linear mechanical board is quieter than a clicky one but still lands with a knock. A factory silenced mechanical board has dampening material fitted inside the switch, which is a different thing again and the only one that makes a mechanical board genuinely suitable for a shared room.",
  "On a small desk this matters more than usual, because the person who hears the keyboard is often sitting four feet away in the same room. The seven compact boards here cover all three mechanisms, and we compared them on what actually controls noise: the switch type, whether the maker claims dampening or merely linear travel, the key travel distance, and whether the body is rigid enough not to resonate when you type quickly.",
];
export const lastUpdated = "2026-12-03";
export const readTime = "10 min";
export const heroImage = "https://m.media-amazon.com/images/I/41ginCRoF9L._SL500_.jpg";

export interface GuideProduct {
  id: string; rank: number; badge: string; name: string; price: string; rating: number | null; reviews: number | null;
  imageUrl: string; amazonUrl: string; description: string; specs: string[]; pros: string[]; cons: string[]; bestFor: string;
}

export const products: GuideProduct[] = [
  {
    "id": "best-small-quiet-keyboards-1",
    "rank": 1,
    "badge": "Best Overall",
    "name": "Keychron B1 Pro Ultra-Slim Wireless Keyboard",
    "price": "$44.99",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/41ginCRoF9L._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0D6YDYNTN?tag=deskfinds0d-20",
    "description": "The B1 Pro is quiet by geometry rather than by dampening. It stands 0.2 inches high at the front and 0.57 inches at the rear, so the keys have very little distance to fall, and the scissor switch mechanism underneath is the same one laptops use. Keychron names the quiet office and late night typing use case directly in its own listing, which is unusually specific for a brand better known for mechanical boards.\n\nWhat lifts it above the Kensington below is the combination of range and programmability. It runs 2.4 GHz at a 1000 Hz polling rate alongside Bluetooth 5.2, quotes up to 1200 hours of use which works out near eight months at five hours a day, and remaps any key through the Keychron Launcher web app with nothing to install, on macOS, Windows or Linux alike. The concave keycaps and a protective silicone skin are included rather than sold separately.\n\nBest for a small desk in a shared room where the board also has to be programmable and cross platform. The caveat is that a scissor switch board will never feel like a mechanical one, so if you want key travel you are looking at the Keychron K8 further down instead.",
    "specs": [
      "0.2 in front, 0.57 in rear height",
      "Up to 1200 hours per charge",
      "2.4 GHz at 1000 Hz plus Bluetooth 5.2"
    ],
    "pros": [
      "Very low key travel keeps the noise down",
      "Remaps any key from a browser, nothing to install",
      "Works natively on Mac, Windows and Linux",
      "Around eight months of typing per charge"
    ],
    "cons": [
      "Scissor keys give almost no travel feel",
      "Silicone skin can trap crumbs under the edges"
    ],
    "bestFor": "A quiet programmable board for a shared room"
  },
  {
    "id": "best-small-quiet-keyboards-2",
    "rank": 2,
    "badge": "Best for Shared Offices",
    "name": "Kensington KB435 Wireless Compact Keyboard",
    "price": "$39.99",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/31vRN8OVmCL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0FS72782X?tag=deskfinds0d-20",
    "description": "Kensington built the KB435 for exactly the room this guide is about, and the listing says shared spaces in its first bullet. The quiet scissor switch keys are the noise answer, and the rest of the board is aimed at office work: 15 programmable keys, a function lock, and a dedicated Copilot key for anyone whose workflow has started leaning on it.\n\nThe specification that separates it from everything else here is device count. It holds four devices at once, three over Bluetooth 5.4 and one on the 2.4 GHz receiver, with 128 bit AES encryption on the link, which is the kind of detail that matters on a managed corporate machine and that no other pick here publishes. Against the Keychron B1 Pro above, the battery is shorter at three months from a 500mAh cell, and the programming happens on the board rather than through a web app.\n\nBest for an office desk, especially a corporate one, where the keyboard needs to serve several machines and pass a security review. The caveat is the stated compatibility, which is Windows oriented, so Mac users should prefer the Keychron picks here.",
    "specs": [
      "Four devices, 3 Bluetooth plus 2.4 GHz",
      "128 bit AES encrypted link",
      "15 programmable keys, 500mAh cell"
    ],
    "pros": [
      "Holds four devices, more than anything else here",
      "Encrypted wireless link for corporate machines",
      "Fifteen programmable keys plus a function lock",
      "Quiet scissor keys aimed at shared offices"
    ],
    "cons": [
      "Three months per charge, shorter than rivals",
      "Compatibility is written for Windows"
    ],
    "bestFor": "A corporate desk serving several machines quietly"
  },
  {
    "id": "best-small-quiet-keyboards-3",
    "rank": 3,
    "badge": "Best Silenced Mechanical",
    "name": "Keychron K8 TKL Wireless Mechanical Keyboard",
    "price": "$84.99",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/41KXqiMwAdL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0DT3F35D4?tag=deskfinds0d-20",
    "description": "This is the only board here that is genuinely both mechanical and quiet, and the reason is in the switch name: Keychron Silent K Pro Red switches are factory pre-lubed and built with sound dampening material inside the housing. That is a different claim from the linear red switches on the cheaper mechanical picks below, which are quieter than clicky switches but carry no dampening at all.\n\nIt is a TKL at 87 keys, so it keeps the function row and arrow cluster while dropping the numpad, and it runs Bluetooth 5.1 across three devices or USB-C wired at a 1000 Hz polling rate. Keychron ships extra Windows keycaps alongside the macOS optimised layout with native multimedia keys. Against the Keychron B1 Pro at the top, you get real key travel and a far better typing feel for roughly double the money and a much thicker board.\n\nBest for someone who wants mechanical typing but shares a room and cannot have the noise. The caveat is price, the highest here, plus the fact that silenced switches feel slightly muted compared with ordinary mechanical ones, which is the trade being made.",
    "specs": [
      "TKL 87 keys, Silent K Pro Red switches",
      "Pre-lubed with dampening material",
      "Bluetooth 5.1 for 3 devices, USB-C wired"
    ],
    "pros": [
      "Only truly silenced mechanical board here",
      "Keeps the function row and arrow keys",
      "Extra Windows keycaps included with the Mac layout",
      "Shine through caps stay readable in low light"
    ],
    "cons": [
      "Most expensive pick in this guide",
      "Silenced switches feel muted next to normal mechanical",
      "Thickest board here on a shallow desk"
    ],
    "bestFor": "Mechanical feel without the noise in a shared room"
  },
  {
    "id": "best-small-quiet-keyboards-4",
    "rank": 4,
    "badge": "Best Wired Quiet Mini",
    "name": "Perixx PERIBOARD-429 Wired Mini Backlit Keyboard",
    "price": "$34.99",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/41zd0Ompn5L._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B08KJBFNHM?tag=deskfinds0d-20",
    "description": "The PERIBOARD-429 is the pick for a desk where wireless is a nuisance rather than a feature. It is wired over USB with no battery to manage, drops the numpad to save desk width, and uses low profile scissor keys that Perixx describes as mimicking laptop typing. A detail worth noticing is that each key has its own independent switch mechanism rather than sharing a membrane sheet, which is what keeps the feel even across the board.\n\nAgainst the wireless picks above it costs less and will never need charging, and it adds all round white LED backlighting that none of the top three offer in the same way. Ten media shortcut keys cover the controls most people reach for. What it gives up is portability and device switching, since a wired board serves exactly one machine.\n\nBest for a permanent small desk setup, a shared study room, or anyone who has lost patience with charging keyboards. The caveat is the system requirement line, which names Windows 7, 8, 10 and later, so Mac compatibility is not claimed.",
    "specs": [
      "Wired USB, no battery",
      "Low profile scissor keys, independent switches",
      "White LED backlight, 10 shortcut keys"
    ],
    "pros": [
      "Nothing to charge or pair, ever",
      "Backlight makes night typing easy",
      "Each key has its own switch for even feel",
      "Cheaper than every wireless pick here"
    ],
    "cons": [
      "Wired, so it serves one machine only",
      "Mac compatibility is not claimed"
    ],
    "bestFor": "A permanent quiet desk with no batteries to manage"
  },
  {
    "id": "best-small-quiet-keyboards-5",
    "rank": 5,
    "badge": "Best Quieter 65% Mechanical",
    "name": "surmen 65% Mechanical Keyboard with Linear Red Switches",
    "price": "$29.99",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/41DJrVk6PcL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0D3L31BD1?tag=deskfinds0d-20",
    "description": "This surmen board is the affordable way to get mechanical travel on a 65% footprint, and its red switches are linear, meaning there is no tactile bump and no click on the way down. That makes it clearly quieter than a tactile or clicky board, and it is important to be straight about the limit: linear is not silenced, so the keys still bottom out audibly, unlike the dampened Keychron K8 above.\n\nThe build details are better than the price suggests. The keycaps are double injection PBT that shine through for the backlight and are rated to a 50 million keystroke test, and all 68 keys are anti ghosting so simultaneous presses register. Against the Snpurdiri 60% below, the extra five percent of layout buys you a dedicated arrow cluster, which is the single most useful thing a compact board can keep.\n\nBest for a buyer who wants mechanical feel on a small desk and is in a room where moderate noise is acceptable. The caveat is that in a bedroom with someone asleep, this is not quiet enough and a scissor switch board is the honest answer.",
    "specs": [
      "65% layout, 68 keys",
      "Linear red switches, no tactile bump",
      "Double injection PBT keycaps, 50M rating"
    ],
    "pros": [
      "Mechanical travel at a budget price",
      "Keeps dedicated arrow keys on a 65% body",
      "PBT keycaps resist shine over years",
      "All 68 keys register simultaneously"
    ],
    "cons": [
      "Linear is quieter, not silenced",
      "Still too loud for a bedroom with someone asleep",
      "Wired only, with no battery option"
    ],
    "bestFor": "Mechanical typing on a small desk in a tolerant room"
  },
  {
    "id": "best-small-quiet-keyboards-6",
    "rank": 6,
    "badge": "Best Budget 60% Mechanical",
    "name": "Snpurdiri 60% Wired Mechanical Keyboard, Red Switches",
    "price": "$26.00",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/51OhblAZ0iL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0B3DBYXZ6?tag=deskfinds0d-20",
    "description": "The Snpurdiri is the smallest and cheapest mechanical board here, a 61 key 60% layout with linear red switches and a detachable USB-C cable. The detachable cable is the detail that earns it a place: on a board that moves between a laptop bag and a desk, the cable socket is the usual first failure, and a replaceable cable turns that into a cheap fix rather than a dead keyboard.\n\nAgainst the surmen 65% just above, it saves a little more desk width and a few dollars, and loses the arrow cluster entirely, so arrows live on an Fn layer. Both boards share the same honest noise limit of linear rather than silenced switches. Two adjustable feet let you set the typing angle, which matters more on a board this small because your wrists sit closer together.\n\nBest for the shallowest desks where mechanical feel still matters and budget is tight. The caveat is twofold: the 60% layout removes arrows and the function row, and the stated compatibility list names older Windows versions, which marks this as a long running budget model.",
    "specs": [
      "60% layout, 61 keys",
      "Detachable USB-C cable",
      "Linear red switches, two tilt feet"
    ],
    "pros": [
      "Cheapest mechanical board in this guide",
      "Detachable cable, the usual first failure point",
      "Smallest footprint of any pick here",
      "Adjustable feet set the typing angle"
    ],
    "cons": [
      "No arrow keys or function row at 60%",
      "Linear switches are not silenced",
      "Compatibility list names very old Windows versions"
    ],
    "bestFor": "The shallowest desk that still wants mechanical keys"
  },
  {
    "id": "best-small-quiet-keyboards-7",
    "rank": 7,
    "badge": "Best Budget Quiet Combo",
    "name": "MangoEra Compact Wireless Keyboard and Mouse Combo",
    "price": "$19.99",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/31tjRXGHb9L._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0H2VJ3L26?tag=deskfinds0d-20",
    "description": "The MangoEra is the only pick here that quietens the mouse as well as the keyboard, which matters because a loud mouse click carries further in a small room than most typing does. It is an 83 key compact layout on low noise membrane keys, paired with a quiet click mouse, and both share a single 2.4 GHz receiver so only one USB port is used.\n\nIt ranks last on mechanism rather than value. Membrane keys are quiet because the dome absorbs the impact, but they have to bottom out to register reliably, which tires the hand over a long session in a way the scissor switch boards above do not. The listing names shared offices, libraries, bedrooms and late night work directly, which is a fair description of where it belongs. Power is one AAA cell for the keyboard and one AA for the mouse, neither included.\n\nBest for a dorm room or a library desk being set up cheaply where both the keyboard and the mouse need to stay silent. The caveat is that the batteries are not in the box, so budget for those, and membrane keys are the least satisfying mechanism in this guide to type on all day.",
    "specs": [
      "83 key compact layout",
      "Low noise membrane keys, quiet click mouse",
      "Shared 2.4 GHz receiver, one USB port"
    ],
    "pros": [
      "Quietens the mouse as well as the keyboard",
      "Cheapest pick here and includes a mouse",
      "One receiver serves both devices",
      "Auto sleep stretches the single cells"
    ],
    "cons": [
      "Membrane keys must bottom out to register",
      "Batteries are not included",
      "No Bluetooth, so a USB port is required"
    ],
    "bestFor": "A dorm or library desk that needs silent keys and clicks"
  }
];

export interface BuyingCriterion { criterion: string; explanation: string; }
export const buyingCriteria: BuyingCriterion[] = [
  {
    "criterion": "Linear switches are not silent switches",
    "explanation": "This is the single most common misunderstanding in the quiet keyboard market. A red switch is linear, which means it travels straight down with no tactile bump and no click mechanism, so it is quieter than a tactile or clicky switch. It is not dampened, so the keycap still bottoms out against the housing with an audible knock, and in a bedroom that knock is what wakes someone. A genuinely quiet mechanical switch is described as silent or silenced and has rubber or foam dampening fitted inside the housing, often alongside factory lubrication. Read the switch name in the listing: words like linear or red alone mean quieter, while silent, silenced, dampened or sound absorbing mean the noise has actually been engineered out."
  },
  {
    "criterion": "Key travel distance as a noise control",
    "explanation": "Noise comes from a keycap decelerating at the end of its stroke, so the shorter the stroke, the less energy there is to make a sound. This is why scissor switch boards are the quietest mechanism available without dampening: the keys move a fraction of what a mechanical switch moves. The published figure to look for is board height, since a low profile body forces short travel. One pick here states 0.2 inches at the front rising to 0.57 inches at the rear, which is laptop territory. A board that does not publish height or travel and is visibly thick in the photo will have full travel, whatever the switch type, and will be correspondingly louder."
  },
  {
    "criterion": "Whether the mouse is quiet too",
    "explanation": "Buyers solve the keyboard and then discover the clicking is the part that irritates a roommate, because a mouse click is a single sharp transient rather than a soft stream of keystrokes and carries further across a small room. Only one pick here addresses it, pairing low noise membrane keys with a quiet click mouse on a shared receiver. If you are buying a keyboard alone, check your existing mouse before assuming the problem is solved, and if you are buying a combo, look for the words silent click or quiet click applied specifically to the mouse rather than to the set as a whole, since marketing routinely applies one claim to both."
  },
  {
    "criterion": "Body rigidity and resonance",
    "explanation": "Two boards with identical switches can sound different because the case either absorbs the impact or amplifies it. A thin plastic shell with empty space under the plate acts as a soundbox and produces a hollow rattle under fast typing, while a rigid plate, a metal frame or internal foam deadens it. Makers rarely publish this directly, so look for clues: a stated metal or aluminium frame, a mention of sound dampening material, factory pre-lubed switches, or a board described as having a solid base. On a wired budget board, pressing the centre of the case in the photo is not possible, so brand descriptions of a solid base are the only signal available."
  },
  {
    "criterion": "Keycap material against years of use",
    "explanation": "Keycaps come in two plastics, and the difference shows up after a year rather than on day one. ABS is cheaper and develops a shiny, slightly greasy patch where your fingers land most, while PBT has a coarser texture that resists that shine and holds its finish far longer. One pick here specifies double injection PBT rated through a 50 million keystroke test, which is a genuine durability claim rather than a style note. Double injection or double shot also means the legend is moulded from a second piece of plastic rather than printed on top, so it cannot wear off. Look for PBT and double shot or double injection in the keycap description, and treat an unspecified keycap as ABS with printed legends."
  }
];

export interface HowWeEvaluatedItem { title: string; description: string; }
export const howWeEvaluated: HowWeEvaluatedItem[] = [
  {
    "title": "The actual noise mechanism",
    "description": "We separated scissor switch boards, undampened linear mechanical boards and factory silenced mechanical boards, and scored on which of the three a board really is rather than on how often the listing uses the word quiet."
  },
  {
    "title": "Published travel and body height",
    "description": "Where a maker states board height or key travel we used it directly, since a low profile body physically limits how much noise a keystroke can produce regardless of switch marketing."
  },
  {
    "title": "Compact footprint, verified",
    "description": "Every pick had to be a genuinely compact layout rather than a full size board described as space saving, so boards retaining a numpad were excluded from this guide entirely."
  },
  {
    "title": "Power and connection practicality",
    "description": "Battery figures, device counts and whether a board is wired, 2.4 GHz, Bluetooth or all three were read from the specification list and weighted for a small desk serving more than one machine."
  },
  {
    "title": "Build signals for resonance and wear",
    "description": "Keycap material, legend method, frame rigidity and any stated dampening or pre-lubrication were credited, since these decide both how a board sounds and how it looks after a year."
  }
];

export interface HowToChooseSection { subheading: string; intro?: string; table?: { headers: string[]; rows: string[][] }; cards?: { label: string; text: string }[]; note?: string; }
export const howToChoose: HowToChooseSection[] = [
  {
    "subheading": "By How Quiet the Room Has to Be",
    "intro": "Start with the person who will hear it, because that sets the mechanism and rules out most of this list.",
    "table": {
      "headers": ["Your room", "Recommended pick"],
      "rows": [
        ["Bedroom with someone asleep", "Keychron B1 Pro, scissor keys with almost no travel"],
        ["Shared office or open plan", "Kensington KB435 Wireless Compact Keyboard"],
        ["Shared room but mechanical feel wanted", "Keychron K8, with silenced dampened switches"],
        ["Own room, moderate noise fine", "surmen 65% Mechanical Keyboard with Linear Red Switches"],
        ["Library or dorm, mouse noise too", "MangoEra Compact Wireless Keyboard and Mouse Combo"]
      ]
    }
  },
  {
    "subheading": "By Budget",
    "intro": "Price tracks mechanism closely here, and the jump to genuinely silenced mechanical is the expensive one.",
    "table": {
      "headers": ["Price range", "Recommended pick", "What the money buys"],
      "rows": [
        ["Under $20", "MangoEra Compact Wireless Keyboard and Mouse Combo", "Quiet membrane keys and a quiet click mouse"],
        ["$25 to $27", "Snpurdiri 60% Wired Mechanical Keyboard", "Mechanical travel with a detachable USB-C cable"],
        ["Around $30", "surmen 65% Mechanical Keyboard", "Mechanical plus arrow keys and PBT keycaps"],
        ["$34 to $36", "Perixx PERIBOARD-429 Wired Mini Backlit Keyboard", "Quiet scissor keys, a backlight and no battery"],
        ["$39 to $45", "Kensington KB435 or Keychron B1 Pro", "Four device switching, or 1200 hours and web remapping"],
        ["Over $80", "Keychron K8 TKL Wireless Mechanical Keyboard", "Factory silenced mechanical switches with real travel"]
      ]
    }
  },
  {
    "subheading": "Scissor Switch vs Silenced Mechanical",
    "intro": "This is the genuine fork in the quiet keyboard market, and the two answers feel completely different under the hand.",
    "cards": [
      {
        "label": "Scissor switch",
        "text": "A plastic scissor mechanism guides a key through a very short stroke, the same design laptops use, so there is simply not much movement available to make noise. Boards are thin, light and cheap to make quiet, and the tradeoff is a shallow typing feel some people find vague. In this roundup that covers the Keychron B1 Pro, the Kensington KB435 and the Perixx PERIBOARD-429."
      },
      {
        "label": "Silenced mechanical",
        "text": "A full travel mechanical switch gets rubber or foam dampening fitted inside the housing and is usually factory pre-lubed, so you keep the deep stroke and lose most of the impact noise. Boards are thicker and cost considerably more. Here that is only the Keychron K8, since the surmen and Snpurdiri boards use undampened linear switches that are quieter but not silenced."
      }
    ],
    "note": "Most buyers should default to the scissor switch Keychron B1 Pro, and step up to the Keychron K8 only if mechanical travel is something you actively want rather than tolerate."
  },
  {
    "subheading": "By Connection and Number of Machines",
    "intro": "A second axis that has nothing to do with noise but narrows the list just as sharply.",
    "table": {
      "headers": ["Your setup", "Recommended pick"],
      "rows": [
        ["Four machines, one keyboard", "Kensington KB435, three Bluetooth plus a dongle"],
        ["Mac, Windows and Linux in rotation", "Keychron B1 Pro, with native support for all three"],
        ["Three devices with mechanical feel", "Keychron K8, Bluetooth 5.1 or USB-C wired"],
        ["One permanent desk, nothing to charge", "Perixx PERIBOARD-429 or Snpurdiri 60%, both wired"],
        ["Laptop plus a mouse, no spare ports", "MangoEra combo, one receiver for both devices"]
      ]
    }
  },
  {
    "subheading": "For a Dorm Room Desk Specifically",
    "intro": "The hardest version of this problem: a roommate four feet away, often asleep, and a shallow desk.",
    "cards": [
      {
        "label": "Look for",
        "text": "A scissor switch or dampened mechanism rather than a linear one, because a roommate at close range will hear keys bottoming out. The mouse needs to be quiet too, since a click carries further than typing. A compact footprint without a numpad frees desk width, and a backlight lets you work without the overhead light on, which is usually the bigger complaint."
      },
      {
        "label": "In this comparison",
        "text": "The MangoEra combo is the direct answer on a student budget because it silences both the keys and the mouse clicks and names dorm rooms in its own listing. If the budget stretches, the Keychron B1 Pro is quieter still thanks to its 0.2 inch front height, and the Perixx PERIBOARD-429 adds the white backlight that lets you type with the room lights off."
      }
    ]
  },
  {
    "subheading": "When to Spend More",
    "cards": [
      {
        "label": "Spend more if",
        "text": "You want mechanical travel and silence at the same time, which only the Keychron K8 delivers here through genuinely dampened switches, and there is no cheap substitute for that engineering. Spend more also if one keyboard has to serve several machines, where the Kensington KB435 holds four devices with an encrypted link, or if you want eight months per charge and browser based remapping from the Keychron B1 Pro."
      },
      {
        "label": "Save if",
        "text": "The board serves one machine on a permanent desk. The Perixx PERIBOARD-429 gives you quiet scissor keys, a backlight and no battery to manage for well under the wireless picks, and the MangoEra combo covers a dorm desk including a quiet mouse for less again. Device switching and programmable keys change nothing if the keyboard never moves."
      }
    ]
  }
];

export interface FaqItem { q: string; a: string; }
export const faq: FaqItem[] = [
  {
    "q": "Are red switch keyboards actually quiet?",
    "a": "Quieter, not quiet. Red switches are linear, so they have no tactile bump and no click mechanism, which removes the sharpest part of the sound. The keycap still bottoms out against the housing, and that knock is clearly audible in a quiet room. For a genuinely quiet mechanical board you need switches described as silent or silenced, which have dampening material fitted inside, as the Keychron K8 does with its Silent K Pro Red switches. The surmen and Snpurdiri boards here use undampened linear reds and are honestly middle ground."
  },
  {
    "q": "What is the quietest type of keyboard I can buy?",
    "a": "A low profile scissor switch board, because the keys travel so little that there is almost no impact energy to turn into sound. The Keychron B1 Pro is the clearest example here at 0.2 inches high at the front. Membrane boards are also quiet, since the rubber dome absorbs the impact, which is what the MangoEra combo relies on. The tradeoff with both is typing feel: neither gives you the travel a mechanical board does, and membrane keys have to bottom out to register reliably."
  },
  {
    "q": "What is the most common mistake buying a quiet keyboard?",
    "a": "Buying a linear mechanical board and expecting silence, usually because a listing uses the word quiet about switches that have no dampening at all. The second mistake is solving the keyboard and forgetting the mouse, since a single sharp click carries further across a small room than a stream of keystrokes. Read the switch name rather than the marketing adjective, and if a roommate is the reason you are shopping, consider a combo such as the MangoEra that quietens both."
  },
  {
    "q": "Will a quiet keyboard work for gaming as well as typing?",
    "a": "Yes, and two picks here are explicit about it. The Kensington KB435 names gaming alongside report writing in its own description, and the surmen 65% is sold as a gaming board with full 68 key anti ghosting so simultaneous presses all register. What a quiet board will not give you is adjustable actuation or rapid trigger, which need magnetic switches that are not dampened. For competitive play in a shared room, the Keychron K8 with silenced switches and a 1000 Hz wired polling rate is the better compromise."
  },
  {
    "q": "How do I make an existing keyboard quieter without replacing it?",
    "a": "On a mechanical board the two effective changes are adding dampening and reducing resonance. Switch level dampening rings sit under each keycap and shorten the downstroke slightly, which cuts the bottom out noise, and a layer of foam inside the case stops the hollow rattle an empty shell produces. A desk mat under the keyboard also helps more than people expect, because much of what you hear is the case transmitting into the desk surface. On a membrane or scissor board there is little to improve, since the noise is already near the mechanism's floor."
  },
  {
    "q": "Do these keyboards last as long as noisier ones?",
    "a": "Durability tracks keycap and switch quality rather than noise. The surmen board publishes double injection PBT keycaps rated through a 50 million keystroke test, which is the strongest wear claim in this guide, and PBT resists the shiny patches that appear on cheaper ABS caps after a year. Scissor switch boards give each key its own independent mechanism, as the Perixx PERIBOARD-429 notes, which keeps the feel even as the board ages. The parts that usually fail first on any of them are a fixed cable or a sealed battery, which is why the Snpurdiri detachable USB-C cable is worth noting."
  }
];

export const relatedGuides = [
  { "href": "/guide/best-small-keyboards", "title": "Best Small Keyboards" },
  { "href": "/guide/best-quiet-ergonomic-keyboards", "title": "Best Quiet Ergonomic Keyboards" },
  { "href": "/guide/best-mechanical-keyboards-for-quiet-typing-office", "title": "Best Quiet Mechanical Keyboards for the Office" },
  { "href": "/guide/best-quiet-mechanical-keyboard-switches", "title": "Best Quiet Mechanical Keyboard Switches" },
  { "href": "/guide/best-small-mechanical-keyboards", "title": "Best Small Mechanical Keyboards" }
];
