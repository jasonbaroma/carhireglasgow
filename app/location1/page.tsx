"use client";

import { SiteTemplatePage } from "@/components/site-template-page";
import { buildLocationLinks } from "@/lib/location-links";

const trustCards = [
  { title: "Quick local response", stat: "Same-week replies" },
  { title: "Easy collection planning", stat: "Flexible pickup windows" },
  { title: "Built for city and motorway travel", stat: "Support for mixed journeys" },
];

const featureStats = [
  {
    badge: "Convenient",
    value: "Good for town trips",
    label: "A hire car can take the pressure off short journeys across Paisley, especially when your own car is unavailable or not suited to the job.",
  },
  {
    badge: "Airport route",
    value: "Handy for early departures",
    label: "Paisley works well for customers heading toward the airport or nearby travel corridors who want a clean, simple pickup plan.",
  },
  {
    badge: "Flexible",
    value: "Useful for families and movers",
    label: "Choose a car with the space you need for bags, shopping, or a few boxes without overcomplicating the hire.",
  },
  {
    badge: "Local support",
    value: "Advice for Renfrewshire roads",
    label: "We can help you think through route choices, parking, and the best vehicle for a mixture of town streets and faster links.",
  },
];

const faqs = [
  { question: "Is Paisley a good place to collect a hire car for airport travel?", answer: "Yes. Paisley is well placed for airport-related journeys, so it is a practical starting point when you want an easy pickup before an early departure or a connection across the west side." },
  { question: "What type of vehicle works well around Paisley town centre?", answer: "A compact car is often the easiest option for the town centre because it is simpler to park and manage in tighter streets, especially on busy days." },
  { question: "Can I hire for a short local delivery or errand run?", answer: "Yes, many people book for local errands, shopping runs, or small deliveries. The key is choosing a vehicle with enough space for what you need to move." },
  { question: "Do you help with route planning around the M8?", answer: "We can point you toward a sensible vehicle choice if your journey includes motorway access. That way you can focus on comfort, load space, and a smoother drive." },
  { question: "Can I arrange a car for family use in Paisley?", answer: "Yes. If you need a car for family plans, we can help you pick something with the right balance of space, comfort, and easy driving around town." },
];

export default function LocationPage() {
  return (
    <SiteTemplatePage
      locations={buildLocationLinks("Paisley")}
      trustCards={trustCards}
      featureStats={featureStats}
      faqs={faqs}
      heroBadgeText="Paisley car hire"
      heroTitle="Car Hire Glasgow for Paisley trips and day-to-day travel"
      heroSubtitle="Choose a practical hire car in Paisley for town centre errands, school runs, airport connections, and everyday journeys across Renfrewshire."
      heroButtonText="Book Now"
      heroImage={{ slot: "location1-image1", src: "/images/location1-image1.jpeg", alt: "A compact SUV parked near Paisley town centre on a rainy day" }}
      supportImage={{ slot: "location1-image2", src: "/images/location1-image2.jpeg", alt: "A couple loading luggage into an estate car in Paisley" }}
      imageOverlayKicker="Paisley collection"
      imageOverlayTitle="Handy for local errands and airport runs"
      imageOverlayDescription="A sensible hire car makes it easier to move between the town centre, nearby estates, and fast links toward the airport corridor."
      bookingCardKicker="Book in Paisley"
      bookingCardDescription="Sort a vehicle that fits your plans in Paisley, whether you are heading into town, crossing to nearby business parks, or setting off early for the airport."
      bookingCardPill1="Town centre access"
      bookingCardPill2="Airport-friendly trips"
      featureSectionKicker="Why hire here"
      featureSectionTitle="Practical car hire for Paisley and beyond"
      featureSectionDescription="Paisley suits a hire car that can handle a mix of local roads, retail traffic, and quick runs toward the airport or the M8. Car Hire Glasgow keeps the booking simple and the vehicle choice focused on what you will actually use.

If your day includes loading stops, family travel, or a business visit, we can help you choose something that feels easy to drive and simple to park. The aim is to make collection, use, and return feel organised rather than rushed."
      featureSectionButtonText="See vehicles"
      contentSectionKicker="Paisley hire info"
      contentSectionTitle="Car Hire Glasgow in Paisley made clear and straightforward"
      contentSectionParagraph1="If you are hiring in Paisley, it helps to think about how your day will unfold. Some customers need a tidy car for local appointments and shopping, while others need something with more room for luggage or moving gear between homes and storage."
      contentSectionParagraph2="Paisley is well placed for airport trips and quick access to main roads, so many hires are planned around practical timing. That is why Car Hire Glasgow focuses on easy coordination and vehicles that suit both short hops and longer runs."
      contentSectionParagraph3="A smaller model can be useful around the town centre and busier parking areas, while a slightly larger car may suit family plans or work-related use. The right choice depends on the roads you will use and how much you need to carry."
      contentSectionParagraph4="We keep the process direct so you can arrange a vehicle without losing time on unnecessary detail. That makes it easier to get from collection to the road with confidence."
      infoContentSectionKicker="Coverage"
      infoContentSectionTitle="Where our Paisley vehicle hire fits best"
      infoContentBlock1Title="Town centre collection plans"
      infoContentBlock1Body="Paisley’s centre can be busy at the usual shopping and commuting times, so it helps to plan your pickup carefully. A vehicle that is easy to handle through local traffic can make a noticeable difference if you need to nip between appointments or run errands."
      infoContentBlock2Title="Airport and business park travel"
      infoContentBlock2Body="Customers often hire in Paisley for early departures, workplace visits, and short transfers across the west side of the city region. A reliable car with sensible luggage space keeps those journeys comfortable and more organised."
      infoContentBlock3Title="Nearby residential moves"
      infoContentBlock3Body="If you are shifting items between flats, houses, or storage spots, a practical hire vehicle helps with loading and parking in tighter streets. It is a useful option when you want extra space without committing to something oversized."
      localGuideSectionKicker="Local guide"
      localGuideSectionTitle="Useful hiring advice for Paisley drivers"
      localGuideSectionDescription="Paisley car hire works best when you consider parking, road access, and how you will connect to the wider Renfrewshire network. A little planning can save time on collection day and make the rest of the journey feel calmer."
      localGuideContentKicker="Planning tips"
      localGuideContentTitle="How to hire a car in Paisley without the rush"
      localGuideContentParagraph1="Paisley traffic often flows differently depending on whether you are heading toward the town centre, the airport side, or the main road network. If your route includes short stays and several stops, look for a vehicle that is easy to park and simple to turn around in tighter spaces."
      localGuideContentParagraph2="It also helps to think about where you will head after pickup. Customers heading toward business parks, residential areas, or the airport corridor usually benefit from a clear collection plan so they can leave on time and avoid unnecessary detours."
      localGuideBlock1Title="Keep parking in mind"
      localGuideBlock1Body="Central Paisley can be awkward at busier times, so choose a car that suits the parking space you are likely to use. If you are loading bags or boxes, a sensible boot shape matters as much as overall size."
      localGuideBlock2Title="Match the car to your route"
      localGuideBlock2Body="For quick local journeys, a smaller vehicle can feel easier to place on the road. For airport runs or trips toward the motorway, comfort and stable handling become more useful than keeping the car as compact as possible."
      faqSectionKicker="Questions"
      faqSectionTitle="Paisley car hire FAQs"
      faqSectionDescription="A few quick answers to help with planning, collection, and choosing the right vehicle in Paisley."
      ctaKicker="Get moving"
      ctaTitle="Book Paisley car hire with confidence"
      ctaDescription="Tell us what you are planning and we will help you choose a vehicle that fits Paisley roads, local parking, and your schedule."
      ctaButtonText="Reserve today"
      headerButtonText="Book Now"
    />
  );
}
