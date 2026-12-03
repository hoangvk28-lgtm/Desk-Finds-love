import { productBox } from "@/lib/product-box";
import type { Guide } from "@/data/guides";

export const safeFireRatingChartGuide: Guide = {
  title: "Safe Fire Rating Chart: UL 72 Classes and What They Protect (2026)",
  metaTitle: "Safe Fire Rating Chart: UL 72 Classes",
  slug: "safe-fire-rating-chart",
  categorySlug: "small-room-storage",
  subcategorySlug: "storage",
  description:
    "Safe fire rating chart covering UL 72 Class 350, 150 and 125, the interior temperature each allows, and how to tell a real rating from a tested-up-to claim.",
  mainKeyword: "safe fire rating chart",
  subKeywords: [
    "UL 72 Class 350",
    "fireproof safe rating explained",
    "UL Class 125 digital media safe",
    "1 hour 1700F safe rating",
    "safe fire rating for documents"
  ],
  heroImage: "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?q=80&w=1200&auto=format&fit=crop",
  thumbnailImage: "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?q=80&w=800&auto=format&fit=crop",
  lastUpdated: "2026-12-03",
  author: "Jamie Cole",
  readTime: "9 min",
  recommendedProductIds: [],
  relatedGuideSlugs: [
    "best-small-fireproof-safes",
    "best-small-fireproof-and-waterproof-safes",
    "best-small-safes-for-documents",
    "best-small-fireproof-safes-for-cash",
    "best-small-safes-for-home",
    "best-small-tl-15-safes",
    "best-small-tl-30-safes",
    "best-small-safes"
  ],
  faq: [
    {
      question: "What does UL Class 350 mean on a safe?",
      answer:
        "It means the safe was tested under UL 72 and held its interior below 350F for the rated time. That threshold is set for paper, because paper begins to char well above it, and the rating says nothing about digital media. A Class 350 safe can keep documents intact while the inside gets hot enough to ruin a USB drive or a hard disk sitting next to them.",
    },
    {
      question: "What rating do I need for USB drives and hard disks?",
      answer:
        "Class 125, or Class 150 at a minimum, rather than the Class 350 that most household safes carry. Class 125 limits the interior to 125F and also caps humidity at 80%, which matters because moisture destroys media even when the temperature stays survivable. Buyer guidance from the safe industry is explicit that organisations storing digital media must specify Class 125 or Class 150 rather than relying on a paper rating.",
    },
    {
      question: "Is a safe that says tested up to 1700F the same as UL Classified?",
      answer:
        "No, and this is the most important distinction in the category. UL Classified or UL Listed means an independent laboratory ran the UL 72 procedure and the safe passed to a stated class and duration. Tested up to a temperature, with no class and no laboratory named, is the manufacturer describing its own testing. Both phrases appear on current listings and they are not equivalent claims.",
    },
    {
      question: "Does the fire rating cover water damage too?",
      answer:
        "No. UL 72 is a fire resistance standard and does not address water at all, so a fire rating tells you nothing about a flood or about the water used to put the fire out. Water protection is a separate claim, usually verified by ETL, and it comes with its own figures. One SentrySafe model, for example, is ETL Verified for 24 hours in water up to 8 inches deep, which is a submersion depth rather than full immersion.",
    },
    {
      question: "Why does the class matter more than the number of hours?",
      answer:
        "Because the hours and the class answer different questions. The duration tells you how long the protection lasts; the class tells you how hot the inside is allowed to get while it lasts. A 2-hour Class 350 safe protects paper for longer than a 1-hour Class 350 safe, but neither is suitable for digital media, because both allow the interior to reach 350F. Match the class to what you are storing first, then choose the duration.",
    },
    {
      question: "What is the drop test in a UL 72 rating?",
      answer:
        "It simulates a floor collapsing in a building fire. After the fire exposure, a Class 350 unit is dropped from height, with one industry buyer's guide describing a 30-foot drop, and must then be reheated and still keep its contents intact. It is the part of the standard that separates a safe which merely insulates from one that survives the building falling around it, and it is why a UL rating is harder to earn than a furnace test alone.",
    }
  ],
  sections: [
    {
      heading: "",
      body: `> **Quick answer:** UL 72 defines three classes by how hot the inside is allowed to get. Class 350 protects paper, Class 150 protects film, Class 125 protects digital media. Most household safes are Class 350, which means a flash drive stored inside can be destroyed while the documents survive. The furnace runs at roughly 1700F.

## Safe Fire Rating Chart (UL 72)

| Class | Max interior temperature | Intended contents | Extra conditions |
|---|---|---|---|
| Class 350 | 350F (177C) | Paper documents | Drop test after fire exposure |
| Class 150 | 150F (66C) | Film, microfilm, microfiche | Conditioned at least 12 hours before testing |
| Class 125 | 125F (52C) | Digital and magnetic media | Humidity also capped at 80% |

Each class is paired with a duration, written as something like 1-hour Class 350 or 2-hour Class 125. The duration is how long the safe holds that interior limit while the furnace runs at around 1700F. A longer duration with a weaker class is not an upgrade: a 2-hour Class 350 safe still lets the inside reach 350F, which is well past the point where a hard disk or USB drive stops working.

One honest note on Class 150. Sources disagree about what it is actually for: a general reference describes it as the rating for microfilm, microfiche and other film-based media, while a safe manufacturer's guidance links it to USB storage. Both agree on the 150F interior limit. If you are storing digital media and want certainty rather than interpretation, Class 125 is the unambiguous choice.`,
    },
    {
      heading: "UL Classified vs Tested Up To",
      body: `This is where most money is wasted in this category, because two very different claims use similar words and sit side by side on the same search results page.

| What the listing says | What it means |
|---|---|
| UL Classified, 1 hour at 1700F | An independent lab ran UL 72 and the safe passed to a stated class and duration |
| ETL Verified for 24 hours in water up to 8 inches | Intertek, another independent lab, verified a specific water claim |
| Tested up to 1800F for 60 minutes | The maker describes its own test; no class, no lab, no drop test implied |
| Fire-resistant, fireproof | Marketing language with no measurable content |

All four of these phrasings appear on current fireproof safe listings. The first two are third-party verified claims you can act on. The third is not necessarily false, and the safe may well perform, but nothing independent stands behind it and it does not tell you the interior temperature that was maintained, which is the only figure that decides whether your contents survive.

Practical test when reading a listing: look for a laboratory name (UL or ETL), a class, a duration and a temperature. A claim missing the class is incomplete, because a furnace temperature on its own describes the fire, not the protection.

### Two safes with third-party verified claims

${productBox([{"label": "UL Classified and ETL water verified", "name": "SentrySafe 1-Hour Fireproof Safe with Digital Keypad, 1.2 Cu Ft", "text": "UL Classified for 1 hour at 1700F and separately ETL Verified for 24 hours in water up to 8 inches deep, which is the pairing to look for.", "asin": "B005P12C5A", "image": "https://m.media-amazon.com/images/I/41mh1o+GzXL._SL500_.jpg"}, {"label": "Keypad floor safe", "name": "SentrySafe Fireproof and Waterproof Steel Home Safe with Keypad", "text": "The same UL Classified 1 hour at 1700F fire claim and ETL Verified water claim in a larger steel body for a cupboard or floor.", "asin": "B00CIA3JXU", "image": "https://m.media-amazon.com/images/I/51zTTyEpHuL._SL500_.jpg"}])}`,
    },
    {
      heading: "Matching the Class to What You Are Storing",
      body: `Work from the contents, not the price, because the class is the one specification you cannot compensate for later.

| What you are storing | Minimum class | Why |
|---|---|---|
| Passports, deeds, wills, cash | Class 350 | Paper tolerates 350F for the rated duration |
| Photographs and negatives | Class 150 | Film emulsion degrades far below paper's limit |
| USB drives, SSDs, memory cards | Class 125 | Flash media fails well under 350F |
| External hard disks | Class 125 | Magnetic media and the drive mechanism are both heat sensitive |
| Mixed documents and backups | Class 125 | The weakest item sets the requirement |

That last row is the one worth sitting with. A safe is rated for its interior, not per shelf, so a single USB stick in a Class 350 safe full of paper is protected to Class 350 and no better. If you keep a backup drive with your documents, the whole safe needs to be Class 125, or the drive needs a separate media-rated container inside it.

### A cheaper approach that actually works

If a Class 125 safe is beyond budget, the practical alternative is to stop storing digital media in the safe at all. Keep paper in a Class 350 safe, and keep backups off-site or in cloud storage, which survives a house fire by not being in the house. That is usually both cheaper and more reliable than buying a media-rated safe, and it removes the single point of failure.`,
    },
    {
      heading: "What the Fire Rating Does Not Tell You",
      body: `1. **Nothing about theft resistance.** Fire ratings and burglary ratings are separate standards with separate labels. A Class 350 fire safe can be carried out of a house by one person, which is why bolt-down holes and weight matter for theft and why the TL-15 and TL-30 burglary ratings exist as a different scale entirely.

2. **Nothing about water.** UL 72 does not test water, so fire protection and flood protection are two claims to check separately. Where a water claim exists it names a depth and a duration, such as 24 hours in 8 inches, and that is a submersion depth rather than full immersion. One current listing claims 72 hours fully submerged, which is a stronger claim but a manufacturer's own rather than a verified one.

3. **Nothing about the seal over time.** The fire protection in these safes comes from insulation and a gasket that expands with heat. Both age, and neither is inspected after the safe leaves the factory. A safe bought second-hand or stored in a damp garage for a decade carries the same printed rating and not necessarily the same performance.

4. **Nothing about how long you have.** The duration is measured from the start of a controlled furnace test with the safe at room temperature. A real fire does not follow that curve, and a safe in the room where the fire starts is exposed differently from one in a basement. Treat the rated hours as a comparison between safes, not a prediction about your house.`,
    }
  ],
};
