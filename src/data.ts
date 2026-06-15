/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Program, Testimonial, NewsArticle } from './types';

export const programsData: Program[] = [
  {
    id: 'food',
    title: 'Food Distribution',
    description: 'Ensuring no one goes to bed hungry.',
    longDescription: 'Our Food Distribution initiative works relentlessly in drought-affected regions and IDP camps across Mogadishu, Baidoa, and rural districts to distribute balanced food packages containing rice, flour, oil, and dates. During Ramadan and acute seasons, we provide cooked meals to thousands of families.',
    image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=600&auto=format&fit=crop',
    impactGoal: 'Goal: Distribute 150,000 kg of food rations to support 30,000 families across Somalia.',
    iconName: 'Soup'
  },
  {
    id: 'education',
    title: 'Education Support',
    description: 'Building schools and providing learning opportunities.',
    longDescription: 'We build, restore, and support community primary schools in Garowe, Hargeisa, and remote pastoral villages. We provide learning materials, school uniforms, and construct separate safe bathrooms for girls, while funding teacher salaries to ensure continuous, high-quality primary education.',
    image: '/src/assets/images/somali_hero_children_1781507938976.jpg',
    impactGoal: 'Goal: Construct and support 12 schools, bringing education to 3,500 children.',
    iconName: 'GraduationCap'
  },
  {
    id: 'healthcare',
    title: 'Healthcare Services',
    description: 'Supporting health and well-being for all.',
    longDescription: 'Our mobile medical vans reach deep into remote districts where clinical facilities are hours away. We provide maternal care consultations, children health checkups, primary lab screenings, and essential prescription medications entirely free of charge.',
    image: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?q=80&w=600&auto=format&fit=crop',
    impactGoal: 'Goal: Deliver essential healthcare camps and treatment to 25,000 rural residents annually.',
    iconName: 'HeartPulse'
  },
  {
    id: 'community',
    title: 'Clean Water & Community Resilience',
    description: 'Building stronger and more resilient communities.',
    longDescription: 'We construct deep boreholes, high-yield solar-powered clean water filtration units, and traditional shallow wells in arid zones. By integrating training programs in sustainable farming and vocational tailory, we empower women and youth with self-sufficiency.',
    image: '/src/assets/images/somali_clean_water_1781507961595.jpg',
    impactGoal: 'Goal: Install 45 new water boreholes and train 800 young adults in income-generating crafts.',
    iconName: 'Handshake'
  }
];

export const testimonialsData: Testimonial[] = [
  {
    id: 't1',
    name: 'Amina Abdi',
    location: 'Mogadishu, Somalia',
    quote: 'Thanks to Khayr Foundation, our children are attending school right in our community. Seeing them learn to read and write fills my heart with joy.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=150&auto=format&fit=crop'
  },
  {
    id: 't2',
    name: 'Farah Omar',
    location: 'Garowe, Somalia',
    quote: 'The clean water borehole has changed everything for our village. We no longer have to walk hours in the heat. Our health and livestock are preserved.',
    image: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?q=80&w=150&auto=format&fit=crop'
  },
  {
    id: 't3',
    name: 'Halima Hassan',
    location: 'Kismayo, Somalia',
    quote: 'During the severe drought season, the food rations delivered by Khayr Foundation saved my family. They did not just bring food, they brought hope.',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150&auto=format&fit=crop'
  }
];

export const newsData: NewsArticle[] = [
  {
    id: 'n1',
    title: 'New High-Yield Borehole Opened near Garowe',
    date: 'June 4, 2026',
    category: 'Water Relief',
    summary: 'A new solar-powered borehole is now providing premium drinking water to 8,000+ local families.',
    content: 'We are thrilled to celebrate the opening of our newest solar-driven clean water borehole in the arid rural plains surrounding Garowe. For years, women and young children from these coordinates walked in excess of 15 kilometers daily to access untreated river water. This secure, solar-equipped borehole delivers millions of liters of pristine, life-saving drinking water directly to their doorsteps. Together with automated distribution lines and separate livestock basins, this project eliminates water-borne pathogens and shields communities from drought.',
    image: 'https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'n2',
    title: 'Ramadan Relief Food Campaign 2026',
    date: 'April 18, 2026',
    category: 'Food Aid',
    summary: 'Our ground teams distributed massive ration packages to 4,500+ vulnerable families.',
    content: 'Throughout the holy month of Ramadan, our tireless ground teams and community volunteers traveled over rugged terrain to coordinate food deliveries in major IDP zones in Baidoa and Kahda. Each designated family received a rich, packed ration designed to sustain a household of six for 30 full days. Food hampers consisted of high-grade sugar, flour, basmati rice, condensed milk, dates, tea leaves, and premium canola oil. We express our deepest gratitude to our global donors whose generosity made this large-scale food security effort possible.',
    image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'n3',
    title: 'Mobile Maternal Health Campaign Launch',
    date: 'March 11, 2026',
    category: 'Healthcare',
    summary: 'Free healthcare camp delivers vital diagnostics and treatments to remote rural sites.',
    content: 'In response to healthcare gaps in remote nomadic sectors, Khayr Foundation launched its second specialized Mobile Maternal Health and primary child clinic. Starting near Kismayo and sweeping rural routes, our dedicated team of medical experts treated more than 1,200 mothers and infants within the inaugural week. Diagnostics, prenatal ultrasound checkups, pediatric nutrition supplements, and clean drinking water purification tablets are provided, forming a vital shield against high mortality scales.',
    image: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?q=80&w=600&auto=format&fit=crop'
  }
];
