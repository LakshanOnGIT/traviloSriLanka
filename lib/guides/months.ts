import type { MonthGuide } from './types';

// Month-by-month planner. Sri Lanka has two monsoons that hit opposite sides of the island:
// the south-west monsoon (roughly May to September: west and south coasts, western hill country)
// and the north-east monsoon (roughly December to February: east coast and north), with
// inter-monsoon rains in about March–April and October–November. Festival dates follow the
// lunar calendar, so they are given as "usually" months, never as fixed dates.

export const months: MonthGuide[] = [
  {
    month: 1,
    slug: 'january',
    seoTitle: 'Sri Lanka Weather in January: Dry South, 29–31 °C',
    name: 'January',
    verdict: 'Peak season on the south and west coasts and in the hill country',
    weather: [
      {
        region: 'West & south coast',
        rating: 'great',
        note: 'Dry, sunny and calm seas, with daytime highs around 29–31 °C. This is peak season, so book ahead.',
      },
      {
        region: 'Hill country',
        rating: 'good',
        note: 'Mostly dry with clear mornings. Nights in Nuwara Eliya can drop below 10 °C. Ella and the eastern slopes can still get showers.',
      },
      {
        region: 'East coast',
        rating: 'poor',
        note: 'North-east monsoon: heavy rain at times and rough seas. Many beach places around Arugam Bay are closed.',
      },
      {
        region: 'North & Cultural Triangle',
        rating: 'good',
        note: 'Rain eases through the month and it is mostly dry and warm by late January. Jaffna can still be showery early on.',
      },
    ],
    goTo: ['mirissa', 'galle', 'sigiriya', 'kandy', 'ella', 'yala'],
    happenings: [
      {
        name: 'Duruthu Perahera, Kelaniya',
        detail:
          'A Buddhist procession with dancers, drummers and elephants at the Kelaniya Raja Maha Viharaya on the edge of Colombo, held over the nights before the Duruthu full moon, usually in January.',
      },
      {
        name: 'Thai Pongal',
        detail:
          'The Tamil harvest festival, usually on 14 or 15 January. Families boil new rice with milk at dawn; it is most visible in Jaffna and Tamil areas of Colombo and the hill country.',
      },
      {
        name: "Adam's Peak pilgrimage season",
        detail:
          'The season runs from the December full moon to Vesak in May. The path is lit at night and tea stalls are open, so most people climb from about 2 am to see sunrise from the top.',
      },
      {
        name: 'Whale watching off Mirissa',
        detail: 'Boats run from Mirissa harbour from about November to April. Blue whales are seen most often from December to April.',
      },
    ],
    summary: [
      'January is one of the busiest months. The south and west coasts are dry and the sea is calm enough to swim, and the hill country has clear mornings and cool nights.',
      'The east coast is the exception. The north-east monsoon is still bringing rain to Trincomalee and Arugam Bay, so save those for later in the year.',
      'A classic route works well now: Cultural Triangle, Kandy, the hill country and Ella, then Yala and the south coast beaches.',
    ],
    tips: [
      'Book hotels and hill country train seats early; reserved seats sell out weeks ahead in peak season. After cyclone damage in late 2025 the line is running between Nanu Oya and Ella, with Kandy expected back in 2027, so check before you plan the train.',
      'Pack a fleece for Nuwara Eliya and Horton Plains, where early mornings are cold.',
      'The Duruthu full moon is a Poya holiday: liquor shops and bars close, and many hotels do not serve alcohol.',
    ],
    faqs: [
      {
        q: 'Is January a good time to visit Sri Lanka?',
        a: 'Yes. The south and west coasts, the hill country and most of the Cultural Triangle are dry. Only the east coast is in its rainy season.',
      },
      {
        q: 'Can I go to Arugam Bay or Trincomalee in January?',
        a: 'You can, but expect rain and rough seas, and many beach places are closed. The east coast season runs from about April to September.',
      },
      {
        q: 'Is January good for whale watching?',
        a: 'Yes. January falls within the Mirissa season, which runs from about November to April. Sightings are never guaranteed.',
      },
      {
        q: 'How hot is Sri Lanka in January?',
        a: 'On the coast, daytime highs are usually around 29–31 °C. Kandy is milder, and Nuwara Eliya can be cold at night.',
      },
    ],
  },
  {
    month: 2,
    slug: 'february',
    seoTitle: 'Sri Lanka Weather in February: Dry Almost Everywhere',
    name: 'February',
    verdict: 'Dry across most of the island, one of the best all-round months',
    weather: [
      {
        region: 'West & south coast',
        rating: 'great',
        note: 'Sunny, dry and hot, with calm seas. One of the driest months on this side of the island.',
      },
      {
        region: 'Hill country',
        rating: 'great',
        note: 'Dry and clear, good weather for walking. Nights are still cold at altitude.',
      },
      {
        region: 'East coast',
        rating: 'mixed',
        note: 'Rain usually tails off during the month, but seas can stay rough and many places have not reopened yet.',
      },
      {
        region: 'North & Cultural Triangle',
        rating: 'great',
        note: 'Dry and warm, before the heat builds in March and April. Good for climbing Sigiriya and cycling round Polonnaruwa.',
      },
    ],
    goTo: ['sigiriya', 'polonnaruwa', 'galle', 'mirissa', 'kandy', 'nuwara-eliya'],
    happenings: [
      {
        name: 'Navam Perahera, Colombo',
        detail:
          'A procession of elephants, dancers and drummers from the Gangaramaya Temple around Beira Lake, held on the evenings around the Navam full moon, usually in February.',
      },
      {
        name: 'Independence Day (4 February)',
        detail: 'A public holiday marking independence in 1948, with an official parade in Colombo. Expect road closures in the city.',
      },
      {
        name: 'Maha Shivaratri',
        detail: 'A Hindu festival of Shiva, in February or March, with night-long worship at Shiva temples. It is a public holiday.',
      },
      {
        name: 'Whale watching off Mirissa',
        detail: 'February is in the middle of the Mirissa season, and the sea is usually calm.',
      },
    ],
    summary: [
      'February is dry across almost all of the island, which makes it one of the easiest months to combine beaches, hill country and ancient cities in one trip.',
      'The east coast is drying out but is not yet in season. Everywhere else, the main thing to plan for is crowds and prices, as it is still high season.',
    ],
    tips: [
      'Climb Sigiriya early in the morning, when it is cooler and the queues are shorter.',
      'If you want to see the Navam Perahera, find a spot along the route early in the evening.',
      'The Navam full moon is a Poya holiday, so alcohol is not sold that day.',
    ],
    faqs: [
      {
        q: 'Is February the best time to visit Sri Lanka?',
        a: 'It is one of the best. Most of the island is dry, so you can visit the coast, the hill country and the Cultural Triangle in one trip.',
      },
      {
        q: 'Does it rain in Sri Lanka in February?',
        a: 'Very little in most places. The east coast may still see some rain early in the month as the north-east monsoon ends.',
      },
      {
        q: 'When is the Navam Perahera?',
        a: 'It is held at Colombo\'s Gangaramaya Temple around the Navam full moon, usually in February. The date changes each year with the lunar calendar.',
      },
    ],
  },
  {
    month: 3,
    slug: 'march',
    seoTitle: 'Sri Lanka Weather in March: Hot, Dry, 32 °C+ Inland',
    name: 'March',
    verdict: 'Dry and hot almost everywhere, with the east coast season starting',
    weather: [
      {
        region: 'West & south coast',
        rating: 'great',
        note: 'Still dry but hotter and more humid. Short afternoon showers can start towards the end of the month.',
      },
      {
        region: 'Hill country',
        rating: 'great',
        note: 'Mostly dry with warm days. Afternoon showers become more likely late in the month.',
      },
      {
        region: 'East coast',
        rating: 'good',
        note: 'Drying out, with seas calming and hotels reopening through the month.',
      },
      {
        region: 'North & Cultural Triangle',
        rating: 'great',
        note: 'Dry and hot, often above 32 °C by early afternoon. Start sightseeing early.',
      },
    ],
    goTo: ['sigiriya', 'anuradhapura', 'ella', 'mirissa', 'yala', 'trincomalee'],
    happenings: [
      {
        name: 'Whale watching off Mirissa',
        detail: 'March is one of the better months for blue whales off the south coast, with calm seas most days.',
      },
      {
        name: "Adam's Peak pilgrimage season",
        detail: 'The pilgrimage season continues until Vesak in May. Weekends and full moon days are the most crowded.',
      },
      {
        name: 'Maha Shivaratri',
        detail: 'In some years this Hindu festival falls in early March rather than February.',
      },
    ],
    summary: [
      'March is a good month for a full loop of the island. The south and west are still dry, the hill country is clear, and the east coast season begins.',
      'It gets hot, especially in the Cultural Triangle, so plan climbs and temple visits for early morning and late afternoon.',
    ],
    tips: [
      'Carry water and a hat for Sigiriya, Anuradhapura and Polonnaruwa; there is little shade at the ruins.',
      'Prices on the south coast often drop a little after February while the weather stays dry.',
      'Check the date of the Medin full moon: it is a Poya holiday and alcohol is not sold.',
    ],
    faqs: [
      {
        q: 'Is March a good time to visit Sri Lanka?',
        a: 'Yes. Most of the island is dry and the east coast is opening up, so almost every region is worth visiting. It is hot, especially inland.',
      },
      {
        q: 'Is the east coast open in March?',
        a: 'It is starting to open. Seas are calming and hotels reopen through the month, though some places wait until April.',
      },
      {
        q: 'Can I still climb Adam\'s Peak in March?',
        a: 'Yes. The pilgrimage season runs until Vesak in May, so the path is lit and the tea stalls are open.',
      },
    ],
  },
  {
    month: 4,
    slug: 'april',
    seoTitle: 'Sri Lanka Weather in April: Hot, Afternoon Storms',
    name: 'April',
    verdict: 'Hot with afternoon storms; New Year holidays mid-month',
    weather: [
      {
        region: 'West & south coast',
        rating: 'good',
        note: 'Hot and humid. The first inter-monsoon brings afternoon thunderstorms, but mornings are usually clear. Seas get rougher late in the month.',
      },
      {
        region: 'Hill country',
        rating: 'good',
        note: 'Pleasant days with afternoon thunderstorms. Nuwara Eliya is busy with Sri Lankan holidaymakers.',
      },
      {
        region: 'East coast',
        rating: 'great',
        note: 'Dry, sunny and calm. The beach season is under way.',
      },
      {
        region: 'North & Cultural Triangle',
        rating: 'good',
        note: 'The hottest time of year, with afternoon storms that cool things down briefly.',
      },
    ],
    goTo: ['nuwara-eliya', 'trincomalee', 'arugam-bay', 'sigiriya', 'kandy', 'galle'],
    happenings: [
      {
        name: 'Sinhala and Tamil New Year (13–14 April)',
        detail:
          'The biggest family holiday of the year, timed to auspicious hours. Many shops and offices close for several days, and buses and trains are packed either side.',
      },
      {
        name: 'April season in Nuwara Eliya',
        detail: 'The town fills with Sri Lankan visitors around New Year, with races, shows and events. Rooms cost more and sell out.',
      },
      {
        name: 'Surf season starts in Arugam Bay',
        detail: 'The east coast surf season runs from about April or May to October.',
      },
      {
        name: 'Whale watching',
        detail: 'The Mirissa season is ending and seas get rougher. Trips from Trincomalee usually start around this time.',
      },
    ],
    summary: [
      'April is hot everywhere, with afternoon thunderstorms on the west side and in the hills. Mornings are usually clear, so plan outdoor activities early.',
      'The east coast is now in season. Mid-April is the Sinhala and Tamil New Year, when Sri Lankans travel to see family and many businesses close.',
    ],
    tips: [
      'Avoid long public transport journeys around 13–14 April, and book any hill country stays well ahead.',
      'Expect some shops and small restaurants to close for a few days over New Year.',
      'The Bak full moon in April is a Poya holiday, and liquor shops also close on New Year days.',
    ],
    faqs: [
      {
        q: 'Is April a good time to visit Sri Lanka?',
        a: 'It is a decent month. The east coast is in season, and the rest of the island is hot with afternoon storms but mostly clear mornings.',
      },
      {
        q: 'What happens at Sinhala and Tamil New Year?',
        a: 'Families gather at set auspicious times to light the hearth, share sweets and play games. Many businesses close for several days around 13–14 April.',
      },
      {
        q: 'Is April too hot in Sri Lanka?',
        a: 'It is the hottest time of year in the lowlands, often above 32 °C. The hill country is much cooler.',
      },
    ],
  },
  {
    month: 5,
    slug: 'may',
    seoTitle: 'Sri Lanka Weather in May: Monsoon South, Dry East',
    name: 'May',
    verdict: 'The south-west monsoon arrives; head to the east coast and the Cultural Triangle',
    weather: [
      {
        region: 'West & south coast',
        rating: 'poor',
        note: 'The south-west monsoon usually arrives in mid or late May: heavy showers, rough seas and red flags on many beaches.',
      },
      {
        region: 'Hill country',
        rating: 'mixed',
        note: "Rain and mist on the western slopes around Nuwara Eliya and Adam's Peak. Ella and the eastern side are drier.",
      },
      {
        region: 'East coast',
        rating: 'great',
        note: 'Dry, sunny and calm. A good month for Trincomalee and Arugam Bay.',
      },
      {
        region: 'North & Cultural Triangle',
        rating: 'good',
        note: 'Hot and mostly dry, with stronger winds once the monsoon sets in.',
      },
    ],
    goTo: ['trincomalee', 'arugam-bay', 'anuradhapura', 'sigiriya', 'polonnaruwa', 'ella'],
    happenings: [
      {
        name: 'Vesak',
        detail:
          'Buddhists mark the birth, enlightenment and passing of the Buddha on the full moon, usually in May. Streets fill with lanterns, lit panels (pandals) and free food stalls (dansal), especially in Colombo and Kandy.',
      },
      {
        name: "End of the Adam's Peak season",
        detail: 'The pilgrimage season closes at Vesak. After that the path lights and tea stalls are mostly off until December.',
      },
      {
        name: 'Whale watching off Trincomalee',
        detail: 'Trincomalee\'s season runs roughly from April to September, with May to August usually the best months.',
      },
      {
        name: 'Surf season in Arugam Bay',
        detail: 'Waves pick up on the east coast as the south-west monsoon sets in.',
      },
    ],
    summary: [
      'May is when the island switches sides. The south-west monsoon brings rain and rough seas to the west and south coasts, while the east coast becomes the place for beaches.',
      'Vesak, usually in May, is one of the best times to see Sri Lankan Buddhist culture, with lanterns and free food stalls across the country.',
    ],
    tips: [
      'Do not swim where red flags are up. Rip currents on the south and west coasts are dangerous in monsoon months.',
      'Alcohol sales are banned on Vesak, and in some years the ban covers more than one day.',
      'Rain on the west side often comes in heavy bursts with dry spells between, so sightseeing in Galle or Colombo is still possible.',
    ],
    faqs: [
      {
        q: 'Is May a good time to visit Sri Lanka?',
        a: 'Yes, if you base the beach part of your trip on the east coast. The west and south coasts get monsoon rain and rough seas.',
      },
      {
        q: 'When is Vesak?',
        a: 'Vesak is on the full moon of the Vesak month, usually in May. The exact date changes each year.',
      },
      {
        q: 'Can I climb Adam\'s Peak in May?',
        a: 'Until Vesak, yes. After that the season ends; the climb is still possible, but it is wetter, the path is often unlit and most stalls are closed.',
      },
    ],
  },
  {
    month: 6,
    slug: 'june',
    seoTitle: 'Sri Lanka Weather in June: Rainy South, Sunny East',
    name: 'June',
    verdict: 'Rain in the south-west, dry season in the east and the Cultural Triangle',
    weather: [
      {
        region: 'West & south coast',
        rating: 'mixed',
        note: 'Monsoon showers come and go, often with dry spells, but the sea is usually too rough for swimming.',
      },
      {
        region: 'Hill country',
        rating: 'mixed',
        note: 'Windy, misty and damp on the western side. Ella and the eastern side are often dry.',
      },
      {
        region: 'East coast',
        rating: 'great',
        note: 'Dry, sunny and calm. Peak season in Arugam Bay and Trincomalee.',
      },
      {
        region: 'North & Cultural Triangle',
        rating: 'great',
        note: 'Dry, hot and windy. Good for the ancient cities.',
      },
    ],
    goTo: ['arugam-bay', 'trincomalee', 'anuradhapura', 'sigiriya', 'polonnaruwa', 'yala'],
    happenings: [
      {
        name: 'Poson',
        detail:
          'The full moon that marks the arrival of Buddhism in Sri Lanka, usually in June. Large crowds of pilgrims in white visit Mihintale and Anuradhapura.',
      },
      {
        name: 'Surf season in Arugam Bay',
        detail: 'June to August are the busiest months for surfing on the east coast.',
      },
      {
        name: 'Elephants at Minneriya',
        detail: 'As the dry season goes on, elephants start to gather on the grass around Minneriya reservoir, near Sigiriya and Polonnaruwa.',
      },
    ],
    summary: [
      'June is the east coast\'s best stretch. Trincomalee and Arugam Bay are dry and calm, and the Cultural Triangle is dry too.',
      'The west and south coasts are rainy and the sea is rough, though prices are lower and there are dry spells for sightseeing. Yala, in the drier south-east, is usually open and less affected.',
    ],
    tips: [
      'Around Poson, Anuradhapura and Mihintale are very crowded and rooms fill up. Visit either side if you want quieter sites.',
      'Wear white or light colours and cover shoulders and knees at the sacred sites.',
      'Poson is a Poya holiday, so alcohol is not sold.',
    ],
    faqs: [
      {
        q: 'Is June a good time to visit Sri Lanka?',
        a: 'Yes, for the east coast and the Cultural Triangle, which are both dry. The south and west coasts are in monsoon.',
      },
      {
        q: 'Is it monsoon season in Sri Lanka in June?',
        a: 'On the west and south coasts and the western hill country, yes. The east and north are in their dry season.',
      },
      {
        q: 'Can I swim on the south coast in June?',
        a: 'It is usually not safe on open beaches because of rough seas and rip currents. Some sheltered bays are calmer; follow the flags and local advice.',
      },
    ],
  },
  {
    month: 7,
    slug: 'july',
    seoTitle: 'Sri Lanka Weather in July: Dry East Coast & North',
    name: 'July',
    verdict: 'East coast and Cultural Triangle at their best; festival season begins',
    weather: [
      {
        region: 'West & south coast',
        rating: 'mixed',
        note: 'Showers are usually lighter than in May and June, but the sea stays rough.',
      },
      {
        region: 'Hill country',
        rating: 'mixed',
        note: 'Damp and misty on the western slopes. Ella and the eastern side are often dry and windy.',
      },
      {
        region: 'East coast',
        rating: 'great',
        note: 'Dry, hot and calm. One of the best months for Trincomalee and Arugam Bay.',
      },
      {
        region: 'North & Cultural Triangle',
        rating: 'great',
        note: 'Dry and hot. Reservoirs are shrinking, which brings wildlife to the water.',
      },
    ],
    goTo: ['trincomalee', 'arugam-bay', 'sigiriya', 'polonnaruwa', 'kandy', 'yala'],
    happenings: [
      {
        name: 'Kataragama festival',
        detail:
          'About two weeks of nightly processions at the Kataragama shrine near Yala, sacred to Buddhists, Hindus and Muslims, usually in July or early August. It ends with a water-cutting ceremony in the Menik Ganga.',
      },
      {
        name: 'Kandy Esala Perahera',
        detail: 'Kandy\'s great procession is usually held in late July or August, depending on the lunar calendar.',
      },
      {
        name: 'Nallur festival, Jaffna',
        detail: 'A 25-day Hindu temple festival that usually falls between late July and early September.',
      },
      {
        name: 'Elephants at Minneriya',
        detail: 'Herds gather on the drying reservoir bed, usually from about July to September.',
      },
    ],
    summary: [
      'July is a strong month for the east coast and the Cultural Triangle, both dry, and the start of the festival season.',
      'The Kataragama festival usually falls in July, and the Kandy Esala Perahera and Nallur festival begin in late July in some years. Check each year\'s dates before booking.',
      'The south-west is still in monsoon, but rain tends to be lighter than earlier in the season.',
    ],
    tips: [
      'Festival dates follow the lunar calendar and are announced each year; confirm them before you fix your route.',
      'European school holidays make July and August busy on the east coast, so book ahead.',
      'The Esala full moon is a Poya holiday, with no alcohol sales.',
    ],
    faqs: [
      {
        q: 'Is July a good time to visit Sri Lanka?',
        a: 'Yes, especially for the east coast and the Cultural Triangle. It is also festival season. The south and west coasts are rainier with rough seas.',
      },
      {
        q: 'Where is the best beach in Sri Lanka in July?',
        a: 'Head to the east coast: Trincomalee, Nilaveli and Pasikudah for calm water, or Arugam Bay for surfing.',
      },
      {
        q: 'Is the Kandy Esala Perahera in July?',
        a: 'In some years it starts in late July; in others it is in August. It follows the lunar calendar, so check the year\'s announced dates.',
      },
    ],
  },
  {
    month: 8,
    slug: 'august',
    seoTitle: 'Sri Lanka Weather in August: Dry East, Kandy Festival',
    name: 'August',
    verdict: 'Festival month in Kandy; the east coast is still dry',
    weather: [
      {
        region: 'West & south coast',
        rating: 'mixed',
        note: 'Lighter monsoon showers with dry spells; seas still rough for swimming.',
      },
      {
        region: 'Hill country',
        rating: 'mixed',
        note: 'Windy and misty on the western side; Kandy and Ella are often fine.',
      },
      {
        region: 'East coast',
        rating: 'great',
        note: 'Dry, hot and calm, with the surf season at its peak in Arugam Bay.',
      },
      {
        region: 'North & Cultural Triangle',
        rating: 'great',
        note: 'Dry and hot. Peak time for the elephant gathering at Minneriya.',
      },
    ],
    goTo: ['kandy', 'polonnaruwa', 'sigiriya', 'trincomalee', 'arugam-bay'],
    happenings: [
      {
        name: 'Kandy Esala Perahera',
        detail:
          'About ten nights of processions in Kandy honouring the Tooth Relic, with elephants, dancers, drummers and fire performers, usually in late July or August. The last nights are the largest.',
      },
      {
        name: 'Nallur festival, Jaffna',
        detail:
          'The 25-day festival at Nallur Kandaswamy Kovil, usually between late July and early September. The chariot procession near the end draws the biggest crowds.',
      },
      {
        name: 'Elephants at Minneriya',
        detail:
          'Often the best month to see large herds grazing on the dry reservoir bed at Minneriya, or nearby Kaudulla, on an afternoon jeep safari.',
      },
      {
        name: 'Surf season in Arugam Bay',
        detail: 'The busiest part of the east coast surf season.',
      },
    ],
    summary: [
      'August is often the month of the Kandy Esala Perahera, a procession for the Tooth Relic that has been held for centuries. Kandy fills up, so plan well ahead if you want to see it.',
      'The east coast and the Cultural Triangle stay dry, and the elephant gathering at Minneriya is usually at its peak.',
    ],
    tips: [
      'Book Kandy rooms months ahead for the Perahera, and expect higher prices. Seats along the route are sold in advance.',
      'Dress modestly at the Perahera and Nallur. Men remove their shirts to enter the inner part of Nallur temple.',
      'The Nikini full moon is a Poya holiday, with no alcohol sales.',
    ],
    faqs: [
      {
        q: 'When is the Kandy Esala Perahera?',
        a: 'It usually takes place in late July or August and lasts about ten nights, ending around the full moon. Dates are announced each year by the Temple of the Tooth.',
      },
      {
        q: 'Is August a good time to visit Sri Lanka?',
        a: 'Yes, for festivals, the east coast and the Cultural Triangle. The south-west monsoon is weaker than earlier in the season but seas there are still rough.',
      },
      {
        q: 'Where can I see the elephant gathering?',
        a: 'At Minneriya and Kaudulla national parks, within easy reach of Sigiriya and Polonnaruwa. Herds usually gather from about July to September.',
      },
    ],
  },
  {
    month: 9,
    slug: 'september',
    seoTitle: 'Sri Lanka Weather in September: Quiet Month, Dry East',
    name: 'September',
    verdict: 'A quieter shoulder month; the east coast is still fine',
    weather: [
      {
        region: 'West & south coast',
        rating: 'mixed',
        note: 'Showers and rough seas continue, and rain often increases again towards the end of the month.',
      },
      {
        region: 'Hill country',
        rating: 'mixed',
        note: 'Mixed sun and showers; misty on the western slopes.',
      },
      {
        region: 'East coast',
        rating: 'good',
        note: 'Still dry and warm. Some places start to wind down at the end of the month.',
      },
      {
        region: 'North & Cultural Triangle',
        rating: 'good',
        note: 'Dry and hot, with reservoirs at their lowest.',
      },
    ],
    goTo: ['sigiriya', 'polonnaruwa', 'trincomalee', 'arugam-bay', 'udawalawe', 'kandy'],
    happenings: [
      {
        name: 'Elephants at Minneriya',
        detail: 'The gathering usually continues into September, until the rains return and herds disperse.',
      },
      {
        name: 'Yala closure',
        detail:
          'Yala\'s busiest blocks have closed for several weeks in past years, usually between about September and mid-October, when water is scarce. In 2026 Blocks 1 and 2 closed from 14 September to 15 October. Dates are set each year by the Department of Wildlife Conservation.',
      },
      {
        name: 'End of the surf season',
        detail: 'Arugam Bay still has good waves with fewer people than in the peak summer months.',
      },
    ],
    summary: [
      'September is quieter and cheaper. The east coast and the Cultural Triangle are still dry, and the last weeks of the elephant gathering at Minneriya are often good.',
      'If a safari is a priority, check whether Yala is open. Udawalawe is a good alternative for elephants.',
    ],
    tips: [
      'Check Yala\'s status before booking a safari there; the main blocks have closed around this time in past years.',
      'Rain on the west side often falls in the afternoon, so plan Galle and Colombo sightseeing for mornings.',
      'The Binara full moon is a Poya holiday, with no alcohol sales.',
    ],
    faqs: [
      {
        q: 'Is September a good time to visit Sri Lanka?',
        a: 'It is a reasonable month for the east coast and the Cultural Triangle, with fewer visitors and lower prices. The south-west is still wet.',
      },
      {
        q: 'Is Yala National Park open in September?',
        a: 'Not always. Its main blocks have closed for a few weeks around September to mid-October in past years, so check the current notice before you book.',
      },
      {
        q: 'Can I go to the beach in September?',
        a: 'Yes, on the east coast around Trincomalee and Arugam Bay. The south and west coast beaches usually still have rough seas.',
      },
    ],
  },
  {
    month: 10,
    slug: 'october',
    seoTitle: 'Sri Lanka Weather in October: Rainy Low Season',
    name: 'October',
    verdict: 'The wettest month in many places; low season with lower prices',
    weather: [
      {
        region: 'West & south coast',
        rating: 'poor',
        note: 'The second inter-monsoon brings heavy afternoon and evening storms. Often the wettest month in Colombo and Galle.',
      },
      {
        region: 'Hill country',
        rating: 'poor',
        note: 'Heavy rain at times, and landslides can block hill roads.',
      },
      {
        region: 'East coast',
        rating: 'mixed',
        note: 'Early October can still be dry; rain builds as the month goes on.',
      },
      {
        region: 'North & Cultural Triangle',
        rating: 'mixed',
        note: 'Rain returns, mostly as afternoon storms, heavier later in the month.',
      },
    ],
    goTo: ['trincomalee', 'sigiriya', 'polonnaruwa', 'udawalawe', 'kandy'],
    happenings: [
      {
        name: 'Deepavali',
        detail: 'The Hindu festival of lights falls in October or November and is a public holiday, celebrated with lamps and sweets in Tamil areas.',
      },
      {
        name: 'Yala reopens',
        detail: 'When Yala\'s main blocks close for the dry season, they usually reopen around mid-October.',
      },
    ],
    summary: [
      'October is the island\'s rainiest month in many places, because the inter-monsoon rains fall on both sides of the island. It rarely rains all day, but storms can be heavy.',
      'Hotels are cheaper and sites are quiet. The first half of the month is usually the better time for the east coast and the Cultural Triangle.',
    ],
    tips: [
      'Build slack into your route: heavy rain can slow hill roads, and trains sometimes run late.',
      'Plan outdoor sightseeing for the morning, before afternoon storms.',
      'Use insect repellent; dengue is more common after rain.',
      'The Vap full moon is a Poya holiday, with no alcohol sales.',
    ],
    faqs: [
      {
        q: 'Is October a good time to visit Sri Lanka?',
        a: 'It is the low season. Expect afternoon storms in most places, but also lower prices and fewer visitors.',
      },
      {
        q: 'Which part of Sri Lanka is best in October?',
        a: 'Early in the month, the east coast and the Cultural Triangle are usually drier than the west and south. No region is reliably dry.',
      },
      {
        q: 'Does it rain all day in October?',
        a: 'Usually not. Mornings are often clear, with heavy showers in the afternoon or evening.',
      },
    ],
  },
  {
    month: 11,
    slug: 'november',
    seoTitle: 'Sri Lanka Weather in November: South Clears Late',
    name: 'November',
    verdict: 'Changeable as the monsoons swap; the south coast improves late in the month',
    weather: [
      {
        region: 'West & south coast',
        rating: 'mixed',
        note: 'Showers continue but ease, and the south coast often settles from late November.',
      },
      {
        region: 'Hill country',
        rating: 'poor',
        note: 'Wet and misty, one of the rainiest months. Views from viewpoints are often hidden by cloud.',
      },
      {
        region: 'East coast',
        rating: 'poor',
        note: 'The north-east monsoon sets in, with heavy rain and rough seas. Many beach places close.',
      },
      {
        region: 'North & Cultural Triangle',
        rating: 'poor',
        note: 'Often the wettest month in the dry zone, and flooding is possible.',
      },
    ],
    goTo: ['galle', 'bentota', 'mirissa', 'udawalawe', 'yala', 'colombo'],
    happenings: [
      {
        name: 'Whale watching season starts off Mirissa',
        detail: 'Boats from Mirissa usually restart around November, although the sea can still be choppy early in the season.',
      },
      {
        name: 'Deepavali',
        detail: 'In some years the festival of lights falls in November rather than October.',
      },
    ],
    summary: [
      'November is a transition month. The inter-monsoon rains are still around, and the north-east monsoon is starting on the east coast.',
      'The south and west coasts usually improve as the month goes on, so late November can be a good time to start a beach trip before the December crowds.',
    ],
    tips: [
      'Cyclones in the Bay of Bengal occasionally bring severe flooding and landslides in November and December. Follow local weather warnings.',
      'Travel insurance that covers weather delays is worth having this month.',
      'The Il full moon is a Poya holiday, with no alcohol sales.',
    ],
    faqs: [
      {
        q: 'Is November a good time to visit Sri Lanka?',
        a: 'It is changeable. Expect rain in most areas, with the south and west coasts usually improving towards the end of the month.',
      },
      {
        q: 'Can I see whales in November?',
        a: 'The Mirissa season usually starts around November, but the best months are December to April.',
      },
      {
        q: 'Is the east coast good in November?',
        a: 'No. The north-east monsoon is starting, with heavy rain and rough seas, and many places close until about March or April.',
      },
    ],
  },
  {
    month: 12,
    slug: 'december',
    seoTitle: 'Sri Lanka Weather in December: Dry South, Rainy East',
    name: 'December',
    verdict: 'Beach season returns to the south and west; the east coast is in monsoon',
    weather: [
      {
        region: 'West & south coast',
        rating: 'good',
        note: 'Mostly dry and sunny, especially from mid-month, and seas calm down for swimming. Early December can still be showery.',
      },
      {
        region: 'Hill country',
        rating: 'mixed',
        note: 'The western slopes dry out, but Ella and the eastern side get north-east monsoon rain. Nights are cool and misty.',
      },
      {
        region: 'East coast',
        rating: 'poor',
        note: 'North-east monsoon: heavy rain and rough seas. Most beach places are closed.',
      },
      {
        region: 'North & Cultural Triangle',
        rating: 'mixed',
        note: 'Monsoon rain, heavy at times and heaviest in the north, usually easing late in the month.',
      },
    ],
    goTo: ['mirissa', 'galle', 'bentota', 'yala', 'udawalawe', 'kandy'],
    happenings: [
      {
        name: "Adam's Peak season begins",
        detail:
          'The pilgrimage season opens on the December full moon (Unduvap Poya), when the path lights come on and tea stalls reopen. It runs until Vesak in May.',
      },
      {
        name: 'Christmas',
        detail: 'A public holiday. Colombo and the beach resorts are decorated, and late December is the busiest and most expensive time on the south coast.',
      },
      {
        name: 'Whale watching off Mirissa',
        detail: 'The main season is under way, and blue whale sightings become more frequent from December.',
      },
    ],
    summary: [
      'December marks the start of the main season on the west and south coasts. Beaches from Bentota to Mirissa become calm enough to swim, and whale watching gets going.',
      'The east coast is now in monsoon, and the Cultural Triangle can be wet, especially early in the month. The Christmas and New Year weeks are the busiest of the year.',
    ],
    tips: [
      'Book the Christmas and New Year period well ahead; prices rise sharply in the last two weeks of December.',
      'If you plan to climb Adam\'s Peak, go after the December full moon, when the season has opened.',
      'The Unduvap full moon is a Poya holiday, and liquor shops also often close on Christmas Day.',
    ],
    faqs: [
      {
        q: 'Is December a good time to visit Sri Lanka?',
        a: 'Yes, for the south and west coasts, which are entering their dry season. The east coast is rainy, and the hill country is mixed.',
      },
      {
        q: 'Where should I go in Sri Lanka in December?',
        a: 'Focus on the south and west coasts (Bentota, Galle, Mirissa), Yala and Udawalawe for safari, and Kandy. Leave the east coast for another season.',
      },
      {
        q: 'Is it monsoon season in Sri Lanka in December?',
        a: 'On the east coast and in the north, yes. The south and west coasts are usually dry from mid-December.',
      },
      {
        q: 'When does the Adam\'s Peak season start?',
        a: 'On the December full moon, known as Unduvap Poya. The date changes each year.',
      },
    ],
  },
];
