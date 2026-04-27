"use client";

import { SiteTemplatePage } from "@/components/site-template-page";
import { buildLocationLinks } from "@/lib/location-links";

const trustCards = [
  { title: "Handy scheduling", stat: "Evening and weekend enquiries" },
  { title: "Practical hire choices", stat: "Useful for everyday errands" },
  { title: "Ready for wider travel", stat: "Routes suited to longer trips" },
];

const featureStats = [
  { badge: "Shopping", value: "Handy for retail park runs", label: "East Kilbride’s shopping areas are easier to manage when you have a car with a sensible boot and space for larger purchases." },
  { badge: "Residential", value: "Good for moving items", label: "If you are shifting boxes, bags, or household gear, a practical hire car can save time on short local journeys." },
  { badge: "Commute", value: "Comfortable on regular routes", label: "A calm, easy-to-handle car suits repeated trips across East Kilbride and the wider south Lanarkshire road network." },
  { badge: "Flexible", value: "Useful for mixed schedules", label: "Ideal when your day includes appointments, shopping stops, and a return trip all in one plan." },
];

const faqs = [
  { question: "Is East Kilbride a good place for a retail or shopping hire?", answer: "Yes. The area is well suited to shopping-focused bookings because many customers need a car with enough space for larger purchases and a straightforward return plan." },
  { question: "What kind of vehicle suits East Kilbride’s residential roads?", answer: "A car that is easy to park and comfortable on short local trips usually works best, especially if you will be moving between estates, schools, and shops." },
  { question: "Can I use the hire car for a commuting routine?", answer: "Absolutely. Many customers hire for regular work travel, and a sensible vehicle can make repeated trips across the south side much easier to manage." },
  { question: "Is there a good option for moving boxes or bulky bags?", answer: "Yes, we can help you choose a car with enough room for the load you have in mind. It is often worth prioritising boot space over size alone." },
  { question: "Can I combine shopping and longer journeys in one hire?", answer: "That is a common reason to book. A practical vehicle can handle retail park stops and then continue comfortably onto longer routes afterwards." },
];

export default function LocationPage() {
  return (
    <SiteTemplatePage
      locations={buildLocationLinks("East Kilbride")}
      trustCards={trustCards}
      featureStats={featureStats}
      faqs={faqs}
      heroBadgeText="East Kilbride car hire"
      heroTitle="Car Hire Glasgow for East Kilbride and nearby journeys"
      heroSubtitle="Book a car in East Kilbride for retail park visits, residential moves, commuting, and smooth access to south-side routes."
      heroButtonText="Book Now"
      heroImage={{ slot: "location2-image1", src: "/images/location2-image1.jpeg", alt: "A sleek SUV parked near a retail park in East Kilbride" }}
      supportImage={{ slot: "location2-image2", src: "/images/location2-image2.jpeg", alt: "A customer getting into a compact rental car in East Kilbride" }}
      imageOverlayKicker="East Kilbride trips"
      imageOverlayTitle="Built for shopping, commuting, and home moves"
      imageOverlayDescription="A practical hire car helps with retail park collections, family errands, and everyday travel across South Lanarkshire."
      bookingCardKicker="Arrange your hire"
      bookingCardDescription="East Kilbride is a strong fit for customers who want an organised pickup and a vehicle that works well for shopping, commuting, and local transport needs."
      bookingCardPill1="Retail park access"
      bookingCardPill2="Commuter ready"
      featureSectionKicker="Why it works here"
      featureSectionTitle="Reliable vehicle hire for East Kilbride"
      featureSectionDescription="East Kilbride customers often need a car that fits a busy routine: shopping runs, home visits, office travel, and longer south-side routes. Car Hire Glasgow keeps the choice practical, so you can focus on the journey rather than the paperwork.

If you are loading bags from the retail parks or heading out toward surrounding towns, the right vehicle helps keep the day organised. We can guide you toward something easy to drive, easy to park, and sensible for the distance you plan to cover."
      featureSectionButtonText="View options"
      contentSectionKicker="East Kilbride hire info"
      contentSectionTitle="Car Hire Glasgow in East Kilbride with a practical focus"
      contentSectionParagraph1="East Kilbride is the kind of place where a hire car often needs to do a little of everything. You might be collecting shopping, heading to a business appointment, or carrying items between home and storage, so flexibility matters."
      contentSectionParagraph2="The area’s retail parks and residential estates can involve plenty of short stops, which makes an easy-to-park vehicle especially useful. Car Hire Glasgow helps you choose something that suits both the day’s errands and any longer journey you have planned."
      contentSectionParagraph3="If you are commuting or using the car for family plans, comfort and luggage space can matter just as much as size. The aim is to match the vehicle to the type of driving you will actually be doing."
      contentSectionParagraph4="That approach keeps things straightforward and reduces the chance of hiring something too large, too small, or awkward for the roads ahead."
      infoContentSectionKicker="Coverage"
      infoContentSectionTitle="Where East Kilbride car hire fits best"
      infoContentBlock1Title="Retail park collections"
      infoContentBlock1Body="East Kilbride’s shopping districts are ideal for a hire vehicle when you need extra room for larger purchases. A tidy car with a useful boot can make those stops less awkward and help you get home in one run."
      infoContentBlock2Title="Family and residential use"
      infoContentBlock2Body="From school runs to household errands, the area’s layout suits a car that is easy to drive between neighbourhoods and simple to leave in standard parking spaces. It is a practical choice for busy weekly routines."
      infoContentBlock3Title="South-side travel links"
      infoContentBlock3Body="If your plan includes neighbouring towns or longer cross-city routes, a comfortable hire car gives you a better balance of space and control on mixed roads. It is especially helpful when you want one vehicle for several different tasks."
      localGuideSectionKicker="Local guide"
      localGuideSectionTitle="Planning a hire in East Kilbride"
      localGuideSectionDescription="A good East Kilbride hire starts with the route you have in mind. Retail parks, residential streets, and commuter roads each favour slightly different vehicles, so it is worth deciding what matters most before you book."
      localGuideContentKicker="Local guidance"
      localGuideContentTitle="Choose a car that suits East Kilbride’s mix of roads and stops"
      localGuideContentParagraph1="East Kilbride is well known for shopping trips and residential travel, so a hire car should feel easy to use for short, frequent journeys. If your day includes loading larger purchases, look for enough boot space and a layout that makes packing simple without feeling oversized in car parks."
      localGuideContentParagraph2="For commuters or anyone heading beyond the town, a car with a comfortable ride and steady road manners can be a better fit than the smallest option available. It keeps the journey calmer when you are moving between local roads and faster links."
      localGuideBlock1Title="Think about parking first"
      localGuideBlock1Body="East Kilbride offers plenty of parking around retail and business areas, but busy periods can still make a compact, easy-to-place car useful. If you are carrying purchases, make sure the boot opening and rear space suit the job."
      localGuideBlock2Title="Plan for more than one stop"
      localGuideBlock2Body="Many hires here work best when the car can handle a shopping stop, a family visit, and a return journey in the same day. Choosing a vehicle with good visibility and enough comfort helps the whole trip feel less rushed."
      faqSectionKicker="FAQs"
      faqSectionTitle="East Kilbride car hire questions"
      faqSectionDescription="Quick answers for customers planning local hires, shopping runs, and commuter trips in East Kilbride."
      ctaKicker="Ready to book"
      ctaTitle="Hire a car in East Kilbride today"
      ctaDescription="Choose a practical vehicle with Car Hire Glasgow and keep your East Kilbride plans moving without unnecessary delays."
      ctaButtonText="Book your car"
      headerButtonText="Book Now"
    />
  );
}
