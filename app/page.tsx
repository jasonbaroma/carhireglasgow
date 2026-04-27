import type { Metadata } from "next";

import { SiteTemplatePage } from "@/components/site-template-page";
import { buildLocationLinks } from "@/lib/location-links";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

const trustCards = [
  { title: "Local experience", stat: "Glasgow-focused support" },
  { title: "Easy collections", stat: "Clear pickup planning" },
  { title: "Practical choices", stat: "Vehicles for real journeys" },
];

const featureStats = [
  {
    badge: "Practical",
    value: "Cars suited to the trip",
    label: "Choose a vehicle that fits your plans, whether you need something compact for city streets or a bit more space for luggage and passengers.",
  },
  {
    badge: "Local",
    value: "Support that knows Glasgow",
    label: "Get guidance shaped around busy junctions, parking pressure, and the best way to plan a smooth collection or return.",
  },
  {
    badge: "Convenient",
    value: "Booking that stays simple",
    label: "The process is kept tidy and practical, so you can arrange hire without unnecessary calls or confusing steps.",
  },
  {
    badge: "Flexible",
    value: "Useful for many journeys",
    label: "Ideal for moving items, visiting clients, airport runs, or everyday local travel when your own car is not the best option.",
  },
];

const faqs = [
  { question: "What kind of car is best for Glasgow city driving?", answer: "A smaller car is often the easiest choice for the city centre and busy neighbourhood streets, especially if parking is tight. If you have passengers or luggage, a slightly larger model may be more comfortable." },
  { question: "Can I arrange a vehicle for a same-day need?", answer: "If we have availability, short notice bookings may be possible. It is best to get in touch as soon as you know your plans so we can guide you to the most suitable option." },
  { question: "Is your service suitable for moving items or shopping runs?", answer: "Yes, many customers hire for practical jobs like collecting furniture, carrying boxes, or handling bigger shopping trips. The key is choosing a vehicle that gives you enough room for the load." },
  { question: "Do you help with pickup planning around busy roads?", answer: "We can point you toward a sensible collection approach, especially if you are working around main routes or busy local streets. That helps keep the handover straightforward." },
  { question: "Can I hire a car for travel outside Glasgow?", answer: "Yes, plenty of customers use hire cars for journeys beyond the city. Just tell us where you are heading so we can help you pick a car that suits the distance and road type." },
];

export default function Home() {
  return (
    <SiteTemplatePage
      locations={buildLocationLinks()}
      trustCards={trustCards}
      featureStats={featureStats}
      faqs={faqs}
      heroBadgeText="Trusted local vehicle hire"
      heroTitle="Car Hire Glasgow for everyday journeys and bigger plans"
      heroSubtitle="Choose Car Hire Glasgow for straightforward bookings, local support, and vehicles suited to city driving, moving days, business trips, and weekend travel across the wider Glasgow area."
      heroButtonText="Book Now"
      heroImage={{ slot: "image1", src: "/images/image1.jpeg", alt: "A modern family hatchback parked on a Glasgow city street" }}
      supportImage={{ slot: "image2", src: "/images/image2.jpeg", alt: "A car hire handover with keys being exchanged beside a rental vehicle" }}
      imageOverlayKicker="Flexible booking"
      imageOverlayTitle="Pick the right car without the hassle"
      imageOverlayDescription="Simple collection, clear guidance, and vehicles ready for practical trips across Glasgow and beyond."
      bookingCardKicker="Easy to arrange"
      bookingCardDescription="Tell us what you need, choose the vehicle that suits the job, and set up collection without unnecessary back-and-forth."
      bookingCardPill1="Quick confirmation"
      bookingCardPill2="Local pickup support"
      featureSectionKicker="Why choose us"
      featureSectionTitle="Vehicle hire built around real Glasgow travel"
      featureSectionDescription="Car Hire Glasgow keeps the process direct, so you can sort transport without losing time to long forms or vague options. Whether you are heading into the city centre, crossing the river, or planning a route out toward the commuter belt, the focus stays on practical vehicles and a smooth handover.

The service suits a wide range of uses, from household errands to business appointments and short notice journeys. Helpful local advice, sensible vehicle choices, and a booking process that stays clear at every step make it easier to get on the road with confidence."
      featureSectionButtonText="Check availability"
      contentSectionKicker="About the service"
      contentSectionTitle="A straightforward way to hire a car in Glasgow"
      contentSectionParagraph1="Car Hire Glasgow is set up for people who want a vehicle without a complicated setup. The emphasis is on clear options, helpful communication, and cars that are easy to use for local routes, outer-ring journeys, and stop-start traffic through the centre."
      contentSectionParagraph2="If you are planning a move, a work appointment, or a family trip, we can help you choose something sensible for the job. That means thinking about luggage space, parking, fuel use, and how the vehicle will handle the roads you actually drive."
      contentSectionParagraph3="Glasgow travel often means mixing city streets with motorway links and tighter residential roads, so a well-matched hire car can save time and stress. Our approach is to keep the choice practical and the handover easy to understand."
      contentSectionParagraph4="You can also use the service as a convenient backup when your own car is unavailable. For short notice needs or planned bookings, Car Hire Glasgow keeps things focused on getting you moving with minimal fuss."
      infoContentSectionKicker="Service areas"
      infoContentSectionTitle="Car Hire Glasgow coverage across the city and nearby routes"
      infoContentBlock1Title="Central and west end trips"
      infoContentBlock1Body="We regularly support hires for customers moving around the city centre, west end, and surrounding neighbourhoods. These journeys often need a vehicle that is easy to park, simple to load, and comfortable in traffic that can change quickly through the day."
      infoContentBlock2Title="Commuter and business travel"
      infoContentBlock2Body="For work meetings, site visits, or regular commuting, we can help you choose a car that feels calm on motorway stretches and sensible for repeated runs across Greater Glasgow. It is a good fit when time matters and you need a reliable routine."
      infoContentBlock3Title="Collections near major routes"
      infoContentBlock3Body="If you are planning around the M8, M74, or other key links, we keep pickup planning practical so the handover fits your day. That makes it easier to combine a collection with errands, deliveries, or a quick return after work."
      localGuideSectionKicker="Local guide"
      localGuideSectionTitle="Helpful car hire advice for Glasgow drivers"
      localGuideSectionDescription="Hiring a car in Glasgow is usually easiest when you match the vehicle to the road ahead. A compact model can be useful for busy streets and tight parking, while a larger option may suit shopping runs, family plans, or moving items between districts."
      localGuideContentKicker="Before you hire"
      localGuideContentTitle="Plan your Glasgow hire around traffic, parking, and route choice"
      localGuideContentParagraph1="Glasgow driving is often a mix of dense city traffic, roundabouts, tunnel approaches, and motorway access. If your route includes the centre or popular retail areas, a smaller car can make parking and turning easier. For longer journeys, it helps to think about boot space, comfort, and how much time you will spend on faster roads."
      localGuideContentParagraph2="It is also worth planning where you will collect and return the vehicle, especially if your day already includes meetings or shopping stops. Near busy districts, a little extra time can make the whole process smoother, particularly if you are heading toward main roads after pickup."
      localGuideBlock1Title="Choose for the roads you will use"
      localGuideBlock1Body="If your day stays close to the centre, you may prefer something compact and easy to place in a bay. For trips toward the suburbs or out toward the motorways, comfort and luggage space become more important than keeping the car small."
      localGuideBlock2Title="Make return planning easy"
      localGuideBlock2Body="Try to time your collection so you are not rushing through peak traffic or squeezing a return between other errands. A planned handover works best when you already know where you will park, refuel, and head off next."
      faqSectionKicker="FAQs"
      faqSectionTitle="Common questions about car hire in Glasgow"
      faqSectionDescription="Here are a few quick answers to help you plan your booking and choose the right vehicle for your trip."
      ctaKicker="Ready when you are"
      ctaTitle="Book with Car Hire Glasgow today"
      ctaDescription="Tell us what you need, and we will help you line up a practical vehicle for work, travel, or everyday use across Glasgow."
      ctaButtonText="Start booking"
      headerButtonText="Book Now"
    />
  );
}
