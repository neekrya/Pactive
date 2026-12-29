import type { StaticImageData } from 'next/image';
import road from '@/images/road.jpg';
import spend from '@/images/spend.jpg';
import sleep from '@/images/sleep.jpg';
import scroll from '@/images/scroll.jpg';

// the address used in canonical links, the sitemap and share previews
export const SITE_URL = 'https://pactive.in';
export const HELLO = 'hello@pactive.in';
export const BRANDS_MAILTO = 'mailto:brands@pactive.in?subject=Partner%20with%20Pactive';
export const LINKEDIN = 'https://www.linkedin.com/company/pactiveofficial';

export const NAV = [
  { href: '/how-it-works', label: 'How It Works' },
  { href: '/pacts', label: 'Pacts' },
  { href: '/for-brands', label: 'For Brands' },
  { href: '/our-story', label: 'Our Story' },
  { href: '/faq', label: 'FAQ' },
];

export type Pact = {
  slug: string;
  name: string;
  days: number;
  reward: string;
  proof: string;
  line: string;
  counts: string[];
  misses: string[];
  image: StaticImageData;
  alt: string;
};

export const PACTS: Pact[] = [
  {
    slug: 'move-every-day',
    name: 'Move Every Day',
    days: 15,
    reward: 'A sportswear voucher',
    proof: 'GPS, every morning',
    line: 'Run, walk or work out. Whatever gets you off the couch.',
    counts: ['A run or a walk', 'A gym session', 'Any workout you can check in from'],
    misses: ['Checking in from the couch', 'Doubling up tomorrow'],
    image: road,
    alt: 'Woman running down a straight road lined with tall pines',
  },
  {
    slug: 'no-impulse-spend',
    name: 'No Impulse Spend',
    days: 20,
    reward: 'A month of finance app premium',
    proof: 'A daily photo of your spending log',
    line: 'No impulse buys and no food delivery. Nothing you did not plan.',
    counts: ['Rent, bills and groceries', 'Anything you planned before today'],
    misses: ['Late-night carts', 'Food delivery'],
    image: spend,
    alt: 'Hands sliding a banknote into a leather wallet',
  },
  {
    slug: 'sleep-by-11pm',
    name: 'Sleep By 11pm',
    days: 10,
    reward: 'A sleep and wellness product',
    proof: 'A check-in before midnight',
    line: 'Phone down, lights off by 11.',
    counts: ['In bed with the lights off by 11', 'Checking in before midnight'],
    misses: ['One more episode', 'Checking in after midnight'],
    image: sleep,
    alt: 'Bedside lamp glowing beside a made bed at night',
  },
  {
    slug: 'no-scroll-evenings',
    name: 'No-Scroll Evenings',
    days: 21,
    reward: 'A mindfulness app subscription',
    proof: 'A photo check-in',
    line: 'After 9pm, the phone goes down.',
    counts: ['Reading, writing, cooking, talking', 'Calls you need to take'],
    misses: ['Feeds after 9pm', '"Just five minutes"'],
    image: scroll,
    alt: 'Open journal beside a lit candle on a dark desk',
  },
];

export const STEPS = [
  { name: 'Pick', text: 'Choose a pact, 7 to 30 days long. Run, sleep early, stop scrolling.' },
  { name: 'Check In', text: 'Prove it daily with GPS or a quick photo. Ten seconds.' },
  { name: 'Finish', text: 'Miss too many days and someone else takes your spot.' },
  { name: 'Earn', text: 'Collect a product, voucher or membership, paid for by the brand.' },
];

export const FAQS = [
  { q: 'What happens if I miss a day?', a: "Miss too many and your spot closes. No penalty fees. You just don't get that reward.", home: true },
  { q: 'Is Pactive free?', a: 'Yes. No subscription, no card. Brands fund the rewards.', home: true },
  { q: 'How do you verify I did it?', a: 'GPS for habits tied to a place. A quick photo for everything else.', home: true },
  { q: 'Is the app live right now?', a: "Not yet. Join the list and we'll reach out personally when your first pact is ready.", home: true },
  { q: 'Who pays for the rewards?', a: 'The brand sponsoring that pact. You never pay for a reward.' },
  { q: 'How long is a pact?', a: 'Between 7 and 30 days. You see the length and the reward before you commit.' },
  { q: 'Can I do a pact with a friend?', a: "Yes. Invite them, they accept, and you see each other's check-ins in real time." },
  { q: 'Do I have to invite anyone?', a: 'No. You can run any pact solo.' },
  { q: 'What do brands see about me?', a: 'Total completions and redemptions, plus whatever you choose to share when you claim a reward. Never your check-in photos or location history.' },
  { q: 'Who can join?', a: 'Anyone aged 18 or over. One account per person.' },
];
