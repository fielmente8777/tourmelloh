import type { JourneyDay, Journey } from "../types";

/*
 * P21, the Spiritual Heritage & Wildlife Circuit: Varanasi, Maihar and Bandhavgarh.
 * Source: the client's PDF "Varanasi_Maihar_Bandhavgarh_Packages_Standard_Premium_Luxury_Final" (12 Dec 2026).
 * Unlike P01 to P20, each comfort level has its own length and day plan, so the record carries tierPlans;
 * the journey's own nights, days, overnights and itinerary are the Standard plan.
 * Park rules from the PDF (MP Tourism): core zones Tala, Magadhi and Khitauli open 1 Oct to 30 Jun, closed
 * 1 Jul to 30 Sep; no afternoon safaris on Wednesdays; closed on Holi and Diwali; original photo ID as used on MPOnline.
 */

const alwaysExcluded = ["Travel insurance", "Gratuities and personal expenses", "Anything not listed in your written quotation"];
const securityOnRequest = "On request, arranged and quoted separately.";
const photoOptional = "Optional: a professional photographer can be added on request.";
const parkRules =
  "Core-zone safaris run from 1 October to 30 June; the core zones are closed from 1 July to 30 September. There are no afternoon safaris on Wednesdays, and the park is closed on Holi and Diwali. Each guest carries the original government photo ID used for the MPOnline permit.";

// Day 2 is the same road day in every version: Kashi at dawn, the long drive, Maa Sharda Devi, then on to Bandhavgarh.
const day2 = (darshan: string, ropeway: string, arrival: string): JourneyDay => ({
  day: 2,
  title: "Kashi Vishwanath, Maihar and on to Bandhavgarh",
  place: "Varanasi, Maihar, Bandhavgarh",
  photo: "maihar-ropeway",
  blocks: [
    { kind: "visit", time: "Early morning", title: "Kashi Vishwanath and Kaal Bhairav", text: darshan },
    { kind: "travel", time: "Morning", title: "Check out and drive to Maihar", text: "After breakfast, the road to Maihar: about 300 km and six to seven hours, with lunch on the way." },
    { kind: "visit", time: "Afternoon", title: "Maa Sharda Devi, Maihar", text: ropeway },
    { kind: "arrival", time: "Late evening", title: "On to Bandhavgarh", text: arrival },
  ],
  overnight: "Bandhavgarh",
});

const standardDays: JourneyDay[] = [
  {
    day: 1,
    title: "Arrival in Varanasi and the evening aarti",
    place: "Varanasi",
    photo: "varanasi-aarti-night-wide",
    blocks: [
      { kind: "arrival", time: "On arrival", title: "Pick-up and check-in", text: "Your driver meets you at Varanasi airport or railway station and takes you to your hotel." },
      { kind: "experience", time: "Evening", title: "Boat ride and Ganga Aarti", text: "A boat along the ghats at dusk, with the Ganga Aarti at Dashashwamedh Ghat watched from the river." },
    ],
    overnight: "Varanasi",
  },
  day2(
    "An early darshan at Kashi Vishwanath, then a visit to Kaal Bhairav, before breakfast at the hotel.",
    "Darshan at the hilltop temple by ropeway or by the steps, subject to the temple's timings on the day.",
    "The drive continues to Bandhavgarh, arriving in the late evening. Check in at your jungle resort for dinner.",
  ),
  {
    day: 3,
    title: "Core-zone jungle safari",
    place: "Bandhavgarh",
    photo: "bandhavgarh-tiger-track",
    blocks: [
      { kind: "experience", time: "Early morning", title: "Core-zone jeep safari", text: "A safari in one of the core zones, Tala, Magadhi or Khitauli, with a naturalist, depending on the permit." },
      { kind: "rest", time: "Midday", title: "Meals and rest at the resort", text: "Breakfast and lunch at the resort, and a quiet afternoon." },
      { kind: "free", time: "Afternoon", title: "Nature trail", text: "An easy walk around the resort and the forest edge, where the resort offers one." },
    ],
    overnight: "Bandhavgarh",
  },
  {
    day: 4,
    title: "Departure",
    place: "Bandhavgarh",
    photo: "bandhavgarh-morning-light",
    blocks: [
      { kind: "departure", time: "Morning", title: "Breakfast and check-out", text: "Private drop to Varanasi, or to the railway station or airport you leave from, as agreed in your quotation." },
    ],
    overnight: "Departure day",
  },
];

const premiumDays: JourneyDay[] = [
  {
    day: 1,
    title: "Arrival, optional Sarnath and the evening aarti",
    place: "Varanasi",
    photo: "varanasi-aarti-night-wide",
    blocks: [
      { kind: "arrival", time: "On arrival", title: "Assisted pick-up and check-in", text: "You are met at Varanasi airport or railway station and taken to your deluxe hotel." },
      { kind: "visit", time: "Afternoon", title: "Sarnath, for early arrivals", text: "If you land early: the Dhamek Stupa and the Chaukhandi Stupa at Sarnath. The Sarnath Museum is closed on Fridays." },
      { kind: "experience", time: "Evening", title: "Boat ride and an unhurried aarti", text: "A boat along the ghats at dusk, staying on the river for the whole Ganga Aarti." },
    ],
    overnight: "Varanasi",
  },
  day2(
    "An unhurried darshan at Kashi Vishwanath, then Kaal Bhairav, before breakfast.",
    "Up to the temple by ropeway, which spares elders the climb of 1,063 steps, subject to the ropeway's timings on the day.",
    "A comfortable drive on to Bandhavgarh with refreshment stops, arriving late. Check in at your deluxe forest resort for dinner.",
  ),
  {
    day: 3,
    title: "Two core-zone safaris",
    place: "Bandhavgarh",
    photo: "bandhavgarh-tiger-track",
    blocks: [
      { kind: "experience", time: "Early morning", title: "Morning safari", text: "Into the core zone with a naturalist, through sal forest, grassland and rocky hills, with seats kept together for your family." },
      { kind: "rest", time: "Midday", title: "Hot lunch and rest", text: "Back at the resort for lunch and a rest through the heat of the day." },
      { kind: "experience", time: "Afternoon", title: "Afternoon safari", text: "A second core-zone drive as the light softens, then a family dinner at the resort." },
    ],
    overnight: "Bandhavgarh",
  },
  {
    day: 4,
    title: "A leisure day at the resort",
    place: "Bandhavgarh",
    photo: "bandhavgarh-kans-grass",
    blocks: [
      { kind: "free", time: "All day", title: "Leisure and a nature trail", text: "A slow day at the resort, with a nature trail around it. An extra safari can be booked on request, at extra cost." },
    ],
    overnight: "Bandhavgarh",
  },
  {
    day: 5,
    title: "Departure",
    place: "Bandhavgarh",
    photo: "bandhavgarh-morning-light",
    blocks: [
      { kind: "departure", time: "Morning", title: "Breakfast and departure transfer", text: "Private transfer to Varanasi, or to the railway station or airport you leave from, as agreed in your quotation." },
    ],
    overnight: "Departure day",
  },
];

const luxuryDays: JourneyDay[] = [
  {
    day: 1,
    title: "Arrival, a private boat and Banarasi dinner",
    place: "Varanasi",
    photo: "varanasi-aarti-night-wide",
    blocks: [
      { kind: "arrival", time: "On arrival", title: "Chauffeured pick-up", text: "Met at Varanasi airport or railway station and driven to a heritage riverfront property." },
      { kind: "experience", time: "Evening", title: "Private boat charter for the aarti", text: "A boat for your party alone along the ghats at dusk, with the Ganga Aarti watched from the river." },
      { kind: "experience", time: "Night", title: "Banarasi dinner", text: "A dinner of Banarasi dishes, chosen with you in advance." },
    ],
    overnight: "Varanasi",
  },
  day2(
    "Assisted darshan at Kashi Vishwanath, then Kaal Bhairav, before breakfast.",
    "Darshan at the hilltop temple by ropeway, with priority coordinated where the temple allows it, subject to timings on the day.",
    "Chauffeured on to Bandhavgarh and your luxury jungle lodge.",
  ),
  {
    day: 3,
    title: "Private core-zone tiger tracking",
    place: "Bandhavgarh",
    photo: "bandhavgarh-tiger-track",
    blocks: [
      { kind: "experience", time: "Early morning", title: "Private morning safari", text: "A vehicle for your party alone in Tala or Magadhi, with a senior naturalist, depending on the permit." },
      { kind: "rest", time: "Midday", title: "Meals at the lodge", text: "Lunch and rest at the lodge." },
      { kind: "experience", time: "Afternoon", title: "Private afternoon safari", text: "A second private drive, then an evening of wildlife stories by the fire." },
    ],
    overnight: "Bandhavgarh",
  },
  {
    day: 4,
    title: "A third safari and Bandhavgarh Fort",
    place: "Bandhavgarh",
    photo: "bandhavgarh-hills",
    blocks: [
      { kind: "experience", time: "Early morning", title: "Third private safari", text: "A drive aimed at the reserve's best tiger territories, with your naturalist." },
      { kind: "visit", time: "Late morning", title: "Bandhavgarh Fort", text: "A guided visit to the hilltop fort and the Shesh Shaiya, the reclining Vishnu, only when the forest department allows access." },
      { kind: "rest", time: "Afternoon", title: "Spa or leisure", text: "Time at the lodge. Spa treatments are booked and paid directly." },
    ],
    overnight: "Bandhavgarh",
  },
  {
    day: 5,
    title: "A leisure day in the forest",
    place: "Bandhavgarh",
    photo: "bandhavgarh-kans-grass",
    blocks: [
      { kind: "free", time: "All day", title: "Leisure and a nature walk", text: "An optional guided nature walk, and the rest of the day at the lodge. An extra private safari can be booked on request, at extra cost." },
    ],
    overnight: "Bandhavgarh",
  },
  {
    day: 6,
    title: "Departure",
    place: "Bandhavgarh",
    photo: "bandhavgarh-morning-light",
    blocks: [
      { kind: "free", time: "Early morning", title: "Optional morning walk", text: "A last walk at first light, if you would like one." },
      { kind: "departure", time: "Morning", title: "Breakfast and private transfer", text: "Chauffeured to the airport you fly from, as agreed in your quotation." },
    ],
    overnight: "Departure day",
  },
];

export const journeys: Journey[] = [
  {
    id: "P21",
    slug: "varanasi-maihar-bandhavgarh",
    status: "published",
    setup: "Three comfort levels of different lengths, from the client's package PDF of 12 Dec 2026",
    title: "Spiritual Heritage & Wildlife Circuit – Varanasi, Maihar & Bandhavgarh",
    route: "Varanasi, then by road to Maihar and on to Bandhavgarh Tiger Reserve",
    destinations: ["varanasi", "maihar", "bandhavgarh"],
    types: ["wildlife", "hindu-pilgrimage"],
    nights: 3,
    days: 4,
    durationNote: "Standard is 3 nights and 4 days, Premium 4 nights and 5 days, and Luxury 5 nights and 6 days, each with its own day plan.",
    overnights: [
      { place: "Varanasi", nights: 1 },
      { place: "Bandhavgarh", nights: 2 },
    ],
    suits:
      "Families and friends who want Kashi's aarti and darshan, the Maa Sharda Devi temple at Maihar and tiger country in one short private journey, and who are happy with one long road day.",
    style: "Private journey by road with all meals included: one night in Varanasi, then the forest at Bandhavgarh, with core-zone safaris and naturalists.",
    summary:
      "The Ganga Aarti from a boat and darshan at Kashi Vishwanath, Maa Sharda Devi at Maihar, then core-zone jungle safaris at Bandhavgarh. Standard 3N/4D, Premium 4N/5D, Luxury 5N/6D.",
    lead:
      "This circuit joins the river at Varanasi to the forests of Madhya Pradesh. Every version begins with the Ganga Aarti watched from a boat. The next morning brings darshan at Kashi Vishwanath and Kaal Bhairav, then the road to Maihar for Maa Sharda Devi on her hill, and on the same evening to Bandhavgarh, so no night is spent in Maihar. At Bandhavgarh you go into the core zones by jeep with a naturalist: one safari in Standard, two in Premium with a leisure day, and three private safaris in Luxury with a guided visit to Bandhavgarh Fort. All meals are included in all three.",
    gateways: {
      arrival: "Varanasi: Lal Bahadur Shastri International Airport at Babatpur, or Varanasi Junction railway station.",
      departure: "Back to Varanasi by road, or to the railway station or airport you choose; Umaria is the nearest station to Bandhavgarh, and Katni Junction and Jabalpur Airport are further away. Agreed in your quotation.",
      timingWarning: parkRules,
    },
    itinerary: standardDays,
    tierPlans: {
      standard: {
        name: "Classic Heritage & Wildlife",
        nights: 3,
        days: 4,
        overnights: [
          { place: "Varanasi", nights: 1 },
          { place: "Bandhavgarh", nights: 2 },
        ],
        itinerary: standardDays,
      },
      premium: {
        name: "Family Comfort Circuit",
        nights: 4,
        days: 5,
        overnights: [
          { place: "Varanasi", nights: 1 },
          { place: "Bandhavgarh", nights: 3 },
        ],
        itinerary: premiumDays,
      },
      luxury: {
        name: "Luxury Jungle Lodge",
        nights: 5,
        days: 6,
        overnights: [
          { place: "Varanasi", nights: 1 },
          { place: "Bandhavgarh", nights: 4 },
        ],
        itinerary: luxuryDays,
      },
    },
    practical: {
      walking: "The ghats in Varanasi have steps. The Maa Sharda Devi temple is reached by 1,063 steps or by ropeway; Premium and Luxury plan on the ropeway.",
      earlyStarts: "An early darshan on Day 2, and safaris that leave the resort before sunrise.",
      boarding: "The Varanasi boat needs ghat steps and a step down. Safari vehicles are open jeeps with a high step up.",
      mobility: "Day 2 is a long road day, about 300 km to Maihar and then on to Bandhavgarh, arriving late. Safari tracks are bumpy; tell us about back or mobility concerns before we quote.",
      seasonal: "Core zones are open from 1 October to 30 June and closed in the monsoon. Winter mornings in the open jeep are cold; April to June is hot.",
    },
    tiers: {
      standard: {
        highlights: [
          "3N/4D: 3-star hotel in Varanasi, mid-range jungle resort",
          "Private air-conditioned SUV for the whole circuit",
          "Aarti from a boat; Kashi Vishwanath and Maa Sharda darshan",
          "One core-zone jeep safari with a naturalist",
          "All meals included: breakfast, lunch and dinner",
        ],
        hotels: "One night at a 3-star hotel in Varanasi and two nights at a mid-range jungle resort at Bandhavgarh, subject to availability and named in your quotation.",
        vehicle: "Private air-conditioned SUV with a driver for the whole circuit, named in your quotation.",
        meals: "Breakfast, lunch and dinner throughout.",
        boat: "A boat ride along the ghats on Day 1, with the Ganga Aarti at Dashashwamedh watched from the boat.",
        darshan: "Planned visits to Kashi Vishwanath, Kaal Bhairav and Maa Sharda Devi. No priority entry.",
        assistance: "A named coordinator by phone and WhatsApp throughout.",
        guide: "A naturalist on the safari. No sightseeing guide unless added.",
        admissions: "One core-zone safari permit is included. Ropeway tickets and monument fees are not.",
        photography: photoOptional,
        security: securityOnRequest,
        lines: [
          { item: "S01", quantity: 2, scope: "Pick-up at Varanasi airport or station, and the private drop at the end, to Varanasi or your departure station or airport.", state: "included", mandatory: false },
          { item: "S02", scope: "Private air-conditioned SUV with a driver from Day 1 to Day 4. The driver is not a guide.", state: "included", mandatory: true },
          { item: "S06", day: 1, session: "Evening", scope: "Boat ride along the ghats at dusk, with the Ganga Aarti watched from the boat.", state: "included", mandatory: false, replacementGroup: "boat-day1-evening" },
          { item: "S35", day: 3, session: "Morning", quantity: 1, scope: "One core-zone jeep safari, Tala, Magadhi or Khitauli, with a naturalist, booked on MPOnline in your names.", state: "included", mandatory: true },
        ],
        excluded: ["Air and rail fares", "Ropeway tickets", "Monument fees", ...alwaysExcluded],
      },
      premium: {
        highlights: [
          "4N/5D: deluxe hotel in Varanasi, deluxe forest resort",
          "Spacious air-conditioned Innova or SUV",
          "Unhurried aarti from a boat; ropeway darshan at Maihar",
          "Two core-zone safaris with seats kept for your family",
          "All meals included, with a leisure day at the resort",
        ],
        hotels: "One night at a deluxe hotel in Varanasi and three nights at a deluxe forest resort at Bandhavgarh, subject to availability and named in your quotation.",
        vehicle: "A spacious air-conditioned Toyota Innova or similar SUV with a driver, named in your quotation.",
        meals: "Breakfast, lunch and dinner throughout.",
        boat: "A boat ride along the ghats on Day 1, staying for the whole Ganga Aarti.",
        darshan: "Unhurried visits to Kashi Vishwanath and Kaal Bhairav, and Maa Sharda Devi by ropeway, subject to its timings. No priority entry.",
        assistance: "Assisted pick-up in Varanasi and a named coordinator throughout.",
        guide: "A naturalist on each safari. Sarnath on Day 1 is optional, for early arrivals.",
        admissions: "Two core-zone safari permits are included. Ropeway tickets and museum entry are not.",
        photography: photoOptional,
        security: securityOnRequest,
        lines: [
          { item: "S01", quantity: 2, scope: "Pick-up in Varanasi and the departure transfer, timed to your tickets.", state: "included", mandatory: false },
          { item: "S04", day: 1, session: "Arrival", scope: "Assisted pick-up and check-in in Varanasi.", state: "included", mandatory: false },
          { item: "S02", scope: "Private chauffeured transport in the vehicle set by S03, Day 1 to Day 5.", state: "included", mandatory: true },
          { item: "S03", scope: "Spacious air-conditioned Toyota Innova or a similar SUV.", state: "included", mandatory: false },
          { item: "S06", day: 1, session: "Evening", scope: "Boat ride along the ghats at dusk, staying for the whole Ganga Aarti.", state: "included", mandatory: false, replacementGroup: "boat-day1-evening" },
          { item: "S35", day: 3, session: "Morning and afternoon", quantity: 2, scope: "Two core-zone jeep safaris with a naturalist and seats kept together for your family, booked on MPOnline in your names.", state: "included", mandatory: true },
        ],
        excluded: ["Air and rail tickets", "Ropeway and museum entry fees", "An additional safari, unless requested and quoted", ...alwaysExcluded],
      },
      luxury: {
        highlights: [
          "5N/6D: heritage riverfront stay, luxury jungle lodge",
          "Chauffeured luxury SUV throughout",
          "Private boat charter for the aarti; priority darshan help",
          "Three private core-zone safaris with a senior naturalist",
          "Guided Bandhavgarh Fort visit, subject to forest access",
        ],
        hotels: "One night at a heritage riverfront property in Varanasi and four nights at a luxury jungle lodge at Bandhavgarh, subject to availability and named in your quotation.",
        vehicle: "A luxury SUV with its chauffeur, used only by your party, named in your quotation.",
        meals: "Breakfast, lunch and dinner throughout, with a Banarasi dinner on Day 1.",
        boat: "A private boat charter on Day 1, with the Ganga Aarti watched from the river.",
        darshan: "Assisted darshan at Kashi Vishwanath and Kaal Bhairav, and priority darshan coordination at Maa Sharda Devi where the temple allows it, by ropeway, subject to timings.",
        assistance: "Chauffeured transfers and a named coordinator throughout.",
        guide: "A senior naturalist on the private safaris, and a guide for Bandhavgarh Fort.",
        admissions: "Three private core-zone safari permits and the Bandhavgarh Fort visit are included, subject to forest department access.",
        photography: "Professional camera fees at the park are not included. A photographer can be added on request.",
        security: securityOnRequest,
        lines: [
          { item: "S01", quantity: 2, scope: "Chauffeured pick-up in Varanasi and the private transfer to your departure airport.", state: "included", mandatory: false },
          { item: "S04", day: 1, session: "Arrival", scope: "Arrival welcome and assistance in Varanasi.", state: "included", mandatory: false },
          { item: "S02", scope: "Private chauffeured transport in the vehicle set by S03, Day 1 to Day 6.", state: "included", mandatory: true },
          { item: "S03", scope: "Luxury SUV with its chauffeur, used only by your party, named in your quotation.", state: "included", mandatory: false },
          { item: "E13", day: 1, session: "Evening", scope: "Private boat charter at dusk, with the Ganga Aarti watched from the river, replacing the shared ride.", state: "included", mandatory: false, replacementGroup: "boat-day1-evening" },
          { item: "S27", day: 1, session: "Night", scope: "A Banarasi dinner, chosen with you in advance; all meals included throughout.", state: "included", mandatory: false },
          { item: "S08", day: 2, session: "Early morning and afternoon", scope: "Assisted darshan at Kashi Vishwanath, and priority darshan coordination at Maa Sharda Devi where the temple allows it. No unofficial access.", state: "included", mandatory: false },
          { item: "S35", day: 3, session: "Days 3 and 4", quantity: 3, scope: "Three private core-zone Gypsy safaris, in a vehicle for your party alone, with a senior naturalist.", state: "included", mandatory: true },
          { item: "S12", day: 4, session: "Late morning", scope: "Guided visit to Bandhavgarh Fort and the Shesh Shaiya reclining Vishnu, only when the forest department allows access.", state: "included", mandatory: false },
        ],
        excluded: ["Flights", "Professional camera fees", "Spa treatments", "An additional safari, unless requested and quoted", ...alwaysExcluded],
      },
    },
    related: ["E24", "E12", "S16", "S17", "S29"],
    faqs: [
      { q: "Why is each comfort level a different length?", a: "The three versions are built differently, not just upgraded. Standard is 3 nights and 4 days with one safari. Premium adds a night, a second safari and a leisure day for families. Luxury is 5 nights and 6 days with three private safaris and Bandhavgarh Fort." },
      { q: "Do we stay overnight in Maihar?", a: "No. On Day 2 you have darshan in Varanasi, drive about 300 km to Maihar for Maa Sharda Devi, and continue the same evening to Bandhavgarh. It is a long day, with lunch and rest stops on the road." },
      { q: "Can my parents avoid the steps at Maihar?", a: "Yes. The temple has a ropeway as well as 1,063 steps. Premium and Luxury plan on the ropeway, and Standard can too. It runs to its own timings, which we check before the day." },
      { q: "Will we see a tiger?", a: "Bandhavgarh is known for its tigers, but they are wild animals and no sighting can be promised. More safaris give you more chances, and your naturalist makes every drive worth it for the forest, birds and deer." },
      { q: "When is Bandhavgarh open?", a: "The core zones are open from 1 October to 30 June and closed from 1 July to 30 September. There are no afternoon safaris on Wednesdays, and the park closes on Holi and Diwali." },
      { q: "What do we need for the safari permit?", a: "Permits are booked on MPOnline in each guest's name, so we need full names, ages and ID details when you confirm. Carry the same original government photo ID; it is checked at the gate." },
    ],
    hero: "bandhavgarh-tiger-walk",
    gallery: ["maihar-sharda-temple", "bandhavgarh-jeep-grassland", "bandhavgarh-spotted-deer"],
    seo: {
      title: "Varanasi, Maihar & Bandhavgarh Safari Tour | Tourmelloh",
      description:
        "Ganga Aarti and Kashi Vishwanath, Maa Sharda Devi at Maihar, then core-zone safaris at Bandhavgarh. Standard 3N/4D, Premium 4N/5D or Luxury 5N/6D, all meals.",
    },
  },
];
