import { productBox } from "@/lib/product-box";
import type { Guide } from "@/data/guides";

export const keyboardSwitchForceChartGuide: Guide = {
  title: "Keyboard Switch Force Chart: Actuation Weight in Grams (2026)",
  metaTitle: "Keyboard Switch Force Chart: Grams",
  slug: "keyboard-switch-force-chart",
  categorySlug: "desk-setup",
  subcategorySlug: "desk-accessories",
  description:
    "Keyboard switch force chart in grams for Cherry MX switches, explaining actuation force against bottom-out force and why published numbers disagree.",
  mainKeyword: "keyboard switch force chart",
  subKeywords: [
    "Cherry MX actuation force grams",
    "switch weight comparison",
    "how heavy are Cherry MX Red",
    "linear vs tactile switch force",
    "keyboard switch gram weight"
  ],
  heroImage: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?q=80&w=1200&auto=format&fit=crop",
  thumbnailImage: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?q=80&w=800&auto=format&fit=crop",
  lastUpdated: "2026-12-03",
  author: "Jamie Cole",
  readTime: "9 min",
  recommendedProductIds: [],
  relatedGuideSlugs: [
    "keyboard-size-chart",
    "best-small-mechanical-keyboards",
    "best-mechanical-keyboards",
    "best-quiet-mechanical-keyboard-switches",
    "best-small-gaming-keyboards",
    "best-small-quiet-keyboards",
    "best-mechanical-keyboard-layouts-explained",
    "keycap-size-chart",
    "best-ergonomic-keyboards-for-typing"
  ],
  faq: [
    {
      question: "How many grams is a Cherry MX Red switch?",
      answer:
        "45g at the actuation point, which is 2mm into a 4mm travel. The number buyers often miss is the bottom-out force, which a switch chart puts at around 60g for the Red, so pressing a key fully takes noticeably more effort than the headline figure suggests. Both numbers are real and they describe different moments in the keypress.",
    },
    {
      question: "Why do sources give different gram figures for the same switch?",
      answer:
        "Because they are quoting different points in the travel, and sometimes different units. For Cherry MX Blue, PC Gamer lists 60g at the tactile bump while Deskthority lists 50 cN actuation and 60 cN tactile force. Both are describing the same switch: one is reporting the peak at the bump, the other the point where the keypress registers. When a chart gives a single number without saying which point it measures, treat it as unverified.",
    },
    {
      question: "Is cN the same as grams?",
      answer:
        "Close enough for choosing a keyboard, but not identical. Switch specifications often use centinewtons, and 1 cN equals about 1.02 gram-force, so a 50 cN switch is roughly a 51g switch. Manufacturers and enthusiast wikis mix the two units freely, which is one reason published figures appear to disagree when they actually agree. If a figure looks oddly precise, such as 45.0, it has probably been converted.",
    },
    {
      question: "Does a lighter switch reduce finger fatigue?",
      answer:
        "Usually yes for long typing sessions, but only up to a point. A lighter actuation force means less work per keystroke, which adds up over thousands of presses. Going too light causes a different problem: accidental presses from resting your fingers on the keys, which is why very light switches suit gaming more than prose. Most typists land comfortably in the 45g to 55g actuation range.",
    },
    {
      question: "What switch weight is best for gaming?",
      answer:
        "Lighter and linear, which is why the Cherry MX Speed Silver exists at 45g with a short 1.2mm actuation point rather than the usual 2mm. Shorter travel plus a light spring means the key registers sooner with less force. For typing the same switch can feel twitchy, so if one keyboard has to do both jobs, a standard 45g linear is the better compromise than a dedicated speed switch.",
    },
    {
      question: "Can I change the switch weight on my keyboard?",
      answer:
        "Only if the board is hot-swappable, which means the switches sit in sockets rather than being soldered to the circuit board. On a hot-swap board you pull the switches out with a puller and fit a different weight, which is the cheapest way to change how a keyboard feels without replacing it. On a soldered board the weight is fixed for the life of the keyboard unless you are willing to desolder every switch.",
    }
  ],
  sections: [
    {
      heading: "",
      body: `> **Quick answer:** Most Cherry MX switches actuate between 45g and 60g. Red, Brown and Speed Silver are 45g, Blue is around 50g, and Black is 60g. Every one of those figures is the actuation force, not the force to press the key fully down, which is typically 10g to 15g higher.

## Cherry MX Switch Force Chart

| Switch | Type | Actuation force | Peak / bottom-out | Actuation point |
|---|---|---|---|---|
| Cherry MX Red | Linear | 45g | around 60g | 2mm |
| Cherry MX Speed Silver | Linear | 45g | not published | 1.2mm |
| Cherry MX Brown | Tactile | 45g | around 55g at the bump | 2mm |
| Cherry MX Blue | Clicky | around 50g | around 60g at the bump | 2mm |
| Cherry MX Black | Linear | 60g | not published | 2mm |

Two honest caveats about this table. The Blue figure is where published sources diverge: one major outlet lists 60g while an enthusiast reference lists 50 cN actuation with 60 cN at the tactile bump, and the difference is which point in the travel is being reported rather than a disagreement about the switch. And the peak figures are less consistently published than the actuation figures, so the ones above are given as approximate on purpose.

Cherry is the range worth charting because its figures are documented across multiple independent sources. For Gateron, Kailh and the growing field of house-brand switches, published data is patchy: the clearest third-party figure available is Kailh Red at 50g actuation, and comparison spreadsheets covering Gateron variants are incomplete enough that their numbers should be treated as rough rather than specifications.`,
    },
    {
      heading: "Actuation Force vs Bottom-Out Force",
      body: `This is the distinction that makes switch charts confusing, and understanding it is most of what you need.

A mechanical switch does not have one weight. The spring gets stiffer as the key travels, so the force rises continuously from the first touch to the bottom of the stroke. Specifications pick out particular moments:

| Term | What it measures | Why it matters |
|---|---|---|
| Actuation force | The force at the point the keypress registers | What the switch feels like to type on normally |
| Actuation point | How far down that happens, in mm | Shorter means the key registers sooner |
| Peak force | The highest force in the stroke, at the tactile bump on tactile and clicky switches | What your finger pushes through on a Brown or Blue |
| Bottom-out force | The force with the key pressed fully down | What you feel if you type heavily |

A typist who presses keys lightly experiences the actuation force. A typist who bottoms out every key, which is most people, experiences something closer to the bottom-out figure. That is why a 45g Cherry MX Red can feel heavier in practice than the number suggests, and why comparing two switches on actuation force alone can mislead.

### A hot-swap board, which lets you change the weight later

${productBox([{"label": "Hot-swap 65% board", "name": "RK ROYAL KLUDGE RK68 Mechanical Keyboard, 65% Compact", "text": "A compact board with socketed switches, so the switch weight can be changed with a puller rather than being fixed for the life of the keyboard.", "asin": "B0D9YCWS31", "image": "https://m.media-amazon.com/images/I/41Se1JAnumL._SL500_.jpg"}, {"label": "Hot-swap 75% board", "name": "AULA F75 Pro Wireless Mechanical Keyboard, 75% Hot Swappable", "text": "A 75% layout with hot-swap sockets, which keeps the function row and arrow keys while still allowing a switch change.", "asin": "B0D14N2QZF", "image": "https://m.media-amazon.com/images/I/41gvYA4qsmL._SL500_.jpg"}])}`,
    },
    {
      heading: "Switch Weight by What You Do",
      body: `Force interacts with switch type, so pick the type first and then the weight within it.

| Your situation | Target actuation force | Switch example |
|---|---|---|
| Long typing sessions, prose and email | 45g to 50g | Cherry MX Red or Brown |
| Typing with a tactile cue, shared room | 45g, tactile | Cherry MX Brown |
| Competitive gaming, fast repeated presses | 45g with short travel | Cherry MX Speed Silver |
| Heavy typist who bottoms out hard | 60g | Cherry MX Black |
| You rest fingers on keys and get stray presses | 60g | Cherry MX Black |
| You want clicky feedback and share no walls | around 50g, clicky | Cherry MX Blue |

### Why heavier is sometimes the right answer

The instinct is to buy the lightest switch available, and for a lot of people that is wrong. If you rest your hands on the keyboard between thoughts, a 45g switch registers presses you did not intend, and a 60g switch does not. Heavier switches also suit people who type forcefully, because the spring absorbs some of the impact rather than letting your fingers hit the bottom at full speed.

### Why the actuation point matters as much as the weight

Two switches at identical 45g can feel completely different if one registers at 2mm and the other at 1.2mm. A shorter actuation point means less finger movement per keystroke, which is the real mechanism behind gaming switches. It also means less margin for error, which is why a shorter actuation point is harder to type accurately on until you adapt.`,
    },
    {
      heading: "How to Use This Chart Without Being Misled",
      body: `1. **Check which force a listing is quoting.** If it gives one number and no actuation point, you cannot tell whether it is actuation, peak or bottom-out. A specification that names both a force and a millimetre figure is the one to trust.
2. **Watch the units.** A figure in cN is roughly the same number in grams, since 1 cN is about 1.02 gram-force, but a converted figure can look misleadingly precise.
3. **Treat non-Cherry figures as approximate.** Independent data for Gateron, Kailh and house-brand switches is thin, and the comparison tables circulating for them contain gaps and question marks.
4. **Buy hot-swap if you are unsure.** A socketed board lets you try a different weight for the price of a switch set instead of a new keyboard, which is far cheaper than guessing right first time.
5. **Do not compare a tactile switch to a linear one on actuation force alone.** A 45g tactile switch has a bump above that figure to push through, so it feels heavier than a 45g linear switch even though the headline number matches.`,
    }
  ],
};
