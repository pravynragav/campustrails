export const PRESET_AVATARS = [
  { id: 'chill-capybara', label: 'Chill Capybara', emoji: '🦫', color: '#f59e0b' },
  { id: 'drama-cat', label: 'Drama Cat', emoji: '🐱', color: '#ec4899' },
  { id: 'ninja-frog', label: 'Ninja Frog', emoji: '🐸', color: '#22c55e' },
  { id: 'night-owl', label: 'Night Owl', emoji: '🦉', color: '#8b5cf6' },
  { id: 'trash-panda', label: 'Chaos Raccoon', emoji: '🦝', color: '#64748b' },
  { id: 'cool-duck', label: 'Sigma Duck', emoji: '🦆', color: '#06b6d4' },
  { id: 'space-alien', label: 'Astro Gremlin', emoji: '👽', color: '#10b981' },
  { id: 'robo-nerd', label: 'Bot 3000', emoji: '🤖', color: '#3b82f6' },
];

export const ARCHETYPES = {
  'syllabus-archaeologist': {
    id: 'syllabus-archaeologist',
    title: 'The Syllabus Archaeologist',
    badge: '📜',
    accent: '#8b5cf6',
    description: 'Always finds that one ancient PDF nobody else knew existed.',
  },
  'last-bench-philosopher': {
    id: 'last-bench-philosopher',
    title: 'The Last-Bench Philosopher',
    badge: '🧘',
    accent: '#14b8a6',
    description: 'Zero panic, maximum chill, calm theory for every campus plot twist.',
  },
  'internal-survivor': {
    id: 'internal-survivor',
    title: 'The Internal Survivor',
    badge: '🛡️',
    accent: '#f97316',
    description: 'Turns 2 hours of CAT prep and pure willpower into a clean pass.',
  },
  'academic-speedrunner': {
    id: 'academic-speedrunner',
    title: 'The Academic Speedrunner',
    badge: '⚡',
    accent: '#eab308',
    description: 'Taps fast, thinks faster, finishes snacks before the bell rings.',
  },
  'attendance-strategist': {
    id: 'attendance-strategist',
    title: 'The Attendance Strategist',
    badge: '🧮',
    accent: '#3b82f6',
    description: 'Knows exact OD timings, bus schedules, and safe bunk math.',
  },
  'campus-explorer': {
    id: 'campus-explorer',
    title: 'The Campus Explorer',
    badge: '🧭',
    accent: '#06b6d4',
    description: 'Always knows where the good stalls, fests, and free snacks are.',
  },
  'feast-regular': {
    id: 'feast-regular',
    title: 'The Feast Regular',
    badge: '🍨',
    accent: '#ec4899',
    description: 'Elite timing for canteen breaks, evening noodles, and Last Wednesday.',
  },
  'hostel-social-secretary': {
    id: 'hostel-social-secretary',
    title: 'The Hostel Social Secretary',
    badge: '🎶',
    accent: '#22c55e',
    description: 'Turns a 10:30 PM "one quick doubt" visit into a full playlist session.',
  },
};

export const QUESTION_GROUPS = [
  { id: 'vibe', label: 'Vibe & Campus Situations' },
  { id: 'lore', label: 'Canteen, Fests & Traditions' },
  { id: 'sprint', label: 'Speed Sprint & Exam Chaos' },
  { id: 'bus', label: 'Day Scholar & Bus Chronicles' },
  { id: 'hostel', label: 'Hostel & Mess Chronicles' },
];

export const QUESTION_BANK = [
  // --- Group: vibe (10 Qs) ---
  {
    id: 'v1',
    group: 'vibe',
    tag: 'Fest Vibe',
    prompt: 'It’s Fiesta / Legacy / Gyan Mitra day! Where do friends find you?',
    options: [
      { id: 'a', label: 'Exploring every food stall first', archetype: 'feast-regular', feedback: 'Snacks before stages!' },
      { id: 'b', label: 'Cheering at seminar hall shows', archetype: 'campus-explorer', feedback: 'Best hype person in the room.' },
      { id: 'c', label: 'Roaming campus with the squad', archetype: 'hostel-social-secretary', feedback: 'Certified vibe tour guide.' },
      { id: 'd', label: 'Signing up for 3 events for OD', archetype: 'attendance-strategist', feedback: 'Tactical fest participation!' },
    ],
  },
  {
    id: 'v2',
    group: 'vibe',
    tag: 'Canteen Break',
    prompt: 'You have ₹15 in your pocket during break. Tea (₹12) or Coffee (₹15)?',
    options: [
      { id: 'a', label: 'Tea (₹12) + save ₹3', archetype: 'attendance-strategist', feedback: 'Smart campus budgeting!' },
      { id: 'b', label: 'Coffee (₹15) for full energy', archetype: 'academic-speedrunner', feedback: 'Instant brain boost unlocked.' },
      { id: 'c', label: 'Bun cake (₹15) instead!', archetype: 'feast-regular', feedback: 'Snack over sip — classic move.' },
      { id: 'd', label: 'Pool ₹30 with a friend for noodles', archetype: 'hostel-social-secretary', feedback: 'Noodle committee approved!' },
    ],
  },
  {
    id: 'v3',
    group: 'vibe',
    tag: 'Exam Season',
    prompt: 'Tomorrow is a CAT exam. What is your 10:30 PM energy?',
    options: [
      { id: 'a', label: 'Hunting hidden 2-mark PDFs', archetype: 'syllabus-archaeologist', feedback: 'Ancient notes unlocked!' },
      { id: 'b', label: 'Making a neat hourly timetable', archetype: 'attendance-strategist', feedback: 'Color-coded down to snack breaks.' },
      { id: 'c', label: 'Speedrunning previous year papers', archetype: 'academic-speedrunner', feedback: 'Pure exam velocity!' },
      { id: 'd', label: 'Calm vibes — "we’ll handle it"', archetype: 'internal-survivor', feedback: 'Unshakeable exam hall aura.' },
    ],
  },
  {
    id: 'v4',
    group: 'vibe',
    tag: 'Puffs Choice',
    prompt: 'Bakery counter moment: Veg Puff (₹20) or Chicken Puff (₹25)?',
    options: [
      { id: 'a', label: 'Veg Puff (₹20) — classic & crisp', archetype: 'last-bench-philosopher', feedback: 'Clean, dependable choice.' },
      { id: 'b', label: 'Chicken Puff (₹25) — worth ₹5 extra', archetype: 'feast-regular', feedback: 'Premium break upgrade!' },
      { id: 'c', label: 'Grab both if hungry enough', archetype: 'internal-survivor', feedback: 'No tough decisions today!' },
      { id: 'd', label: 'Skip puffs, get bottled Jigarthanda', archetype: 'campus-explorer', feedback: 'Coolest break move.' },
    ],
  },
  {
    id: 'v5',
    group: 'vibe',
    tag: 'Last Wednesday',
    prompt: 'Last Wednesday Feast arrives! Pick your dream dessert finale:',
    options: [
      { id: 'a', label: 'Warm Palkova first', archetype: 'feast-regular', feedback: 'Sweet-tooth royalty!' },
      { id: 'b', label: 'Chilled Jigarthanda', archetype: 'campus-explorer', feedback: 'Refreshing perfection.' },
      { id: 'c', label: 'Classic post-meal Beeda', archetype: 'last-bench-philosopher', feedback: 'Tradition respected!' },
      { id: 'd', label: 'All three — the full trio!', archetype: 'internal-survivor', feedback: 'Feast Finale champion!' },
    ],
  },
  {
    id: 'v6',
    group: 'vibe',
    tag: 'College Bag',
    prompt: 'What is inside your college bag on a random Tuesday?',
    options: [
      { id: 'a', label: '1 single notebook for all 6 subjects', archetype: 'last-bench-philosopher', feedback: 'Maximum efficiency, zero clutter.' },
      { id: 'b', label: 'A heavy laptop carried for zero reason', archetype: 'internal-survivor', feedback: 'Shoulder day every day!' },
      { id: 'c', label: 'Comb & quick touch-up kit', archetype: 'campus-explorer', feedback: 'Always photo-ready!' },
      { id: 'd', label: 'Just a pen and pure confidence', archetype: 'academic-speedrunner', feedback: 'Lightest bag on campus!' },
    ],
  },
  {
    id: 'v7',
    group: 'vibe',
    tag: 'Lunch Break',
    prompt: 'Lunch bell rings! Where is your squad speed-eating ASAP?',
    options: [
      { id: 'a', label: 'Stonebench under the trees', archetype: 'campus-explorer', feedback: 'Classic stonebench lunch club!' },
      { id: 'b', label: 'Amenities Centre (Canteen)', archetype: 'feast-regular', feedback: 'Canteen squad never misses!' },
      { id: 'c', label: 'Back-row classroom bench', archetype: 'last-bench-philosopher', feedback: 'Quickest post-lunch nap spot.' },
      { id: 'd', label: 'Waiting for a dayscholar’s home tiffin!', archetype: 'hostel-social-secretary', feedback: 'Divine home food unlocked!' },
    ],
  },
  {
    id: 'v8',
    group: 'vibe',
    tag: 'Project Hunt',
    prompt: 'Need a mini-project title by tomorrow. What’s your real mentor?',
    options: [
      { id: 'a', label: 'Asking AI to carry the whole idea', archetype: 'academic-speedrunner', feedback: 'AI carries us all!' },
      { id: 'b', label: 'Asking our project mentor nicely', archetype: 'attendance-strategist', feedback: 'Approved on the first try!' },
      { id: 'c', label: 'Editing a senior’s 2026 PDF title', archetype: 'syllabus-archaeologist', feedback: 'Fresh coat of paint on 2026 lore!' },
      { id: 'd', label: 'Still brainstorming at 11:59 PM', archetype: 'internal-survivor', feedback: 'Midnight deadline energy!' },
    ],
  },
  {
    id: 'v9',
    group: 'vibe',
    tag: 'Missed Bus',
    prompt: 'You missed the evening college bus! What is your survival plan?',
    options: [
      { id: 'a', label: 'Wait on stonebench in kosukadi', archetype: 'internal-survivor', feedback: 'Mosquitoes + evening breeze combo!' },
      { id: 'b', label: 'Pretend to study peacefully in Library', archetype: 'syllabus-archaeologist', feedback: 'Productive plot twist!' },
      { id: 'c', label: 'Catch the next outbus fast', archetype: 'academic-speedrunner', feedback: 'Speedrun commute unlocked!' },
      { id: 'd', label: 'Accept fate & enjoy the breeze', archetype: 'last-bench-philosopher', feedback: 'Zero stress, pure zen!' },
    ],
  },
  {
    id: 'v10',
    group: 'vibe',
    tag: 'Campus Debate',
    prompt: 'Who wins the daily Mepco struggle debate?',
    options: [
      { id: 'a', label: 'Dayscholars bringing divine home food', archetype: 'feast-regular', feedback: 'True MVPs of lunch break!' },
      { id: 'b', label: 'Hostellers surviving 10:30 PM vibes', archetype: 'hostel-social-secretary', feedback: 'Hostel unity undefeated!' },
      { id: 'c', label: 'Near-college folks waking up at 8:25 AM', archetype: 'last-bench-philosopher', feedback: '5-minute commute luxury!' },
      { id: 'd', label: 'Equal carry — both squads suffer!', archetype: 'internal-survivor', feedback: 'Peace treaty signed!' },
    ],
  },

  // --- Group: lore (12 Qs) ---
  {
    id: 'l1',
    group: 'lore',
    tag: 'Canteen Price',
    prompt: 'How much does a hot cup of Tea cost at the canteen?',
    correctOptionId: 'b',
    options: [
      { id: 'a', label: '₹6', feedback: 'Too low!' },
      { id: 'b', label: '₹12', feedback: 'Spot on! ₹12 tea keeps classes alive.' },
      { id: 'c', label: '₹25', feedback: 'That’s chicken puff price!' },
      { id: 'd', label: '₹40', feedback: 'Airport prices?!' },
    ],
  },
  {
    id: 'l2',
    group: 'lore',
    tag: 'Canteen Price',
    prompt: 'What is the price of a Chicken Puff vs a Veg Puff?',
    correctOptionId: 'a',
    options: [
      { id: 'a', label: 'Chicken ₹25 / Veg ₹20', feedback: 'Exact canteen math!' },
      { id: 'b', label: 'Chicken ₹40 / Veg ₹10', feedback: 'Nope, off by a bit!' },
      { id: 'c', label: 'Chicken ₹15 / Veg ₹12', feedback: 'That’s Coffee & Tea prices!' },
      { id: 'd', label: 'Both cost ₹35', feedback: 'Try again!' },
    ],
  },
  {
    id: 'l3',
    group: 'lore',
    tag: 'Fest Season',
    prompt: 'Which set lists real Mepco fest names?',
    correctOptionId: 'c',
    options: [
      { id: 'a', label: 'Coachella & Comic-Con', feedback: 'Wrong continent!' },
      { id: 'b', label: 'QueueFest & BunkCon', feedback: 'Funny, not official!' },
      { id: 'c', label: 'Fiesta, Legacy & Gyan Mitra', feedback: 'Correct! Iconic Mepco fests.' },
      { id: 'd', label: 'CAT-1 & Re-Test', feedback: 'Definitely not a fest!' },
    ],
  },
  {
    id: 'l4',
    group: 'lore',
    tag: 'Girls Hostel',
    prompt: 'What creates one of the longest queues near the campus store on weekends?',
    correctOptionId: 'b',
    options: [
      { id: 'a', label: 'Collecting chalk pieces', feedback: 'Definitely not!' },
      { id: 'b', label: 'The weekend girls’ hostel store rush', feedback: 'Facts! Stocking up on snacks together.' },
      { id: 'c', label: 'Ordering lab coats at midnight', feedback: 'Not at the store!' },
      { id: 'd', label: 'Signing up for 6 AM sprints', feedback: 'Rarely!' },
    ],
  },
  {
    id: 'l5',
    group: 'lore',
    tag: 'Exam Survival',
    prompt: 'During CAT study holidays, what happens right after making a "strict timetable"?',
    correctOptionId: 'd',
    options: [
      { id: 'a', label: 'All 5 units finish in 2 hours', feedback: 'In our dreams!' },
      { id: 'b', label: 'The syllabus shrinks by half', feedback: 'If only!' },
      { id: 'c', label: 'Exams get postponed automatically', feedback: 'Wishful thinking!' },
      { id: 'd', label: 'A nap or group chat breaks the plan', feedback: '100% relatable exam canon!' },
    ],
  },
  {
    id: 'l6',
    group: 'lore',
    tag: 'Snack Mystery',
    prompt: 'Which campus snack stall is joked about as "never having opened"?',
    correctOptionId: 'c',
    options: [
      { id: 'a', label: 'The bun cake counter', feedback: 'Always open!' },
      { id: 'b', label: 'The coffee counter', feedback: 'Open every break!' },
      { id: 'c', label: 'The pani poori shop', feedback: 'The Great Snack Mystery!' },
      { id: 'd', label: 'The juice fridge', feedback: 'Always stocked!' },
    ],
  },
  {
    id: 'l7',
    group: 'lore',
    tag: 'Exam Hall',
    prompt: 'What is the #1 pre-CAT check outside the exam hall?',
    correctOptionId: 'a',
    options: [
      { id: 'a', label: 'ID card, pen & calculator check', feedback: 'Internal Survivor basics locked!' },
      { id: 'b', label: 'Ordering evening noodles', feedback: 'Save that for after the paper!' },
      { id: 'c', label: 'Checking fest dance timings', feedback: 'Wrong week!' },
      { id: 'd', label: 'Reading Unit 5 from scratch in 2 mins', feedback: 'High stress, low retention!' },
    ],
  },
  {
    id: 'l8',
    group: 'lore',
    tag: 'Last Wednesday',
    prompt: 'Which sweet trio ends the monthly Last Wednesday Feast?',
    correctOptionId: 'b',
    options: [
      { id: 'a', label: 'Samosa, Chutney & Tea', feedback: 'That’s evening break!' },
      { id: 'b', label: 'Palkova, Beeda & Jigarthanda', feedback: 'Legendary finale trio!' },
      { id: 'c', label: 'Veg Puff, Noodles & Coffee', feedback: 'Great canteen order, not the feast!' },
      { id: 'd', label: 'Lays, Bun Cake & Water', feedback: 'Store survival kit, not feast!' },
    ],
  },
  {
    id: 'l9',
    group: 'lore',
    tag: 'Sivakasi Commute',
    prompt: 'What famously makes Sivakasi morning bus commuters late to college?',
    correctOptionId: 'a',
    options: [
      { id: 'a', label: 'The railway gate closing!', feedback: 'Every Sivakasi student knows this pain!' },
      { id: 'b', label: 'Free bun cake traffic', feedback: 'Would be nice, not true!' },
      { id: 'c', label: 'Stopping for 3 selfies', feedback: 'Not at 8 AM!' },
      { id: 'd', label: 'A sudden marathon', feedback: 'Only when chasing the bus!' },
    ],
  },
  {
    id: 'l10',
    group: 'lore',
    tag: 'MCC Function',
    prompt: 'After a 3 PM awarding function in the MCC ends, what is everyone doing?',
    correctOptionId: 'b',
    options: [
      { id: 'a', label: 'Starting a 2-hour math quiz', feedback: 'Definitely not at 3 PM!' },
      { id: 'b', label: 'Waiting for the function to end & buses to start', feedback: 'Exact 3 PM MCC routine!' },
      { id: 'c', label: 'Camping inside till 8 PM', feedback: 'Everyone’s eyeing the exit!' },
      { id: 'd', label: 'Ordering breakfast', feedback: 'Wrong meal!' },
    ],
  },
  {
    id: 'l11',
    group: 'lore',
    tag: '3rd Year Reality',
    prompt: 'What happens to your PED (PT) period once you enter 3rd year?',
    correctOptionId: 'b',
    options: [
      { id: 'a', label: 'Daily 2-hour football matches', feedback: 'In 1st year dreams maybe!' },
      { id: 'b', label: 'No PED period — pure suffering', feedback: 'Real 3rd-year truth!' },
      { id: 'c', label: 'Free gym & swimming break', feedback: 'Wishful thinking!' },
      { id: 'd', label: 'Extra sports half-day every Friday', feedback: 'Pure fantasy!' },
    ],
  },
  {
    id: 'l12',
    group: 'lore',
    tag: 'Dayscholar MVP',
    prompt: 'What makes a dayscholar an instant legend in class?',
    correctOptionId: 'b',
    options: [
      { id: 'a', label: 'Bringing 6 empty pens', feedback: 'Not helpful!' },
      { id: 'b', label: 'Bringing divine home food for hostellers!', feedback: 'Everyday carry! True MVP.' },
      { id: 'c', label: 'Hiding lecture notes', feedback: 'Anti-hero energy!' },
      { id: 'd', label: 'Reading attendance rules aloud', feedback: 'Scary!' },
    ],
  },

  // --- Group: sprint (9 Qs) ---
  {
    id: 'b1',
    group: 'sprint',
    tag: 'Canteen Price',
    prompt: 'Price of a plate of Noodles?',
    correctOptionId: 'c',
    options: [
      { id: 'a', label: '₹12', feedback: 'That’s tea!' },
      { id: 'b', label: '₹20', feedback: 'That’s veg puff!' },
      { id: 'c', label: '₹30', feedback: 'Zoom! ₹30 noodles locked.' },
      { id: 'd', label: '₹60', feedback: 'Too pricey!' },
    ],
  },
  {
    id: 'b2',
    group: 'sprint',
    tag: 'Canteen Price',
    prompt: 'Price of a Chicken Puff?',
    correctOptionId: 'c',
    options: [
      { id: 'a', label: '₹15', feedback: 'That’s coffee or bun cake!' },
      { id: 'b', label: '₹20', feedback: 'That’s veg puff!' },
      { id: 'c', label: '₹25', feedback: 'Fast! ₹25 chicken puff.' },
      { id: 'd', label: '₹50', feedback: 'Nope!' },
    ],
  },
  {
    id: 'b3',
    group: 'sprint',
    tag: 'Exam Mode',
    prompt: 'What does "CAT" stand for in college exams?',
    correctOptionId: 'a',
    options: [
      { id: 'a', label: 'Continuous Assessment Test', feedback: 'Speedy! Internal survivor.' },
      { id: 'b', label: 'Canteen Afternoon Tea', feedback: 'Wish!' },
      { id: 'c', label: 'Campus Attendance Tracker', feedback: 'Nope!' },
      { id: 'd', label: 'Coffee And Toast', feedback: 'Exam fuel, not name!' },
    ],
  },
  {
    id: 'b4',
    group: 'sprint',
    tag: 'Office Quest',
    prompt: 'What does "OD" stand for on fest & event days?',
    correctOptionId: 'a',
    options: [
      { id: 'a', label: 'On Duty', feedback: 'Golden attendance ticket!' },
      { id: 'b', label: 'Official Dosa', feedback: 'Tasty, nope!' },
      { id: 'c', label: 'Outdated Deadline', feedback: 'Painful, nope!' },
      { id: 'd', label: 'Only Dessert', feedback: 'Save for Last Wednesday!' },
    ],
  },
  {
    id: 'b5',
    group: 'sprint',
    tag: 'Weekend Escape',
    prompt: 'Friday bus-rush ritual in the office?',
    correctOptionId: 'c',
    options: [
      { id: 'a', label: 'Buying puff coupons', feedback: 'Nope!' },
      { id: 'b', label: 'Booking concert seats', feedback: 'Nope!' },
      { id: 'c', label: 'Checking the weekend bus entry note', feedback: 'Weekend escape ready!' },
      { id: 'd', label: 'Collecting lab aprons', feedback: 'Wrong queue!' },
    ],
  },
  {
    id: 'b6',
    group: 'sprint',
    tag: 'Hostel Hour',
    prompt: 'Hostel room-visit social hour kicks off right after:',
    correctOptionId: 'd',
    options: [
      { id: 'a', label: '6:00 AM', feedback: 'Too early!' },
      { id: 'b', label: '12:30 PM', feedback: 'Lunchtime!' },
      { id: 'c', label: '4:15 PM', feedback: 'Snack break!' },
      { id: 'd', label: '10:30 PM study time', feedback: 'Room-visit o’clock!' },
    ],
  },
  {
    id: 'b7',
    group: 'sprint',
    tag: 'Bag Lore',
    prompt: 'How many subjects fit inside one single Mepco student notebook?',
    correctOptionId: 'b',
    options: [
      { id: 'a', label: 'Only 1', feedback: 'Too organized!' },
      { id: 'b', label: 'All 5 or 6 subjects!', feedback: 'One note to rule them all!' },
      { id: 'c', label: 'Half a unit', feedback: 'Small!' },
      { id: 'd', label: 'Zero — only doodles', feedback: 'Close though!' },
    ],
  },
  {
    id: 'b8',
    group: 'sprint',
    tag: 'Bag Weight',
    prompt: 'Why do students haul a heavy gaming laptop to college every day?',
    correctOptionId: 'b',
    options: [
      { id: 'a', label: 'To mine crypto in lab', feedback: 'Wild guess!' },
      { id: 'b', label: 'Zero reason — just shoulder workout!', feedback: 'Certified heavy-bag carry!' },
      { id: 'c', label: 'Because Wi-Fi demands it', feedback: 'Nope!' },
      { id: 'd', label: 'Mandatory desk weight', feedback: 'Haha no!' },
    ],
  },
  {
    id: 'b9',
    group: 'sprint',
    tag: 'Escape Plan',
    prompt: 'Classic last-resort excuse used to escape an evening class?',
    correctOptionId: 'b',
    options: [
      { id: 'a', label: '"My pen ran out of battery"', feedback: 'Creative, suspicious!' },
      { id: 'b', label: '"Paati is sick" / sudden headache!', feedback: 'Timeless classic excuse!' },
      { id: 'c', label: '"I forgot my roll number"', feedback: 'Won’t fly!' },
      { id: 'd', label: '"Too much sunlight"', feedback: 'Nice try!' },
    ],
  },

  // --- Group: bus (16 New PDF Day Scholar & Bus Questions) ---
  {
    id: 'n1',
    group: 'bus',
    tag: 'Morning Rush',
    prompt: 'Why do day scholars have to wake up so early in the morning?',
    correctOptionId: 'b',
    options: [
      { id: 'a', label: 'To enjoy the sunrise', feedback: 'Poetic, not real!' },
      { id: 'b', label: 'To catch the college bus on time', feedback: 'To catch the college bus on time!' },
      { id: 'c', label: 'To finish all assignments', feedback: 'Night-before job!' },
      { id: 'd', label: 'To watch morning movies', feedback: 'No time at 6 AM!' },
    ],
  },
  {
    id: 'n2',
    group: 'bus',
    tag: 'Bus Chronicles',
    prompt: 'What is the ultimate plan when you miss your college bus at the last minute?',
    correctOptionId: 'c',
    options: [
      { id: 'a', label: 'Go back home and sleep', feedback: 'Tempting, risky!' },
      { id: 'b', label: 'Wait for the next college bus', feedback: 'Too late!' },
      { id: 'c', label: 'Catch an outbus from Dongan', feedback: 'Catch an outbus from Dongan!' },
      { id: 'd', label: 'Call the principal', feedback: 'Definitely not!' },
    ],
  },
  {
    id: 'n3',
    group: 'bus',
    tag: 'Phone Counter',
    prompt: 'What happens at the watchman’s phone counter during peak morning hours?',
    correctOptionId: 'b',
    options: [
      { id: 'a', label: 'Everyone peacefully submits their phones', feedback: 'Only in brochures!' },
      { id: 'b', label: 'A long queue and arguments begin', feedback: 'A long queue and arguments begin!' },
      { id: 'c', label: 'The counter gives free phones', feedback: 'Wish!' },
      { id: 'd', label: 'Nobody brings a phone', feedback: 'Impossible!' },
    ],
  },
  {
    id: 'n4',
    group: 'bus',
    tag: 'Late Entry',
    prompt: 'What happens when the college bus arrives late and you still have to submit your phone at the counter?',
    correctOptionId: 'c',
    options: [
      { id: 'a', label: 'You reach the department early', feedback: 'Miracle!' },
      { id: 'b', label: 'You get a personal welcome', feedback: 'Not quite!' },
      { id: 'c', label: 'You struggle at the counter and reach the department late', feedback: 'You struggle at the counter and reach the department late!' },
      { id: 'd', label: 'The first hour gets cancelled', feedback: 'If only!' },
    ],
  },
  {
    id: 'n5',
    group: 'bus',
    tag: 'Lunch Break',
    prompt: 'What is the first mission when the lunch bell rings?',
    correctOptionId: 'b',
    options: [
      { id: 'a', label: 'Complete the class notes', feedback: 'Nobody does that at lunch!' },
      { id: 'b', label: 'Run to the canteen and grab a table', feedback: 'Run to the canteen and grab a table!' },
      { id: 'c', label: 'Go to the library', feedback: 'Wrong building when hungry!' },
      { id: 'd', label: 'Wait for the next class', feedback: 'Skip lunch?! Never.' },
    ],
  },
  {
    id: 'n6',
    group: 'bus',
    tag: 'Evening Surprise',
    prompt: 'What happens when you forget to tell your parents that you have an evening class?',
    correctOptionId: 'b',
    options: [
      { id: 'a', label: 'Go home without telling anyone', feedback: 'Panic at home!' },
      { id: 'b', label: 'Borrow a staff member’s phone and inform them', feedback: 'Borrow a staff member’s phone and inform them!' },
      { id: 'c', label: 'Ask your friend to go home for you', feedback: 'Not how it works!' },
      { id: 'd', label: 'Pretend the class got cancelled', feedback: 'Risky!' },
    ],
  },
  {
    id: 'n7',
    group: 'bus',
    tag: 'Bus Stop Race',
    prompt: 'What is the biggest evening challenge after college?',
    correctOptionId: 'a',
    options: [
      { id: 'a', label: 'Running to the bus stop to grab a seat', feedback: 'Running to the bus stop to grab a seat!' },
      { id: 'b', label: 'Finding the library', feedback: 'Not at 4:15 PM!' },
      { id: 'c', label: 'Waiting for attendance', feedback: 'Already marked!' },
      { id: 'd', label: 'Buying another notebook', feedback: 'Wait for tomorrow!' },
    ],
  },
  {
    id: 'n8',
    group: 'bus',
    tag: 'Window Seat War',
    prompt: 'What causes a mini fight between friends while travelling by bus?',
    correctOptionId: 'b',
    options: [
      { id: 'a', label: 'Who pays for snacks', feedback: 'Later!' },
      { id: 'b', label: 'Who gets the window seat', feedback: 'Who gets the window seat!' },
      { id: 'c', label: 'Who carries the bags', feedback: 'Close second!' },
      { id: 'd', label: 'Who reaches home first', feedback: 'Same bus!' },
    ],
  },
  {
    id: 'n9',
    group: 'bus',
    tag: 'Exam Day Disaster',
    prompt: 'What is the worst thing that can happen on an exam day while travelling by bus?',
    correctOptionId: 'a',
    options: [
      { id: 'a', label: 'The driver takes a different route and you reach the exam hall late', feedback: 'The driver takes a different route and you reach the exam hall late!' },
      { id: 'b', label: 'The bus reaches too early', feedback: 'Actually helpful!' },
      { id: 'c', label: 'The exam gets cancelled', feedback: 'Dream scenario!' },
      { id: 'd', label: 'You get a free holiday', feedback: 'Even better!' },
    ],
  },
  {
    id: 'n10',
    group: 'bus',
    tag: 'Unit 5 Trauma',
    prompt: 'What happens when the bus driver plays your favourite songs loudly during exam time?',
    correctOptionId: 'b',
    options: [
      { id: 'a', label: 'You finish studying all five units', feedback: 'Impossible with beats!' },
      { id: 'b', label: 'You enjoy the music and forget to study Unit 5', feedback: 'You enjoy the music and forget to study Unit 5!' },
      { id: 'c', label: 'You become the class topper', feedback: 'Not from vibing!' },
      { id: 'd', label: 'You memorize the entire textbook', feedback: 'Only the song lyrics!' },
    ],
  },
  {
    id: 'n11',
    group: 'bus',
    tag: 'Evening Playlist',
    prompt: 'What is the driver’s favourite way to test a day scholar’s patience during the evening journey?',
    correctOptionId: 'c',
    options: [
      { id: 'a', label: 'Playing peaceful instrumental music', feedback: 'Too calm!' },
      { id: 'b', label: 'Playing motivational songs', feedback: 'Rare!' },
      { id: 'c', label: 'Playing terrible songs at full volume', feedback: 'Playing terrible songs at full volume!' },
      { id: 'd', label: 'Keeping the bus completely silent', feedback: 'Never happens!' },
    ],
  },
  {
    id: 'n12',
    group: 'bus',
    tag: 'Seat Occupied',
    prompt: 'What happens when your favourite bus seat is already occupied?',
    correctOptionId: 'b',
    options: [
      { id: 'a', label: 'Politely accept another seat', feedback: 'Rare saint!' },
      { id: 'b', label: 'Start negotiating with your friend', feedback: 'Start negotiating with your friend!' },
      { id: 'c', label: 'Declare a national emergency', feedback: 'Dramatic!' },
      { id: 'd', label: 'Get down from the bus', feedback: 'Walk home?! No!' },
    ],
  },
  {
    id: 'n13',
    group: 'bus',
    tag: 'Evening Motivation',
    prompt: 'What is a day scholar’s biggest motivation to reach home in the evening?',
    correctOptionId: 'b',
    options: [
      { id: 'a', label: 'Completing assignments', feedback: 'Later!' },
      { id: 'b', label: 'Eating hot and tasty snacks at home', feedback: 'Eating hot and tasty snacks at home!' },
      { id: 'c', label: 'Starting exam preparation', feedback: 'Tomorrow!' },
      { id: 'd', label: 'Going to sleep immediately', feedback: 'After snacks!' },
    ],
  },
  {
    id: 'n14',
    group: 'bus',
    tag: 'Event Day Memories',
    prompt: 'What do day scholars do when the college bus doesn’t arrive during college events?',
    correctOptionId: 'b',
    options: [
      { id: 'a', label: 'Immediately book a cab', feedback: 'Too expensive!' },
      { id: 'b', label: 'Sit on the roadside ground and chat with friends', feedback: 'Sit on the roadside ground and chat with friends!' },
      { id: 'c', label: 'Walk all the way home', feedback: 'Too far!' },
      { id: 'd', label: 'Call the principal', feedback: 'Haha no!' },
    ],
  },
  {
    id: 'n15',
    group: 'bus',
    tag: 'Bus Escape Plan',
    prompt: 'What happens when day scholars try to escape by boarding a different bus?',
    correctOptionId: 'c',
    options: [
      { id: 'a', label: 'The driver drops them at their favourite stop', feedback: 'Plot twist: no!' },
      { id: 'b', label: 'They get a free ride', feedback: 'Nope!' },
      { id: 'c', label: 'The driver refuses to drop them at their usual stop', feedback: 'The driver refuses to drop them at their usual stop!' },
      { id: 'd', label: 'They become the bus conductor', feedback: 'Wrong role!' },
    ],
  },
  {
    id: 'n16',
    group: 'bus',
    tag: 'Lunch Speedrun',
    prompt: 'What is a day scholar’s secret achievement during lunch break?',
    correctOptionId: 'a',
    options: [
      { id: 'a', label: 'Finishing lunch before the bell rings again', feedback: 'Finishing lunch before the bell rings again!' },
      { id: 'b', label: 'Sleeping in the classroom', feedback: 'Too short!' },
      { id: 'c', label: 'Completing the entire assignment', feedback: 'Not while eating!' },
      { id: 'd', label: 'Waiting until the next break to eat', feedback: 'Too hungry!' },
    ],
  },

  // --- Group: hostel (4 New PDF Hostel Questions) ---
  {
    id: 'n17',
    group: 'hostel',
    tag: 'Dress Code Police',
    prompt: 'What is the biggest struggle for girls staying in the hostel when they want to go outside?',
    correctOptionId: 'b',
    options: [
      { id: 'a', label: 'Finding their footwear', feedback: 'Easy compared to the rulebook!' },
      { id: 'b', label: 'Following the proper dress code before stepping out', feedback: 'Following the proper dress code before stepping out!' },
      { id: 'c', label: 'Finding their friends', feedback: 'Always together!' },
      { id: 'd', label: 'Getting permission from classmates', feedback: 'Wrong authority!' },
    ],
  },
  {
    id: 'n18',
    group: 'hostel',
    tag: 'Mess Expectations',
    prompt: 'What happens when the evening snack smell spreads throughout the hostel?',
    correctOptionId: 'b',
    options: [
      { id: 'a', label: 'Everyone runs happily to the mess', feedback: 'Before tasting, maybe!' },
      { id: 'b', label: 'The smell is amazing, but the taste is disappointing', feedback: 'Smells amazing, tastes disappointing!' },
      { id: 'c', label: 'Everyone orders food online', feedback: 'After tasting!' },
      { id: 'd', label: 'Nobody feels hungry', feedback: 'The smell tricks everyone!' },
    ],
  },
  {
    id: 'n19',
    group: 'hostel',
    tag: 'Going Home Fashion',
    prompt: 'What is the special tradition of hostel students when they travel home?',
    correctOptionId: 'c',
    options: [
      { id: 'a', label: 'Wear their regular college uniform', feedback: 'Never on home-trip day!' },
      { id: 'b', label: 'Wear their oldest clothes', feedback: 'Save those for room!' },
      { id: 'c', label: 'Wear a brand-new outfit for the journey', feedback: 'Wear a brand-new outfit for the journey!' },
      { id: 'd', label: 'Wear their roommate’s clothes', feedback: 'Sometimes, not the tradition!' },
    ],
  },
  {
    id: 'n20',
    group: 'hostel',
    tag: 'Hostel Lunch Hack',
    prompt: 'What do hostellers do when they get tired of eating hostel food?',
    correctOptionId: 'b',
    options: [
      { id: 'a', label: 'Skip lunch completely', feedback: 'No way!' },
      { id: 'b', label: 'Buy lunch from day scholars and enjoy it during the interval', feedback: 'Buy lunch from day scholars and enjoy it during the interval!' },
      { id: 'c', label: 'Cook their own food in the hostel', feedback: 'Not allowed!' },
      { id: 'd', label: 'Wait until dinner', feedback: 'Too long!' },
    ],
  },
];

export const QUESTION_MAP = new Map(QUESTION_BANK.map((q) => [q.id, q]));

export const QUIZ_PACKS = [
  {
    id: 'mepco-vibe-check',
    version: 6,
    title: 'Mepco Vibe Check',
    subtitle: 'Chill campus personality & daily vibes',
    mode: 'personality',
    scored: false,
    timed: false,
    durationSeconds: null,
    category: 'Vibe Check',
    vibeLabel: 'Unranked • Archetype',
    estimatedTime: '2 min',
    accent: '#8b5cf6',
    icon: '🎭',
    description: 'Chill campus questions with zero wrong answers — discover your campus archetype!',
    active: true,
    defaultQuestionIds: ['v1', 'v2', 'v3', 'v4', 'v5', 'v6', 'v7', 'v8', 'v9', 'v10'],
    questions: QUESTION_BANK.filter((q) => q.group === 'vibe'),
  },
  {
    id: 'mepco-lore',
    version: 6,
    title: 'Mepco Lore',
    subtitle: 'Canteen, buses, hostel & campus trivia!',
    mode: 'lore',
    scored: true,
    timed: false,
    durationSeconds: null,
    category: 'Trivia',
    vibeLabel: 'Scored • Speed Bonus',
    estimatedTime: '2–3 min',
    accent: '#14b8a6',
    icon: '🎓',
    description: 'Mepco trivia on canteen prices, fests, bus rush, hostel life & exams. Answer fast for bonus XP!',
    active: true,
    defaultQuestionIds: [
      'l1', 'l2', 'l3', 'l4', 'l5', 'l6', 'l7', 'l8', 'l9', 'l10', 'l11', 'l12',
      'n1', 'n2', 'n3', 'n4', 'n5', 'n6', 'n7', 'n8', 'n9', 'n10', 'n17', 'n18', 'n19', 'n20',
    ],
    questions: QUESTION_BANK.filter((q) =>
      ['l1', 'l2', 'l3', 'l4', 'l5', 'l6', 'l7', 'l8', 'l9', 'l10', 'l11', 'l12',
       'n1', 'n2', 'n3', 'n4', 'n5', 'n6', 'n7', 'n8', 'n9', 'n10', 'n17', 'n18', 'n19', 'n20'].includes(q.id)
    ),
  },
  {
    id: 'brainrot-60',
    version: 6,
    title: '60-Second Brainrot',
    subtitle: 'Rapid-fire prices, bus & exam sprint!',
    mode: 'brainrot60',
    scored: true,
    timed: true,
    durationSeconds: 60,
    category: 'Speed Sprint',
    vibeLabel: '60s Timer • Fast Bonus',
    estimatedTime: '60 sec',
    accent: '#f97316',
    icon: '⚡',
    description: 'Rapid-fire campus Qs! Tap fast in 60s to stack base points + per-answer speed bonuses.',
    active: true,
    defaultQuestionIds: [
      'b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'b7', 'b8', 'b9',
      'n11', 'n12', 'n13', 'n14', 'n15', 'n16',
    ],
    questions: QUESTION_BANK.filter((q) =>
      ['b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'b7', 'b8', 'b9',
       'n11', 'n12', 'n13', 'n14', 'n15', 'n16'].includes(q.id)
    ),
  },
];

export function resolvePack(packId, store = null) {
  const base = QUIZ_PACKS.find((p) => p.id === packId && p.active);
  if (!base) return null;

  const customIds = store?.getPackQuestionIds?.(packId);
  if (!Array.isArray(customIds) || customIds.length === 0) {
    return base;
  }

  const resolvedQuestions = customIds
    .map((id) => QUESTION_MAP.get(id))
    .filter((q) => Boolean(q) && (!base.scored || Boolean(q.correctOptionId)));

  if (resolvedQuestions.length === 0) {
    return base;
  }

  return {
    ...base,
    questions: resolvedQuestions,
  };
}

export function getResolvedPacks(store = null) {
  return QUIZ_PACKS.filter((p) => p.active).map((p) => resolvePack(p.id, store));
}

export function getPublicPackSummary(pack) {
  return {
    id: pack.id,
    version: pack.version,
    title: pack.title,
    subtitle: pack.subtitle,
    mode: pack.mode,
    scored: pack.scored,
    timed: pack.timed,
    durationSeconds: pack.durationSeconds,
    category: pack.category,
    vibeLabel: pack.vibeLabel,
    estimatedTime: pack.estimatedTime,
    accent: pack.accent,
    icon: pack.icon,
    description: pack.description,
    questionCount: pack.questions.length,
    maxScore: pack.scored
      ? pack.questions.length * 120 + 50
      : null,
  };
}

export const CAMPUS_BRANCHES = [
  { id: 'CSE', label: 'CSE', color: '#6366f1' },
  { id: 'IT', label: 'IT', color: '#0ea5e9' },
  { id: 'AIDS', label: 'AI&DS', color: '#8b5cf6' },
  { id: 'ECE', label: 'ECE', color: '#14b8a6' },
  { id: 'EEE', label: 'EEE', color: '#eab308' },
  { id: 'MECH', label: 'Mechanical', color: '#f97316' },
  { id: 'CIVIL', label: 'Civil', color: '#0284c7' },
  { id: 'BIOTECH', label: 'Biotech', color: '#10b981' },
  { id: 'MCA', label: 'MCA / Mgmt', color: '#ec4899' },
];

export function sanitizePackForClient(pack) {
  return {
    ...getPublicPackSummary(pack),
    questions: pack.questions.map((q) => ({
      id: q.id,
      tag: q.tag,
      prompt: q.prompt,
      options: q.options.map((opt) => ({
        id: opt.id,
        label: opt.label,
      })),
    })),
  };
}
