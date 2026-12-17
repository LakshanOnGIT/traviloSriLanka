// Gems & spices guide (/gems-and-spices). English only for now, like the destination guides.
//
// Our rule, agreed with the owner on 13 Dec 2026: Travilo takes NO commission from any gem
// dealer, jeweller, spice garden or shop. We drive guests there, help them check, and they pay
// the seller directly. The page says so; never add a "partner shop" without changing that text.
//
// Facts checked December 2026 (see SOURCES). Recheck the NGJA fees and export steps each season:
// they are set by gazette and change.

export const GEMS_SPICES_PATH = '/gems-and-spices';
export const LAST_CHECKED = 'December 2026';

export const NO_COMMISSION =
  'We take no commission from any gem dealer, jeweller, spice garden or shop, and our drivers don’t either. We take you there, help you check what you are buying, and you pay the seller directly — or walk away.';

export type Experience = {
  id: string;
  title: string;
  where: string;
  length: string;
  body: string;
  points: string[];
  /** English, sent to our team in the WhatsApp message. */
  ask: string;
};

export const experiences: Experience[] = [
  {
    id: 'gem-mine',
    title: 'Ratnapura gem mine day',
    where: 'Ratnapura, the “City of Gems”',
    length: 'A full day with your driver',
    body:
      'See how sapphires, rubies and moonstones still come out of the ground: a working pit, the gravel washed by hand in baskets, a cutting and polishing workshop, and the town’s gem museums. Nothing to buy unless you want to.',
    points: [
      'Best December to April, when roads are drier and mines run at full pace; May to September is the rainy season here.',
      'Mines usually work from about 9 am to 4 pm; a small visit fee goes to the mine.',
      'Want to buy? We take you to dealers licensed by the National Gem and Jewellery Authority (NGJA), not to “museum” showrooms.',
    ],
    ask: 'Hi Travilo, I’d like a quote for a Ratnapura gem mine day.',
  },
  {
    id: 'cinnamon',
    title: 'Cinnamon peeling on the south coast',
    where: 'Koggala, Ahangama and Matara area',
    length: '1 to 2 hours, an easy half-day from Mirissa or Weligama',
    body:
      'Sri Lanka grows true “Ceylon” cinnamon. At a family-run plantation you watch the bark shaved off by hand and rolled into quills, try it yourself, and drink fresh cinnamon tea.',
    points: [
      'Short and close to the south coast beaches: easy to add to a beach day or a Galle trip.',
      'Visits usually run in the morning or mid-afternoon; we book a time that suits your day.',
      'Buying at the farm is optional; we tell you the supermarket price so you can compare.',
    ],
    ask: 'Hi Travilo, I’d like to visit a cinnamon plantation on the south coast.',
  },
  {
    id: 'spice-garden',
    title: 'Matale spice garden stop',
    where: 'Matale, on the road between Kandy and Dambulla',
    length: '30 to 45 minutes, on the way',
    body:
      'Pepper, cardamom, cloves, nutmeg, vanilla and cocoa growing side by side. We stop at the National Spice Garden, a government garden with a free guided walk and no pressure to buy, on any Kandy, Sigiriya or Cultural Triangle trip.',
    points: [
      'Free entry and a free guided walk at the National Spice Garden.',
      'Private gardens nearby give free tours too, but earn their money in the shop, often at several times the market price.',
      'No extra charge: it is on the way.',
    ],
    ask: 'Hi Travilo, please add a Matale spice garden stop to my trip.',
  },
  {
    id: 'gem-testing',
    title: 'Gem testing before you fly',
    where: 'NGJA laboratory, Colombo',
    length: 'Allow half a day in Colombo',
    body:
      'Bought a stone? Before you fly we take you to the government National Gem and Jewellery Authority, whose laboratory tests it and writes a report on what it really is.',
    points: [
      'Published fees (2023 gazette): LKR 250 initial test; brief report LKR 1,250 and photo identification report LKR 2,000, each plus the initial test. Check the current fee at the counter.',
      'Do it before you pay in full for anything expensive, if the seller agrees.',
      'The NGJA head office is at 25 Galle Face Terrace, Colombo 3; an easy stop on the way to the airport.',
    ],
    ask: 'Hi Travilo, I’d like help getting a gem tested at the NGJA in Colombo.',
  },
];

export const gemRules: { title: string; body: string }[] = [
  {
    title: 'Buy only from NGJA-licensed dealers',
    body: 'Ask to see the dealer’s National Gem and Jewellery Authority licence. A friendly stranger, guide or tuk-tuk driver taking you to a “government approved” shop is the start of the best-known scam.',
  },
  {
    title: 'Never buy gems to resell at home',
    body: 'Anyone saying you can sell the stones abroad for double is selling you overpriced or fake stones. Buy a gem because you love it, at a price you would pay for jewellery.',
  },
  {
    title: 'Get a lab report for anything valuable',
    body: 'Glass, synthetic and treated stones are sold as natural sapphire. A report from the NGJA or another recognised laboratory tells you what you have; a certificate the shop prints itself does not.',
  },
  {
    title: 'Ask about heat treatment',
    body: 'Heating is a normal, accepted way to improve a sapphire’s colour, but it should be disclosed and it lowers the price. Ask “heated or unheated?” and get the answer written on the receipt.',
  },
  {
    title: 'Keep the paperwork for the airport',
    body: 'Only cut and polished stones may leave Sri Lanka. Gems carried out are checked by the NGJA and Customs; keep the dealer’s receipt, any lab report and the NGJA receipt, and allow time at Colombo airport.',
  },
  {
    title: '“Gem museums” on tour routes are shops',
    body: 'Many free “gem museums” on the Kandy and Colombo tour routes are showrooms that pay guides for bringing you. Ratnapura’s National Museum is the real thing.',
  },
];

export const spiceTips: { title: string; body: string }[] = [
  {
    title: 'True Ceylon cinnamon is soft and layered',
    body: 'Real Ceylon cinnamon quills are thin, papery layers rolled together and break easily; cassia, sold in many countries as cinnamon, is one thick, hard layer. Alba is the finest, thinnest grade; the C grades (C5 Special, C5, C4) are thicker and cheaper, and fine for cooking.',
  },
  {
    title: 'Compare with the supermarket',
    body: 'Cargills Food City and Keells supermarkets sell packed cinnamon, pepper, cardamom, cloves and curry powders at local prices. Check there before paying garden-shop prices.',
  },
  {
    title: 'You never have to buy',
    body: 'Spice garden tours are free because the shop pays for them. Enjoy the walk, ask what is grown on site and what is bought in, and say no if the price is wrong.',
  },
  {
    title: 'Check your home country’s rules',
    body: 'Sealed, dried spices are usually fine to take home, but countries such as Australia and New Zealand are strict about plant products: declare them on arrival.',
  },
];

export const gemsSpicesFaqs: { q: string; a: string }[] = [
  {
    q: 'Can I visit a gem mine in Sri Lanka?',
    a: 'Yes. The mines are around Ratnapura, a full day trip by car from Colombo or the south coast. You see a working pit, the gravel washed for stones and a cutting workshop. Go between December and April, when it is drier.',
  },
  {
    q: 'How do I know a Sri Lankan gem is real?',
    a: 'Buy only from a dealer licensed by the National Gem and Jewellery Authority (NGJA) and get a report from the NGJA laboratory or another recognised lab before paying in full for anything valuable. A shop’s own certificate is not enough.',
  },
  {
    q: 'Can I take gems out of Sri Lanka?',
    a: 'Yes, cut and polished stones only. They are inspected by the NGJA and Customs at Colombo airport; keep the dealer’s receipt, any lab report and the NGJA receipt, and leave extra time before your flight.',
  },
  {
    q: 'Do you take commission from gem or spice shops?',
    a: 'No. We take no commission from any dealer, jeweller, spice garden or shop, and we only stop where you ask to. You pay the seller directly.',
  },
  {
    q: 'Where can I see cinnamon being made?',
    a: 'On the south coast, at family-run plantations around Koggala, Ahangama and Matara. A visit takes one to two hours and includes a peeling demonstration and cinnamon tea; it is an easy trip from Mirissa or Weligama.',
  },
  {
    q: 'Is the Matale spice garden worth it?',
    a: 'Yes, as a short stop on the way between Kandy and Dambulla or Sigiriya. The National Spice Garden has free entry and a free guided walk without sales pressure; private gardens nearby are free to enter but sell spices at high prices.',
  },
];

export const SOURCES: { label: string; url: string }[] = [
  { label: 'NGJA gem testing fees, Gazette 2324/33 (2023)', url: 'https://www.documents.gov.lk/view/extra-gazettes/2023/3/2324-33_E.pdf' },
  { label: 'Gem export procedure, Sri Lanka Export Development Board', url: 'https://www.srilankabusiness.com/gem-diamond-and-jewellery/exporter-information/gem-export-procedure-sri-lanka.html' },
  { label: 'Sri Lanka Customs, passenger services', url: 'https://www.customs.gov.lk/personal/travellers' },
  { label: 'The Ceylon Spice Route, Sri Lanka Tourism', url: 'https://srilanka.travel/wellness-tourism/The_Ceylon_Spice_Route' },
];
