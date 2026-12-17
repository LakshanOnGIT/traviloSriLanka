import type { Faq } from './types';

// General Sri Lanka travel FAQ. Visa rules and fees change often, so answers point to the
// official ETA site rather than quoting fees. Emergency numbers are those listed by the UK
// Foreign, Commonwealth & Development Office and Sri Lanka Tourism.

export const travelFaqs: { topic: string; faqs: Faq[] }[] = [
  {
    topic: 'Visas & arrival',
    faqs: [
      {
        q: 'Do I need a visa to visit Sri Lanka?',
        a: 'Almost all visitors need an Electronic Travel Authorisation (ETA) approved before they travel. Apply on the official site, www.eta.gov.lk, and check the current rules for your nationality there.',
      },
      {
        q: 'Is the Sri Lanka ETA free?',
        a: 'For some nationalities, yes: since 25 May 2026 citizens of 40 listed countries can get a free 30-day tourist ETA. Others still pay a fee, which depends on nationality, so check eta.gov.lk before you apply.',
      },
      {
        q: 'How long can I stay on a tourist ETA?',
        a: 'A tourist ETA is usually valid for a 30-day stay. You can apply to extend it through the Department of Immigration and Emigration before it runs out; overstaying can lead to fines or deportation.',
      },
      {
        q: 'How long must my passport be valid?',
        a: 'Your passport should be valid for at least six months from the day you arrive. Carry it with you, as you may be asked for identification.',
      },
      {
        q: 'How do I avoid ETA scams?',
        a: 'Apply only on www.eta.gov.lk or through a Sri Lankan embassy. Unofficial sites look similar but charge extra fees.',
      },
    ],
  },
  {
    topic: 'Money',
    faqs: [
      {
        q: 'What currency is used in Sri Lanka?',
        a: 'The Sri Lankan rupee (LKR). Prices for hotels and tours are sometimes quoted in US dollars, but you pay day-to-day costs in rupees.',
      },
      {
        q: 'Can I use cards in Sri Lanka?',
        a: 'Hotels, larger restaurants and supermarkets usually take Visa and Mastercard. Carry cash for tuk-tuks, small shops, entry tickets at some sites and roadside food.',
      },
      {
        q: 'Are there ATMs?',
        a: 'Yes, in towns across the country and at the airport. Use machines inside banks or hotels where possible, and keep your card in sight when you pay.',
      },
      {
        q: 'Should I tip in Sri Lanka?',
        a: 'Tipping is customary but not required. Many restaurants add a service charge; drivers, guides and hotel staff appreciate a tip for good service.',
      },
    ],
  },
  {
    topic: 'Getting around',
    faqs: [
      {
        q: 'Which side of the road do they drive on?',
        a: 'The left. Roads are busy and driving can be unpredictable, so many visitors hire a car with a driver.',
      },
      {
        q: 'Can I drive myself in Sri Lanka?',
        a: 'You need an International Driving Permit (1949 convention) from your home country and a local recognition permit from the Automobile Association of Ceylon in Colombo. Hire companies usually help with the local permit.',
      },
      {
        q: 'Is the train from Kandy to Ella running?',
        a: 'Not end to end at the moment. After cyclone damage in late 2025, trains run again between Nanu Oya (for Nuwara Eliya) and Ella, the most scenic part, and services from Colombo reach Peradeniya; Kandy is expected back in 2027. Ride the Nanu Oya to Ella section and drive the rest. Reserved seats sell out early, so book ahead.',
      },
      {
        q: 'How do I use tuk-tuks?',
        a: 'Agree the fare before you set off, or use a metered tuk-tuk. In Colombo and other cities, ride-hailing apps such as PickMe and Uber show the price in advance.',
      },
      {
        q: 'How long does it take to get from the airport to Colombo?',
        a: 'Bandaranaike International Airport is near Negombo, north of Colombo. It takes about 45 minutes to an hour by road using the expressway, longer in traffic.',
      },
    ],
  },
  {
    topic: 'Health & safety',
    faqs: [
      {
        q: 'What are the emergency numbers in Sri Lanka?',
        a: 'Police 119, ambulance 1990, fire 111, and tourist police 011 2421052. Sri Lanka Tourism runs a 24-hour hotline on 1912 when dialled within Sri Lanka.',
      },
      {
        q: 'Is Sri Lanka safe for tourists?',
        a: 'Most visits are trouble-free. The main risks are road accidents, bag snatching and card fraud, and dangerous currents at some beaches. Check your government\'s travel advice before you go.',
      },
      {
        q: 'Is it safe to swim in the sea?',
        a: 'Only where conditions allow. Rip currents are common, especially on the coast that is in monsoon, so follow beach flags and ask your hotel before swimming.',
      },
      {
        q: 'Do I need malaria tablets or vaccinations?',
        a: 'Sri Lanka has been certified malaria-free by the World Health Organization since 2016. Dengue fever does occur, so use insect repellent, and see a travel health clinic about vaccinations before you go.',
      },
      {
        q: 'Can I drink the tap water?',
        a: 'It is best not to. Drink bottled or filtered water; many hotels provide refills.',
      },
    ],
  },
  {
    topic: 'Culture & etiquette',
    faqs: [
      {
        q: 'What should I wear to temples?',
        a: 'Cover your shoulders and knees, and remove your shoes and hat before entering. Light socks help on hot stone floors.',
      },
      {
        q: 'What are the rules around Buddha images?',
        a: 'Do not pose for photos with your back to a Buddha statue, and do not touch or climb on statues. Visible Buddha tattoos can lead to refusal of entry or deportation.',
      },
      {
        q: 'What is a Poya day?',
        a: 'Every full moon is a Poya day, a public holiday for Buddhists. Liquor shops and bars close and alcohol is generally not sold, though some larger tourist hotels may serve hotel guests.',
      },
      {
        q: 'Are there other local laws visitors should know?',
        a: 'Drug offences carry heavy penalties, nude or topless sunbathing is not allowed, and you should not photograph military sites. Same-sex sexual activity is illegal, though prosecutions are not reported.',
      },
    ],
  },
  {
    topic: 'Connectivity & power',
    faqs: [
      {
        q: 'Can I get a local SIM card?',
        a: 'Yes. Mobile networks such as Dialog, SLT-Mobitel and Hutch sell tourist SIMs at the airport arrivals hall; bring your passport. Many travellers use an eSIM instead.',
      },
      {
        q: 'Is there good mobile coverage?',
        a: 'Coverage and 4G are good in towns and along main roads. Signal can be weak in national parks and remote parts of the hill country.',
      },
      {
        q: 'What plugs are used in Sri Lanka?',
        a: 'Sockets are types D, G and M, and the supply is 230 V at 50 Hz. Bring a universal adapter, as you will find different sockets in different places.',
      },
    ],
  },
  {
    topic: 'Weather & when to go',
    faqs: [
      {
        q: 'When is the best time to visit Sri Lanka?',
        a: 'December to March is best for the west and south coasts and the hill country. May to September is best for the east coast, around Trincomalee and Arugam Bay.',
      },
      {
        q: 'When is monsoon season in Sri Lanka?',
        a: 'The south-west monsoon brings rain to the west, south and western hill country from about May to September. The north-east monsoon brings rain to the east and north from about December to February, with inter-monsoon rains in March–April and October–November.',
      },
      {
        q: 'Is there a bad time to visit?',
        a: 'Not really, because when one side of the island is wet the other is usually dry. October and November are the most unsettled months across the whole island.',
      },
      {
        q: 'How hot is Sri Lanka?',
        a: 'The coast and lowlands are warm all year, with daytime highs of about 27–32 °C. The hill country is cooler: Nuwara Eliya, at about 1,900 metres, averages around 16 °C and can be cold at night.',
      },
    ],
  },
];
