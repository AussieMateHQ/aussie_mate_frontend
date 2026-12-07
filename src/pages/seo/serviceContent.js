// Content for the Brisbane service pages (SEO Day 3).
// Each entry becomes a page at /<slug>. Keep the wording factual: Aussie Mate is a
// marketplace where customers post a job and cleaners send quotes, so these pages
// describe how that works and what usually affects a quote. No prices, no promises
// about results, and no claims about cleaner checks or insurance.

export const SERVICE_PAGES = [
  {
    slug: 'house-cleaning-brisbane',
    shortName: 'House cleaning',
    title: 'House Cleaning Brisbane | Local Quotes | Aussie Mate',
    description:
      'Post your house cleaning job on Aussie Mate and compare quotes from local Brisbane cleaners. One-off, weekly or fortnightly cleans.',
    h1: 'House cleaning in Brisbane',
    intro:
      'Tell us what your home needs, and local Brisbane cleaners send you quotes. You compare, chat with the ones you like, and book the one that suits your home and your budget.',
    includesTitle: 'What house cleaning can include',
    includes: [
      'Vacuuming and mopping floors throughout the home',
      'Kitchen: benchtops, sink, stovetop and the outside of appliances',
      'Bathrooms and toilets: shower, bath, basin, mirrors and floors',
      'Dusting surfaces, skirting boards and light fittings within reach',
      'Bedrooms and living areas, including making beds if you ask',
      'Extras you can request: inside the oven, inside the fridge, windows, balcony',
    ],
    factorsTitle: 'What affects your quote',
    factors: [
      'The size of the home and the number of bedrooms and bathrooms',
      'How often you want the clean: one-off, weekly or fortnightly',
      'The current condition of the home and any pets',
      'Extras such as the oven, fridge, windows or laundry',
      'Whether you need the clean on a weekday, weekend or at short notice',
    ],
    tipsTitle: 'Getting a good result',
    tips: [
      'Write a clear job description. Cleaners quote more accurately when they know the rooms, the size and any problem areas.',
      'Say what matters most, such as the kitchen and bathrooms, so the time is spent where you want it.',
      'Put away loose items and valuables before the clean so surfaces can be wiped properly.',
      'For regular cleans, tell your cleaner what you would like changed after the first visit.',
    ],
    faqs: [
      {
        q: 'How do I get house cleaning quotes in Brisbane?',
        a: 'Post a job on Aussie Mate with your suburb, the size of your home and the date you want. Local cleaners then send quotes that you can compare.',
      },
      {
        q: 'Can I book a regular weekly or fortnightly clean?',
        a: 'Yes. When you post the job you can say how often you want the clean, and cleaners will quote for that schedule.',
      },
      {
        q: 'Do I need to be home during the clean?',
        a: 'That is up to you and the cleaner. You can agree on access in the chat before the day.',
      },
      {
        q: 'What if I need extras like the oven or windows?',
        a: 'List them in your job. Cleaners can include them in the quote so there are no surprises.',
      },
    ],
    related: ['bond-cleaning-brisbane', 'office-cleaning-brisbane'],
  },
  {
    slug: 'bond-cleaning-brisbane',
    shortName: 'Bond cleaning',
    title: 'Bond Cleaning Brisbane | End of Lease Cleaners | Aussie Mate',
    description:
      'Moving out of a rental in Brisbane? Post your end of lease clean on Aussie Mate and compare quotes from local cleaners.',
    h1: 'Bond cleaning and end of lease cleaning in Brisbane',
    intro:
      'Moving out of a rental is busy enough. Post your end of lease clean, get quotes from local Brisbane cleaners, and choose the one that fits your move-out date and your property.',
    includesTitle: 'What an end of lease clean usually covers',
    includes: [
      'Kitchen: oven, stovetop, rangehood, cupboards, drawers and benchtops',
      'Bathrooms: shower screen, tiles, bath, toilet, vanity and mirrors',
      'Floors: vacuuming carpets and mopping hard floors in every room',
      'Wiping down walls, doors, switches, skirting boards and window sills',
      'Inside wardrobes, built-in shelves and storage',
      'Windows, tracks and screens, and balcony or patio if you have one',
    ],
    factorsTitle: 'What affects your quote',
    factors: [
      'The number of bedrooms and bathrooms and the size of the property',
      'Whether the property has carpet that needs a separate steam clean',
      'The current condition, for example a heavily used oven or mould in bathrooms',
      'Extras such as the garage, balcony, blinds or pet treatment',
      'How close your handover date is, since booking earlier gives more choice',
    ],
    tipsTitle: 'Before you book',
    tips: [
      'Ask your property manager or landlord for their cleaning checklist and add it to your job description.',
      'Check your tenancy agreement for any carpet cleaning or pest treatment requirements.',
      'Book a few days before your handover date so there is time to fix anything that was missed.',
      'Take dated photos of the finished property for your own records.',
    ],
    faqs: [
      {
        q: 'How much does bond cleaning cost in Brisbane?',
        a: 'It depends on the size and condition of the property and any extras. Post your job on Aussie Mate and compare the quotes you receive.',
      },
      {
        q: 'Does a bond clean include carpet cleaning?',
        a: 'Not always. Some tenancy agreements require a separate professional carpet clean, so ask cleaners to say clearly in their quote what is included.',
      },
      {
        q: 'Who holds my bond in Queensland?',
        a: 'In Queensland, rental bonds are held by the Residential Tenancies Authority (RTA). Your tenancy paperwork explains how the refund process works.',
      },
      {
        q: 'How early should I book an end of lease clean?',
        a: 'As early as you can once you know your move-out date. Weekends and the end of the month tend to book up first.',
      },
    ],
    guide: { slug: 'bond-cleaning-checklist-brisbane', label: 'Read the bond cleaning checklist for Brisbane renters' },
    guide2: { slug: 'end-of-lease-cleaning-guide-qld', label: 'Read the end of lease cleaning guide for Queensland renters' },
    related: ['house-cleaning-brisbane', 'commercial-cleaning-brisbane'],
  },
  {
    slug: 'commercial-cleaning-brisbane',
    shortName: 'Commercial cleaning',
    title: 'Commercial Cleaning Brisbane | Compare Quotes | Aussie Mate',
    description:
      'Find commercial cleaners in Brisbane for shops, offices and warehouses. Post your job on Aussie Mate and compare quotes.',
    h1: 'Commercial cleaning in Brisbane',
    intro:
      'From shopfronts to warehouses, a clean workplace is part of how customers see your business. Describe your premises and schedule on Aussie Mate, and local Brisbane cleaners send quotes for you to compare.',
    includesTitle: 'Where commercial cleaning is used',
    includes: [
      'Retail shops and showrooms',
      'Offices and shared workspaces',
      'Warehouses, workshops and depots',
      'Medical and allied health rooms, gyms and studios',
      'Cafes, salons and other customer-facing premises',
      'Common areas, entrances and amenities',
    ],
    factorsTitle: 'What affects your quote',
    factors: [
      'The floor area and the type of flooring',
      'How often you need the clean, such as daily, weekly or one-off',
      'Whether the clean happens before opening, after hours or on weekends',
      'The number of toilets, kitchenettes and high-touch areas',
      'Special requirements, such as waste handling or window cleaning',
    ],
    tipsTitle: 'Setting up a cleaning arrangement',
    tips: [
      'Write the scope as a list of tasks and how often each is done, so every quote covers the same work.',
      'Say how the cleaner will get access and whether alarms or keys are involved.',
      'Start with a trial period so you can adjust the scope after a few visits.',
      'Ask each cleaner to confirm in the chat exactly what is and is not included.',
    ],
    faqs: [
      {
        q: 'Can I get quotes for a regular commercial clean?',
        a: 'Yes. Post the job with your premises type, size and how often you need it, and cleaners will quote for that schedule.',
      },
      {
        q: 'Can cleaning happen after business hours?',
        a: 'You can state your preferred times in the job. Cleaners tell you in their quote whether they can work to them.',
      },
      {
        q: 'What is the difference between commercial and office cleaning?',
        a: 'Office cleaning is one type of commercial cleaning. Commercial covers other workplaces too, such as shops, warehouses and clinics.',
      },
      {
        q: 'Can I use Aussie Mate for a one-off clean?',
        a: 'Yes. A one-off clean before a new lease, an inspection or an event works the same way as a regular job.',
      },
    ],
    guide: { slug: 'commercial-cleaning-cost-brisbane', label: 'Read what affects the cost of commercial cleaning in Brisbane' },
    related: ['office-cleaning-brisbane', 'bond-cleaning-brisbane'],
  },
  {
    slug: 'office-cleaning-brisbane',
    shortName: 'Office cleaning',
    title: 'Office Cleaning Brisbane | Office Cleaners | Aussie Mate',
    description:
      'Looking for office cleaning services in Brisbane? Post your job on Aussie Mate and compare quotes from local office cleaners. Daily, weekly or one-off cleans.',
    h1: 'Office cleaning services in Brisbane',
    intro:
      'A tidy office makes a better place to work and a better first impression for visitors. Looking for office cleaners in Brisbane? Tell us about your space and how often it needs cleaning, and local cleaners send you quotes to compare. You choose the one that suits your office and your schedule.',
    includesTitle: 'What office cleaning can include',
    includes: [
      'Emptying bins and removing rubbish and recycling',
      'Vacuuming carpets and mopping hard floors',
      'Wiping desks, shared tables, meeting rooms and reception',
      'Kitchenette: benchtops, sink, microwave and the outside of the fridge',
      'Toilets and handwash areas, including restocking items you supply',
      'Glass doors, internal windows and entrance areas',
      'High-touch spots such as door handles, light switches and shared equipment',
    ],
    factorsTitle: 'What affects your quote',
    factors: [
      'The size of the office and the number of desks and meeting rooms',
      'How often you want the clean, from daily to monthly',
      'Whether the clean takes place before or after working hours',
      'The number of bathrooms and kitchen areas',
      'How the cleaner gets in, such as keys, security codes or an alarm',
      'Extras like carpet cleaning, internal windows or a one-off deep clean',
    ],
    tipsTitle: 'Making office cleaning run smoothly',
    tips: [
      'Ask staff to clear desks at the end of the day so surfaces can be wiped.',
      'Agree on how cleaning supplies and consumables are provided.',
      'Keep a short checklist in the chat so the cleaner and your team are on the same page.',
      'Review the arrangement after the first month and adjust the schedule if needed.',
      'Write the tasks as a list in your job, so every quote covers the same work.',
    ],
    faqs: [
      {
        q: 'How do I find an office cleaner in Brisbane?',
        a: 'Post your job on Aussie Mate with the size of your office and how often you need it. Local cleaners respond with quotes that you can compare and discuss in the chat.',
      },
      {
        q: 'Can I get a daily or weekly office clean?',
        a: 'Yes. State the days and times you prefer in the job and cleaners will quote for that schedule.',
      },
      {
        q: 'Do I have to sign a long contract?',
        a: 'Terms are agreed between you and the cleaner. Ask about notice periods in the chat before you book.',
      },
      {
        q: 'What do office cleaning services usually include?',
        a: 'Most office cleans cover rubbish removal, vacuuming and mopping, wiping desks and shared areas, the kitchenette and the toilets. List exactly what you need in the job, and each cleaner confirms what their quote covers.',
      },
      {
        q: 'How much does office cleaning cost in Brisbane?',
        a: 'It depends on the size of the office, how often it is cleaned, the hours and the extras. Post your job with those details and compare the quotes you receive.',
      },
      {
        q: 'Can the office be cleaned after hours?',
        a: 'Yes. Say in the job when the office is empty, for example early morning or evening, and cleaners tell you in their quote whether they can work to that time.',
      },
      {
        q: 'Who provides the cleaning products?',
        a: 'This is agreed between you and the cleaner. Ask in the chat before you book, so everyone knows what is supplied.',
      },
      {
        q: 'Can I book a one-off deep clean for my office?',
        a: 'Yes. Mention it in the job description, for example before a move, an inspection or a new team starting.',
      },
    ],
    guide: { slug: 'office-cleaning-cost-brisbane', label: 'Read what affects the cost of office cleaning in Brisbane' },
    related: ['commercial-cleaning-brisbane', 'house-cleaning-brisbane'],
  },
  {
    slug: 'carpet-cleaning-brisbane',
    shortName: 'Carpet cleaning',
    title: 'Carpet Cleaning Brisbane | Local Quotes | Aussie Mate',
    description:
      'Post your carpet cleaning job on Aussie Mate and compare quotes from local Brisbane carpet cleaners. Steam cleaning, stain treatment and deep cleans.',
    h1: 'Carpet cleaning in Brisbane',
    intro:
      'Tell us about your carpets and what they need, and local Brisbane carpet cleaners send you quotes. You compare, chat with the ones you like, and book the one that suits your home and your schedule.',
    includesTitle: 'What carpet cleaning can include',
    includes: [
      'Steam cleaning (hot water extraction) for carpets throughout the home',
      'Stain and spot treatment for everyday marks and spills',
      'Deodorising to help freshen rooms after the clean',
      'Rugs and mats, cleaned separately on request',
      'Pre-vacuuming before the steam clean, where offered',
      'Traffic-area focus for hallways, stairs and living rooms',
    ],
    factorsTitle: 'What affects your quote',
    factors: [
      'The number of rooms or the total carpet area',
      'The current condition, such as heavy stains, odours or pet marks',
      'Whether you need a one-off clean or a regular schedule',
      'Extras such as rugs, upholstery or a scotchgard-style protective treatment',
      'How soon you need the clean, including weekend or short-notice bookings',
    ],
    tipsTitle: 'Getting a good result',
    tips: [
      'Point out problem areas and stains in your job description so cleaners can quote accurately.',
      'Mention if the carpet has any history of flooding, pets or heavy traffic.',
      'Move small furniture and clear the floor where you can before the clean.',
      'Ask how long the carpet needs to dry before you walk on it again.',
    ],
    faqs: [
      {
        q: 'How do I get carpet cleaning quotes in Brisbane?',
        a: 'Post a job on Aussie Mate with your suburb, the number of rooms and the date you want. Local carpet cleaners then send quotes that you can compare.',
      },
      {
        q: 'Can carpet cleaning remove old stains?',
        a: 'It depends on the stain and the carpet fibre. Describe the marks in your job so cleaners can tell you what to expect before you book.',
      },
      {
        q: 'How long does carpet take to dry after cleaning?',
        a: 'This varies by method and ventilation. Ask your cleaner for an estimate when you discuss the job in the chat.',
      },
      {
        q: 'Can I book carpet cleaning together with a bond clean?',
        a: 'Yes. Mention it in your job description and cleaners can quote for both as part of the same visit.',
      },
    ],
    related: ['house-cleaning-brisbane', 'bond-cleaning-brisbane'],
  },
  {
    slug: 'gardening-brisbane',
    shortName: 'Gardening',
    title: 'Gardening Brisbane | Local Quotes | Aussie Mate',
    description:
      'Post your gardening job on Aussie Mate and compare quotes from local Brisbane gardeners. Lawn mowing, garden maintenance and clean-ups.',
    h1: 'Gardening services in Brisbane',
    intro:
      'Tell us what your garden needs, and local Brisbane gardeners send you quotes. You compare, chat with the ones you like, and book the one that suits your garden and your schedule.',
    includesTitle: 'What gardening can include',
    includes: [
      'Lawn mowing, edging and tidying garden borders',
      'Hedge and shrub trimming',
      'Weeding and garden bed maintenance',
      'Green waste removal after the job',
      'Seasonal clean-ups for overgrown or neglected gardens',
      'Small planting jobs on request',
    ],
    factorsTitle: 'What affects your quote',
    factors: [
      'The size of the garden and lawn area',
      'How overgrown the garden currently is',
      'Whether you want a one-off tidy-up or an ongoing schedule',
      'Access to the garden and whether green waste needs removing',
      'Extras such as hedge trimming or garden bed work',
    ],
    tipsTitle: 'Getting a good result',
    tips: [
      'Describe the size of the lawn and garden beds in your job so quotes are accurate.',
      'Say whether you want green waste taken away or left on site.',
      'Point out any trees, hedges or garden beds that need particular attention.',
      'For an ongoing schedule, tell your gardener what you would like adjusted after the first visit.',
    ],
    faqs: [
      {
        q: 'How do I get gardening quotes in Brisbane?',
        a: 'Post a job on Aussie Mate with your suburb, the size of your garden and the date you want. Local gardeners then send quotes that you can compare.',
      },
      {
        q: 'Can I book a regular lawn mowing schedule?',
        a: 'Yes. When you post the job you can say how often you want the lawn mowed, and gardeners will quote for that schedule.',
      },
      {
        q: 'Do I need to be home while the gardening is done?',
        a: 'That is up to you and the gardener. You can agree on access in the chat before the day.',
      },
      {
        q: 'Can gardeners remove green waste?',
        a: 'Many can. Mention it in your job so gardeners can include it, or tell you if there is a separate cost, in their quote.',
      },
    ],
    related: ['handyman-brisbane', 'house-cleaning-brisbane'],
  },
  {
    slug: 'handyman-brisbane',
    shortName: 'Handyman',
    title: 'Handyman Brisbane | Local Quotes | Aussie Mate',
    description:
      'Post your handyman job on Aussie Mate and compare quotes from local Brisbane handypeople. Repairs, assembly, installations and home maintenance.',
    h1: 'Handyman services in Brisbane',
    intro:
      'Tell us what needs doing around your home, and local Brisbane handypeople send you quotes. You compare, chat with the ones you like, and book the one that suits the job and your schedule.',
    includesTitle: 'What a handyman can help with',
    includes: [
      'General repairs around the home',
      'Furniture assembly',
      'Minor carpentry, such as shelving or small fittings',
      'Hanging items like TVs, mirrors and picture frames',
      'Fixture and fitting installation',
      'General home maintenance and odd jobs',
    ],
    factorsTitle: 'What affects your quote',
    factors: [
      'The type and number of jobs you need done',
      'Whether materials are supplied by you or the handyman',
      'How long the job is likely to take',
      'Access to the property and any tools or equipment required',
      'Whether you need the job done on a weekday, weekend or at short notice',
    ],
    tipsTitle: 'Getting a good result',
    tips: [
      'List each job separately in your job description so quotes cover everything.',
      'Say whether you already have materials or need the handyman to supply them.',
      'Share photos of the job where you can, so quotes are more accurate.',
      'Ask about access, such as keys or building entry, before the day.',
    ],
    faqs: [
      {
        q: 'How do I get handyman quotes in Brisbane?',
        a: 'Post a job on Aussie Mate describing what you need done, your suburb and the date you want. Local handypeople then send quotes that you can compare.',
      },
      {
        q: 'Can I list more than one job in a single post?',
        a: 'Yes. List each task clearly so handypeople can quote for the full list of jobs.',
      },
      {
        q: 'Do I need to supply materials?',
        a: 'That is agreed between you and the handyman. Ask in the chat before you book so everyone knows what is supplied.',
      },
      {
        q: 'Can a handyman do small jobs, not just big projects?',
        a: 'Yes. Small jobs and odd tasks are common on Aussie Mate, as well as larger maintenance work.',
      },
    ],
    related: ['gardening-brisbane', 'house-cleaning-brisbane'],
  },
  {
    slug: 'removalists-brisbane',
    shortName: 'Removalists',
    title: 'Removalists Brisbane | Local Quotes | Aussie Mate',
    description:
      'Post your move on Aussie Mate and compare quotes from local Brisbane removalists. Home moves, office relocations and single-item transport.',
    h1: 'Removalists in Brisbane',
    intro:
      'Tell us about your move, and local Brisbane removalists send you quotes. You compare, chat with the ones you like, and book the one that suits your move date and your budget.',
    includesTitle: 'What removalists can help with',
    includes: [
      'Home moves, from a single room to a full house',
      'Office and commercial relocations',
      'Single large-item transport, such as furniture or appliances',
      'Loading and unloading at both ends of the move',
      'Packing materials and boxes, where offered',
      'Short-notice and weekend moves',
    ],
    factorsTitle: 'What affects your quote',
    factors: [
      'The size of the move, such as number of rooms or items',
      'The distance between the pickup and drop-off addresses',
      'Access at both properties, such as stairs, lifts or parking',
      'Whether you need packing help or just transport',
      'How soon you need the move, including weekends and end-of-month dates',
    ],
    tipsTitle: 'Getting a good result',
    tips: [
      'List the rooms or items being moved in your job description so quotes are accurate.',
      'Mention stairs, lifts or tight access at either address.',
      'Book as early as you can, since weekends and end-of-month dates fill up first.',
      'Ask what is and is not included, such as packing materials or furniture disassembly.',
    ],
    faqs: [
      {
        q: 'How do I get removalist quotes in Brisbane?',
        a: 'Post a job on Aussie Mate with your pickup and drop-off suburbs, the size of your move and the date you want. Local removalists then send quotes that you can compare.',
      },
      {
        q: 'Can removalists help with office moves, not just homes?',
        a: 'Yes. Many removalists on Aussie Mate handle both residential and commercial relocations — mention your job type when you post it.',
      },
      {
        q: 'Do removalists provide boxes and packing materials?',
        a: 'Some do. Ask in the chat before you book so you know what is included in the quote.',
      },
      {
        q: 'How early should I book my move?',
        a: 'As early as you can once you have a date. Weekends and the end of the month tend to book up first.',
      },
    ],
    related: ['handyman-brisbane', 'gardening-brisbane'],
  },
]

export const getServicePage = (slug) => SERVICE_PAGES.find((p) => p.slug === slug)
