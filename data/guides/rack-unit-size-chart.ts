import { productBox } from "@/lib/product-box";
import type { Guide } from "@/data/guides";

export const rackUnitSizeChartGuide: Guide = {
  title: "Rack Unit Size Chart: 1U to 48U in Inches and mm (2026)",
  metaTitle: "Rack Unit Size Chart: 1U to 48U",
  slug: "rack-unit-size-chart",
  categorySlug: "compact-home-office",
  subcategorySlug: "storage",
  description:
    "Rack unit size chart converting 1U to 48U into inches and millimetres, with 19-inch and 10-inch widths, hole spacing, and why depth is not standardised.",
  mainKeyword: "rack unit size chart",
  subKeywords: [
    "how tall is 1U",
    "rack unit in inches",
    "19 inch rack dimensions",
    "10 inch rack size",
    "server rack U height"
  ],
  heroImage: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1200&auto=format&fit=crop",
  thumbnailImage: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=800&auto=format&fit=crop",
  lastUpdated: "2026-12-03",
  author: "Jamie Cole",
  readTime: "8 min",
  recommendedProductIds: [],
  relatedGuideSlugs: [
    "best-small-server-racks-for-home",
    "best-small-server-racks",
    "best-10-inch-rack-mounts-for-mini-pcs",
    "best-network-switches-for-10-inch-racks",
    "best-half-server-racks",
    "best-server-rack-keyboard-trays",
    "desk-size-chart",
    "best-nas-for-small-businesses"
  ],
  faq: [
    {
      question: "How tall is 1U in inches?",
      answer:
        "One rack unit is 1.75 inches, or 44.45 mm. The figure comes from the 19-inch rack format standardised as EIA-310, where the mounting hole pattern repeats every 1.75 inches. Every multiple follows from it: 2U is 3.5 inches, 4U is 7 inches, and 12U is 21 inches.",
    },
    {
      question: "Is a 10-inch rack the same standard as a 19-inch rack?",
      answer:
        "No. The 19-inch format is the one defined by EIA-310, and it is what server and enterprise gear is built to. A 10-inch rack uses the same 1.75-inch rack unit for height, so U counts translate directly, but its narrower mounting width is a de facto format for small network gear rather than part of that standard. A 19-inch switch will not fit a 10-inch rack.",
    },
    {
      question: "Why is rack depth not in the chart?",
      answer:
        "Because depth is genuinely not standardised. EIA-310 fixes the width and the vertical hole pattern, and leaves depth to the manufacturer, which is why two 12U racks can differ by a foot. Depth is the measurement you have to read off the specific product listing every time, and the one most commonly responsible for a rack that technically fits the equipment but not the room.",
    },
    {
      question: "What does half rack mean?",
      answer:
        "It usually describes equipment that occupies half the width of a 19-inch rack, around 9.5 inches, so two units can sit side by side in one U of space. There is no formal specification for it, so two half-rack devices from different makers may not actually pair in the same shelf. It is a separate idea from a half-height rack, which means a cabinet with roughly half the U count of a full one.",
    },
    {
      question: "How many U do I need for a home network?",
      answer:
        "A typical home setup lands between 6U and 12U. Budget 1U for a switch, 1U for a patch panel, 1U for a router or firewall, 1U to 2U for a small NAS, and 1U for a power strip, then add at least 1U of empty space for airflow and 1U to 2U of growth. That is why 6U and 8U are the most common small rack sizes sold, and 12U is the usual step up.",
    },
    {
      question: "Do I measure the rack or the equipment in U?",
      answer:
        "Both, and they use the same unit, which is what makes the arithmetic easy. A rack is sold by how many U of mounting space it provides, and each device states how many U it consumes. The mistake to avoid is filling every U: leave a unit of clear space above anything that runs warm, since rack gear exhausts into the cabinet rather than straight out of it.",
    }
  ],
  sections: [
    {
      heading: "",
      body: `> **Quick answer:** 1U = 1.75 inches = 44.45 mm. Multiply by the U count for any rack: 6U is 10.5 inches, 12U is 21 inches, 42U is 73.5 inches. The 19-inch rack width is set by the EIA-310 standard; depth is not standardised at all and must be read from each listing.

## Rack Unit Size Chart

| Rack units | Inches | Millimetres | Typical use |
|---|---|---|---|
| 1U | 1.75" | 44.45 mm | Switch, patch panel, router, shelf |
| 2U | 3.5" | 88.9 mm | Small NAS, UPS, amplifier |
| 4U | 7" | 177.8 mm | Tower NAS on a shelf, larger UPS |
| 6U | 10.5" | 266.7 mm | Small home network rack |
| 8U | 14" | 355.6 mm | Home network with room to grow |
| 9U | 15.75" | 400.05 mm | Wall-mount cabinet |
| 12U | 21" | 533.4 mm | Small office rack |
| 15U | 26.25" | 666.75 mm | Under-desk floor cabinet |
| 18U | 31.5" | 800.1 mm | Half-height floor rack |
| 24U | 42" | 1066.8 mm | Mid-height floor rack |
| 27U | 47.25" | 1200.15 mm | Tall office rack |
| 42U | 73.5" | 1866.9 mm | Full-height data centre rack |
| 48U | 84" | 2133.6 mm | Extended full-height rack |

The arithmetic is exact: U count multiplied by 1.75 inches. Any discrepancy you see on a product page is the cabinet's own frame, feet, castors or roof adding to the external height, which is always greater than the usable mounting height.`,
    },
    {
      heading: "Rack Widths: 19-Inch, 10-Inch and Half Rack",
      body: `Height is the easy measurement because one unit means the same thing everywhere. Width is where the formats diverge, and getting it wrong means equipment that physically cannot mount.

| Format | Front panel width | What it holds |
|---|---|---|
| 19-inch (EIA-310) | 19" (482.6 mm) | Standard server, network and AV equipment |
| 19-inch mounting holes | 18.3125" (465.1 mm) centre to centre | The actual rail spacing inside a 19" rack |
| 10-inch mini rack | roughly 10" | Small switches, mini PCs, Raspberry Pi gear |
| Half rack | roughly 9.5" | Two devices side by side in one 19" U |

Two points worth being precise about. First, the 19 inches describes the front panel, not the hole spacing: the rails are 18.3125 inches apart centre to centre, which is why a panel overhangs the rails slightly. Second, the 19-inch format is the one EIA-310 actually defines. The 10-inch mini rack reuses the same 1.75-inch rack unit for height, so U counts translate directly, but its width is a de facto convention for small network hardware rather than part of that standard. Equipment built for one width does not fit the other.

### A 10-inch rack and a 19-inch rack, for scale

${productBox([{"label": "10-inch mini rack", "name": "GeeekPi 8U Network Rack, 10 inch Mini Server Rack", "text": "An 8U mini rack built for the 10-inch width, which suits small switches, mini PCs and single-board computers rather than 19-inch server gear.", "asin": "B0FBFDZD4C", "image": "https://m.media-amazon.com/images/I/31iRiz4rmgL._SL500_.jpg"}, {"label": "Shallow 6U mini rack", "name": "Tecmojo 10 inch Mini Server Rack, 6U", "text": "A 6U cabinet at only 7.87 inches deep, which is the measurement that decides whether a rack fits a cupboard or under a desk.", "asin": "B0F4JZ9YJW", "image": "https://m.media-amazon.com/images/I/419QlHf4BLL._SL500_.jpg"}])}`,
    },
    {
      heading: "The Hole Pattern, and Why U Boundaries Matter",
      body: `Inside a 19-inch rack the mounting holes are not evenly spaced. They run in a repeating group with centre-to-centre gaps of 0.5 inch, 0.625 inch and 0.625 inch, which adds up to exactly 1.75 inches before the pattern starts again. That uneven grouping is deliberate: it marks where each rack unit begins and ends.

The practical consequence is that equipment must be mounted on U boundaries. If you fit a device one hole out of alignment, every device above it is also offset, and a 1U gap you were counting on disappears. Most racks mark the U boundaries on the rail, and the convention is to count from the bottom upward.

This is also why a 1U device is never quite 1.75 inches tall in reality. Makers build them slightly under, commonly around 1.72 inches, so the unit clears its neighbours instead of binding against them. Treat the chart above as the space each device claims, not its exact physical height.`,
    },
    {
      heading: "Depth: The Measurement the Standard Leaves Out",
      body: `EIA-310 fixes the rack width and the vertical hole pattern. It does not specify depth, and no other standard does either, which is why two cabinets with the same U count can differ by a foot or more.

That makes depth the figure to check first on any small rack, and it has to come from the specific listing rather than the format name. A 10-inch mini rack might be under 8 inches deep, while a 19-inch cabinet intended for servers can run past 30 inches. Three things depend on it:

1. **Does the deepest device fit?** Measure your longest piece of equipment including its cable bend radius at the back, not just the chassis.
2. **Does the cabinet fit the room?** A rack that clears a cupboard on paper often fails once the door has to close behind cables.
3. **Can you reach the back?** A shallow wall-mount rack is far easier to work in than a deep one pushed against a wall.

### How to size a rack in four steps

1. **List every device and its U count**, including a patch panel and a power strip, which buyers routinely forget.
2. **Add 1U above anything that runs warm** for airflow, since rack gear exhausts into the cabinet.
3. **Add 1U to 2U of growth.** A rack filled on day one is a rack you replace within a year.
4. **Multiply the total by 1.75 inches** to get the mounting height, then check the cabinet's depth and external height separately against the space you have.`,
    }
  ],
};
