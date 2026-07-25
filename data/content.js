// Centralized copy + data for the Verdane landing page.
// Keeping content separate from components makes it easy to
// swap copy, prices, or reviews without touching layout code.

export const brand = {
  name: 'Verdane',
  tagline: 'Water, on your terms.',
}

export const nav = {
  links: [
    { label: 'How it works', href: '#how' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Shop', href: '#offer' },
    { label: 'FAQ', href: '#faq' },
  ],
}

export const utilityBarItems = [
  'Free worldwide shipping',
  '2-Year Guarantee',
  '4.9/5 from 2,300+ gardeners',
]

export const hero = {
  eyebrow: 'Smart Irrigation, Reimagined',
  heading: ['The garden that waters', 'itself.'],
  lead: "Verdane learns your garden's rhythm and waters it to the minute — from your phone, from anywhere on earth. No hoses to drag. No days missed.",
  primaryCta: { label: 'Shop Verdane — £69', href: '#offer' },
  secondaryCta: { label: 'See how it works', href: '#how' },
  rating: { score: '4.9', count: '2,347 verified reviews' },
  trust: ['2-Year Warranty', '30-Day Returns', 'IP67 Weatherproof'],
  device: {
    label: 'Verdane Valve · Zone 01',
    title: 'Front Garden Bed',
    days: [
      { day: 'M', active: true },
      { day: 'T', active: false },
      { day: 'W', active: true },
      { day: 'T', active: false },
      { day: 'F', active: true },
      { day: 'S', active: false },
      { day: 'S', active: false },
    ],
    rows: [
      { label: 'Next watering', value: '06:30 · 8 min' },
      { label: 'Soil status', value: 'Optimal', pill: true },
      { label: 'Water used this week', value: '31% less' },
    ],
  },
  floatBadge: { number: '38%', label: ['Average', 'Water Saved'] },
}

export const problem = {
  eyebrow: 'The Problem',
  heading: 'Every garden dies the same slow way.',
  cards: [
    {
      title: 'One missed weekend',
      body: 'You go away for three days and come back to wilted beds and a lawn gone yellow at the edges.',
    },
    {
      title: 'Guesswork watering',
      body: 'Too much, too little — hand-watering is never consistent, and plants pay the price for it.',
    },
    {
      title: 'A chore you resent',
      body: "Dragging hoses and turning taps every evening isn't relaxing — it's one more thing on the list.",
    },
  ],
}

export const howItWorks = {
  eyebrow: 'The Solution',
  heading: 'Meet Verdane.',
  steps: [
    {
      index: '1',
      title: 'Connect',
      body: 'Fit it to any standard outdoor tap in under two minutes. No tools, no plumber.',
    },
    {
      index: '2',
      title: 'Schedule',
      body: "Set watering days and durations in the app — or let Verdane's smart schedule do it for you.",
    },
    {
      index: '3',
      title: 'Grow',
      body: "Walk away. Verdane waters precisely, on time, whether you're upstairs or on another continent.",
    },
  ],
}

export const benefits = {
  eyebrow: 'Why Gardeners Switch',
  heading: 'Built around outcomes, not switches.',
  intro:
    'Every feature exists for one reason: a garden that thrives without asking anything of you.',
  items: [
    {
      icon: 'target',
      title: 'Never come home to a dead garden',
      body: "Watering continues on schedule whether you're away for a weekend or a month.",
    },
    {
      icon: 'droplet',
      title: 'Cut your water bill',
      body: 'Precision drip and timed cycles use up to 38% less water than hand-watering.',
    },
    {
      icon: 'phone',
      title: 'Control it from anywhere',
      body: 'One tap in the app starts, stops, or adjusts watering — from any room, any country.',
    },
    {
      icon: 'chore',
      title: 'No more evening chores',
      body: 'Retire the hose-dragging routine. Verdane runs quietly in the background, every day.',
    },
    {
      icon: 'check',
      title: 'Consistency plants can rely on',
      body: 'The same precise amount, at the same time, every time — the single biggest driver of healthy growth.',
    },
    {
      icon: 'sparkle',
      title: 'Voice control built in',
      body: 'Works natively with Alexa and Google Home — no extra hub required.',
    },
  ],
}

export const beforeAfter = {
  eyebrow: 'The Shift',
  heading: 'Before Verdane. After Verdane.',
  before: {
    tag: 'Without Verdane',
    items: [
      'Watering depends on remembering',
      'Trips away mean asking a favour',
      'Over- and under-watered patches',
      'Hoses out on the lawn all summer',
      "No idea how much water you're using",
    ],
  },
  after: {
    tag: 'With Verdane',
    items: [
      'Watering happens automatically',
      'Travel with zero garden anxiety',
      'Even, precise coverage every time',
      'One tidy valve at the tap, always',
      'A weekly water-use report in the app',
    ],
  },
}

export const stats = [
  { value: '12,400+', label: 'Gardens Watered' },
  { value: '38%', label: 'Avg. Water Saved' },
  { value: '4.9/5', label: '2,347 Reviews' },
  { value: '2 Yr', label: 'Guarantee' },
]

export const testimonials = {
  eyebrow: 'Social Proof',
  heading: 'What gardeners are saying.',
  summary: { score: '4.9', count: '2,347 verified reviews' },
  reviews: [
    {
      quote:
        'Left for two weeks in July and came home to the healthiest my beds have looked all year. Installed it myself in five minutes.',
      name: 'Eleanor H.',
      location: 'Bristol, UK',
    },
    {
      quote:
        "The app is genuinely simple. I set a schedule once and haven't touched a tap since. My water bill actually dropped.",
      name: 'Marcus T.',
      location: 'Leeds, UK',
    },
    {
      quote:
        "Bought it for my mum's garden since she struggles with the outdoor tap now. She controls the whole thing from her phone.",
      name: 'Priya S.',
      location: 'Manchester, UK',
    },
  ],
}

export const offers = {
  eyebrow: 'Choose Your Setup',
  heading: 'Built to grow with your garden.',
  plans: [
    {
      name: 'Single Valve',
      sub: 'One zone · perfect for a single bed or lawn area',
      price: '£69',
      wasPrice: '£99',
      features: ['1 × Verdane Smart Valve', 'App + voice control', '2-year warranty'],
      featured: false,
    },
    {
      name: 'Dual-Zone Bundle',
      sub: 'Two zones · front and back garden covered',
      price: '£119',
      wasPrice: '£198',
      features: [
        '2 × Verdane Smart Valve',
        'App + voice control',
        'Drip line starter kit included',
        '2-year warranty',
      ],
      featured: true,
      badge: 'Most Popular',
    },
    {
      name: 'Complete Garden Kit',
      sub: 'Three zones + full drip irrigation kit',
      price: '£169',
      wasPrice: '£297',
      features: [
        '3 × Verdane Smart Valve',
        'Full drip & micro-spray kit',
        'Priority support',
        '2-year warranty',
      ],
      featured: false,
    },
  ],
}

export const guarantee = {
  eyebrow: 'Our Promise',
  heading: "If it doesn't earn its place at your tap, send it back.",
  paragraphs: [
    'Verdane is fail-safe by design — if WiFi drops, your valve keeps its last saved schedule so your garden never goes without water.',
    "Try it for 30 days. If you're not convinced it's the easiest thing you've added to your garden, we'll refund you in full. Every unit also carries a 2-year warranty against manufacturing faults.",
  ],
  seal: ['2-YEAR', 'WORRY-FREE', 'GUARANTEE'],
}

export const faq = {
  eyebrow: 'Questions',
  heading: "Everything you'd ask before buying.",
  items: [
    {
      question: 'How long does installation take?',
      answer:
        'Most customers are fully set up in under five minutes. Verdane screws directly onto any standard outdoor tap (1/2" or 3/4" thread) — no tools, no plumber, no cutting into pipework.',
    },
    {
      question: 'What happens if my WiFi drops while I\'m away?',
      answer:
        "Verdane stores your last confirmed schedule directly on the device, so watering continues on time even if your home WiFi goes down. You'll get a notification the moment it reconnects.",
    },
    {
      question: 'Will it survive rain, frost, and full sun?',
      answer:
        'Yes. Verdane carries an IP67 waterproof rating and is built to stay outdoors year-round. In regions with hard freezes, we recommend disconnecting and draining it for winter — full instructions are in the app.',
    },
    {
      question: 'Does it work with drip lines, sprinklers, and hoses?',
      answer:
        'All three. Verdane fits standard garden hose threads and adapts to 1/2" and 3/4" fittings, so it works with drip irrigation, micro-spray, soaker hoses, and standard sprinklers.',
    },
    {
      question: 'Do I need batteries or a power outlet?',
      answer:
        "Verdane runs on a rechargeable internal battery that lasts around 6 months per charge under normal use, so there's no cable running across your garden. A solar top-up panel is available separately.",
    },
    {
      question: "What's your returns policy?",
      answer:
        '30 days, no questions asked. If Verdane isn\'t right for your setup, contact us for a full refund. Every order also includes a 2-year warranty against manufacturing defects.',
    },
  ],
}

export const shipping = [
  {
    icon: 'truck',
    title: 'Dispatched in 24h',
    body: 'Orders placed before 2pm ship the same working day.',
  },
  {
    icon: 'globe',
    title: 'Free worldwide shipping',
    body: 'No thresholds, no surprises — free on every order.',
  },
  {
    icon: 'shield',
    title: 'Fully tracked',
    body: 'A tracking link lands in your inbox the moment it ships.',
  },
  {
    icon: 'check',
    title: '4–8 day delivery',
    body: 'Typical delivery window to the UK, EU, and US.',
  },
]

export const finalCta = {
  eyebrow: 'Ready When You Are',
  heading: 'Give your garden one less thing to worry about.',
  body: 'Join 12,400+ gardeners who stopped thinking about watering — and started enjoying the results.',
  stockLabel: 'This batch: 213 of 300 claimed',
  stockPercent: 71,
  cta: { label: 'Shop Verdane — From £69', href: '#offer' },
}

export const stickyAddToCart = {
  name: 'Verdane Smart Valve',
  price: '£69',
  wasPrice: '£99',
  cta: { label: 'Add to Cart', href: '#offer' },
}

export const footer = {
  links: [
    { label: 'FAQ', href: '#faq' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Contact', href: '#' },
    { label: 'Privacy', href: '#' },
  ],
  copyright: '© 2026 Verdane. All rights reserved. Water, on your terms.',
}
