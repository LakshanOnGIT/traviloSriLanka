import { m } from '@/lib/i18n/mark';

// FairPrice text comes from the database (or data/fairprice-seed.json), so it cannot be wrapped
// in m() where it is written. This list marks the bundled text for translation; the components
// show every value with t(value). Text a moderator adds later shows in English until it is
// added here and translated. content.test.ts checks this list against the seed file.
//
// Left out on purpose: place names (route ends, sights, ride app product names such as
// "PickMe Tuk") and the Sinhala and Tamil phrases with their pronunciation.

/** Areas and regions used to group routes and filter scam alerts (also the values sent with a report). */
export const AREA_TEXT = [m('South coast'), m('Cultural Triangle'), m('Anywhere')];

/** Fare rule labels and notes. */
export const FARE_RULE_TEXT = [
  m('Street tuk'),
  m('Agree before you ride'),
  m('Upfront price'),
  m('May surge'),
  m('Small car, A/C'),
];

/** Price list categories, item names (not place names) and notes. */
export const PRICE_TEXT = [
  m('Entry fees (foreign adult)'),
  m('Transport'),
  m('Food & drink'),
  m('Charged in USD at the ticket office'),
  m('Paid at the temple gate'),
  m('Cover shoulders and knees'),
  m('Ticket office is at the foot of the steps'),
  m('Free. Nobody should charge you to walk there'),
  m('Free to walk around'),
  m('Kandy → Ella train, 2nd class reserved'),
  m('Book only on the official site or at the station'),
  m('Colombo → Galle express bus'),
  m('Per person, from Makumbura'),
  m('Yala safari jeep, half day'),
  m('Per jeep. Park ticket is extra'),
  m('Mirissa whale watching'),
  m('Per person. Season is Nov–Apr'),
  m('Airport → Colombo taxi'),
  m('Per car, by expressway'),
  m('King coconut (thambili)'),
  m('Roadside stall'),
  m('Rice and curry, local place'),
  m('Lunch portion'),
  m('Chicken kottu'),
  m('Evening street food'),
  m('Hoppers (appa), each'),
  m('Egg hopper costs a little more'),
  m('Milk tea'),
  m('Local tea shop'),
  m('Water, 1.5 L bottle'),
  m('Check the printed MRP'),
];

/** Scam alerts. */
export const SCAM_TEXT = [
  m('"The temple is closed today"'),
  m('A friendly stranger says the site is closed for a ceremony and offers a tuk to a "special" temple. The ride ends at a gem or tea shop that pays them commission.'),
  m('Walk to the entrance and check for yourself.'),
  m('Gems to resell at home'),
  m('You are told you can buy gems cheaply and sell them abroad for double. The stones are overpriced or fake.'),
  m('Only buy from shops with a National Gem and Jewellery Authority certificate, and never as an investment.'),
  m('Reserved train seats resold'),
  m('Kandy to Ella reserved seats sell out, and touts sell them at several times the price or sell fake printouts.'),
  m('Buy on the official railway booking site or at the station. Unreserved tickets are sold on the day.'),
  m('Tuk fare changes on arrival'),
  m('The driver agreed a price but asks for more at the end, or says the price was per person.'),
  m('Agree the price for the whole tuk before you get in, or use the meter or a ride app.'),
  m('Spice garden hard sell'),
  m('A free tour and massage end with strong pressure to buy oils and spices at several times the market price.'),
  m('Enjoy the tour and say no firmly. Buy spices at a supermarket.'),
  m('Stilt fishermen photo fee'),
  m('Posed stilt fishermen near Koggala ask for payment after you take a photo.'),
  m('Ask the price before you take a photo.'),
  m('"Elephant festival today only"'),
  m('A stranger near Galle Face says there is a festival today and offers a cheap tuk. It ends at a shop.'),
  m('Decline and check events online.'),
  // What the scam report API stores as the body when a traveller gives none.
  m('No details given.'),
];

/** The English meaning of each phrase (the Sinhala and Tamil stay as they are). */
export const PHRASE_TEXT = [
  m('How much?'),
  m('Please use the meter'),
  m("That's too expensive"),
  m('Stop here, please'),
  m('No, thank you'),
  m('Thank you'),
];
