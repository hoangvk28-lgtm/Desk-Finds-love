import { productBox } from "@/lib/product-box";
import type { Guide } from "@/data/guides";

export const projectorThrowDistanceChartGuide: Guide = {
  title: "Projector Throw Distance Chart: Screen Size by Throw Ratio (2026)",
  metaTitle: "Projector Throw Distance Chart",
  slug: "projector-throw-distance-chart",
  categorySlug: "compact-home-office",
  subcategorySlug: "projectors",
  description:
    "Projector throw distance chart mapping throw ratio to screen size in feet, with the width-not-diagonal formula and where short and ultra short throw begin.",
  mainKeyword: "projector throw distance chart",
  subKeywords: [
    "throw ratio calculator",
    "how far to place a projector",
    "short throw ratio range",
    "100 inch screen projector distance",
    "ultra short throw distance"
  ],
  heroImage: "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?q=80&w=1200&auto=format&fit=crop",
  thumbnailImage: "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?q=80&w=800&auto=format&fit=crop",
  lastUpdated: "2026-12-03",
  author: "Jamie Cole",
  readTime: "9 min",
  recommendedProductIds: [],
  relatedGuideSlugs: [
    "best-short-throw-projectors",
    "best-ultra-short-throw-projectors",
    "best-4k-short-throw-projectors",
    "best-small-projectors",
    "projector-small-room-desk-corner-placement",
    "desk-size-chart",
    "monitor-size-chart"
  ],
  faq: [
    {
      question: "How do I calculate projector throw distance?",
      answer:
        "Multiply the image width by the throw ratio. The formula is D = W x R, where D is the distance from the lens to the screen and W is the image width. The number people get wrong is W: throw ratio is based on image width, not the screen diagonal that screens are sold by. For a 16:9 image, width is the diagonal multiplied by about 0.872, so a 100-inch screen is roughly 87 inches or 7.26 feet wide.",
    },
    {
      question: "How far from the screen for a 100-inch image?",
      answer:
        "It depends entirely on the projector's throw ratio, and the spread is enormous. At a ratio of 1.2, which is close to the most common standard-throw design, a 100-inch 16:9 image needs about 8.7 feet. A short-throw projector at 0.8 needs 5.8 feet, and an ultra short throw at 0.25 needs about 1.8 feet. Find your model's rated throw ratio before measuring anything.",
    },
    {
      question: "Where does short throw end and ultra short throw begin?",
      answer:
        "There is no formal standard, and the sources genuinely disagree. One reference puts short throw at a ratio of 0.4 or less, while BenQ describes ultra short throw as needing under 3.3 feet for a 100-inch image, which works out to roughly 0.46. In practice treat anything under about 0.4 as ultra short throw, 0.4 to 1.0 as short throw, and 1.0 to 2.0 as standard. The published ratio on the spec sheet is what matters, not the marketing label.",
    },
    {
      question: "What does a throw ratio range like 1.2 to 3.0 mean?",
      answer:
        "It means the projector has a zoom lens, and the two figures are the closest and furthest positions that will fill the same screen. Apply the formula to each end: for a 100-inch 16:9 image at 7.26 feet wide, a 1.2 to 3.0 lens can sit anywhere from about 8.7 feet to 21.8 feet away. A zoom range gives you placement flexibility, which is worth paying for in a room where the mounting position is fixed.",
    },
    {
      question: "Does throw distance change for a 4:3 or 16:10 screen?",
      answer:
        "Yes, because the formula uses image width and a different aspect ratio produces a different width for the same diagonal. A 4:3 image is wider relative to its diagonal than a 16:9 one, so the same projector sits further back for the same diagonal number. The chart below is calculated for 16:9, which covers almost all home and small-office use. For any other ratio, work out the actual image width first and then multiply by the throw ratio.",
    },
    {
      question: "Can I just move the projector closer to get a smaller image?",
      answer:
        "Within the lens's range, yes, and that is exactly what the formula describes. Outside it, no: moving closer than the lens allows produces an image that cannot be focused, not merely a smaller one. This is why a standard-throw projector cannot be rescued by pushing it against a wall, and why a small room needs a short or ultra short throw model rather than a cheaper standard one placed awkwardly.",
    }
  ],
  sections: [
    {
      heading: "",
      body: `> **Quick answer:** Distance = image width x throw ratio. Throw ratio uses the image **width**, not the diagonal the screen is sold by. For 16:9, width is the diagonal times 0.872, so a 100-inch screen is 7.26 feet wide. At a 1.2 throw ratio that puts the projector 8.7 feet back; at 0.25 it is 1.8 feet back.

## Projector Throw Distance Chart (16:9 screens)

Distance from lens to screen, in feet, for each screen diagonal:

| Throw ratio | 60" | 80" | 100" | 120" | 150" |
|---|---|---|---|---|---|
| 0.25 (ultra short) | 1.1 ft | 1.5 ft | 1.8 ft | 2.2 ft | 2.7 ft |
| 0.5 (short) | 2.2 ft | 2.9 ft | 3.6 ft | 4.4 ft | 5.4 ft |
| 0.8 (short) | 3.5 ft | 4.6 ft | 5.8 ft | 7.0 ft | 8.7 ft |
| 1.0 | 4.4 ft | 5.8 ft | 7.3 ft | 8.7 ft | 10.9 ft |
| 1.2 (standard) | 5.2 ft | 7.0 ft | 8.7 ft | 10.5 ft | 13.1 ft |
| 1.5 (standard) | 6.5 ft | 8.7 ft | 10.9 ft | 13.1 ft | 16.3 ft |
| 2.0 (long) | 8.7 ft | 11.6 ft | 14.5 ft | 17.4 ft | 21.8 ft |

Every figure above is the formula applied directly, not an estimate: image width equals diagonal times 16 divided by the square root of 337, then multiplied by the throw ratio. The 16:9 widths behind the columns are 52.3", 69.7", 87.2", 104.6" and 130.7" respectively.

Measure from the lens, not the back of the chassis or the wall behind it. On a long-bodied projector that difference is several inches, and on a ceiling mount it is the measurement that decides whether the image overshoots the screen.`,
    },
    {
      heading: "Working Backwards From Your Room",
      body: `Most buyers have a fixed distance and need to know what screen it supports, which is the same formula rearranged. Divide your available distance by the throw ratio to get the image width, then divide that width by 0.872 to get the diagonal a screen would be sold as.

| Your available distance | At ratio 0.5 | At ratio 1.2 | At ratio 1.5 |
|---|---|---|---|
| 3 ft | 83" diagonal | 34" diagonal | 28" diagonal |
| 5 ft | 138" diagonal | 57" diagonal | 46" diagonal |
| 8 ft | 220" diagonal | 92" diagonal | 73" diagonal |
| 10 ft | 275" diagonal | 115" diagonal | 92" diagonal |
| 12 ft | 330" diagonal | 138" diagonal | 110" diagonal |

The pattern this exposes is the whole argument for short throw in a small room. At 5 feet of available distance, a standard 1.2 projector gives you a 57-inch image, which is a large television rather than a cinema. The same 5 feet with a 0.5 short throw lens gives 138 inches. Nothing about brightness or resolution changes that arithmetic.

### A short throw and an ultra short throw, for scale

${productBox([{"label": "Short throw", "name": "BenQ TH671ST 1080p Short Throw Projector", "text": "A short throw 1080p model with 3000 lumens, built to fill a large image from a few feet back rather than across a room.", "asin": "B076MHKTFH", "image": "https://m.media-amazon.com/images/I/41ThgS0VZ-L._SL500_.jpg"}, {"label": "Ultra short throw", "name": "Optoma ML1080UST Ultra Short Throw 1080p Projector", "text": "An ultra short throw design meant to sit almost against the wall, which is the only practical option when the room offers under a few feet of distance.", "asin": "B0DZK6PFRJ", "image": "https://m.media-amazon.com/images/I/41ueS4cVjUL._SL500_.jpg"}])}`,
    },
    {
      heading: "Throw Ratio Categories, and Why the Labels Disagree",
      body: `The category names are vendor conventions rather than a published standard, which is why two projectors both called short throw can need very different distances.

| Label | Typical ratio | 100" image needs |
|---|---|---|
| Ultra short throw | under about 0.4 | under 3 ft |
| Short throw | about 0.4 to 1.0 | 3 to 7.3 ft |
| Standard throw | about 1.0 to 2.0 | 7.3 to 14.5 ft |
| Long throw | above 2.0 | over 14.5 ft |

Two honest caveats. The boundaries above are compiled from vendor guidance and a general reference, and those sources do not agree: one puts the short throw cutoff at 0.4 or less, while BenQ's description of ultra short throw as under 3.3 feet for a 100-inch image works out to about 0.46. And at the far end, long throw is genuinely open-ended, with specialist lenses reaching ratios as high as 7.5 for auditorium use.

The reliable approach is to ignore the label and read the ratio. BenQ notes that around 1.13:1 is the most common standard-throw design, and a current laser model publishes 1.13 to 1.47, which tells you precisely what it needs. A projector that advertises short throw without publishing a ratio has not told you anything you can measure.`,
    },
    {
      heading: "Three Things the Chart Does Not Cover",
      body: `1. **Lens shift and keystone are not the same as throw.** Throw ratio fixes how large the image is at a given distance. Lens shift moves that image up, down or sideways without distorting it, and digital keystone correction squares up an angled image by cropping pixels, which costs sharpness. Check for optical lens shift if the projector cannot sit centred on the screen.

2. **Mounting height changes the geometry, not the distance.** A ceiling-mounted projector still needs the distance the formula gives, but it also needs a vertical offset that puts the image on the screen rather than above or below it. That offset is published separately as a percentage, and it is the second measurement to check after throw.

3. **Ultra short throw is unforgiving about the surface.** Projecting from a foot away means light hits the screen at a steep angle, so any ripple or texture in the surface shows as a visible band. Ultra short throw setups generally need a rigid screen rather than a pull-down fabric one, which is a real cost to budget for alongside the projector.`,
    }
  ],
};
