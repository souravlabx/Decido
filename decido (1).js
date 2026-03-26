/* ============================================================
   DECIDO — decido.js v2.0
   Smart context-aware decision helper
   ============================================================ */

/* ── CONTEXT MAP ──────────────────────────────────────────────
   Each context has: keywords to detect it, factors to suggest,
   and emoji-labelled factor suggestions shown as chips
────────────────────────────────────────────────────────────── */
const CONTEXT_MAP = [
  {
    id: 'clothing',
    label: '👕 Clothing & Fashion',
    keywords: /tshirt|t-shirt|shirt|dress|jeans|pants|jacket|hoodie|outfit|wear|clothes|clothing|fashion|kurta|saree|suit|top|skirt|shorts|shoes|sneakers|boots|sandals|cap|hat|watch|bag|purse/i,
    factors: [
      { name:'Style',        weight:9, emoji:'✨' },
      { name:'Comfort',      weight:8, emoji:'😌' },
      { name:'Price',        weight:7, emoji:'💰' },
      { name:'Occasion fit', weight:8, emoji:'🎯' },
    ],
    scores: {
      style:9, comfort:8, price:5, quality:7, brand:6
    }
  },
  {
    id: 'food',
    label: '🍕 Food & Eating',
    keywords: /pizza|burger|pasta|sushi|biryani|noodles|sandwich|salad|dessert|cake|icecream|ice cream|coffee|tea|juice|snack|breakfast|lunch|dinner|meal|food|eat|drink|chai|samosa|dosa|momos|rolls|fries/i,
    factors: [
      { name:'Taste',        weight:9, emoji:'😋' },
      { name:'Healthiness',  weight:7, emoji:'🥗' },
      { name:'Cost',         weight:7, emoji:'💸' },
      { name:'Convenience',  weight:8, emoji:'⚡' },
    ],
    scores: {
      taste:8, health:5, cost:5, convenience:7
    }
  },
  {
    id: 'restaurant',
    label: '🍽️ Restaurants & Delivery',
    keywords: /restaurant|cafe|diner|dhaba|takeaway|takeout|delivery|zomato|swiggy|dominos|mcdonalds|kfc|subway|pizza hut|barbeque|buffet|dine out|eat out/i,
    factors: [
      { name:'Food quality',  weight:9, emoji:'⭐' },
      { name:'Vibe',          weight:8, emoji:'✨' },
      { name:'Price',         weight:7, emoji:'💰' },
      { name:'Distance',      weight:6, emoji:'📍' },
    ],
    scores: {
      quality:8, vibe:7, price:5, convenience:6
    }
  },
  {
    id: 'sports',
    label: '⚽ Sports & Games',
    keywords: /cricket|football|soccer|basketball|tennis|badminton|volleyball|chess|kabaddi|hockey|swimming|running|cycling|gym|workout|sport|game|match|play|athlete|fitness/i,
    factors: [
      { name:'Fun factor',    weight:9, emoji:'🎉' },
      { name:'Fitness gain',  weight:8, emoji:'💪' },
      { name:'Skill needed',  weight:7, emoji:'🎯' },
      { name:'Cost',          weight:6, emoji:'💸' },
    ],
    scores: {
      fun:8, health:9, skill:7, cost:4, social:7
    }
  },
  {
    id: 'tech',
    label: '📱 Tech & Gadgets',
    keywords: /phone|laptop|iphone|android|samsung|mac|windows|tablet|ipad|headphones|earbuds|keyboard|monitor|camera|pc|computer|gadget|device|specs|airpods|smartwatch/i,
    factors: [
      { name:'Performance',   weight:9, emoji:'⚡' },
      { name:'Price',         weight:8, emoji:'💰' },
      { name:'Features',      weight:8, emoji:'🔧' },
      { name:'Build quality', weight:7, emoji:'💎' },
    ],
    scores: {
      performance:8, price:6, features:8, quality:7
    }
  },
  {
    id: 'entertainment',
    label: '🎬 Entertainment',
    keywords: /netflix|movie|film|series|show|anime|youtube|gaming|play|watch|stream|spotify|music|concert|book|read|podcast|web series|ott|prime|hotstar/i,
    factors: [
      { name:'Fun factor',    weight:9, emoji:'😄' },
      { name:'Time needed',   weight:6, emoji:'⏱️' },
      { name:'Mood match',    weight:8, emoji:'💫' },
      { name:'Social vibe',   weight:6, emoji:'🤝' },
    ],
    scores: {
      fun:8, time:5, social:5, mood:8
    }
  },
  {
    id: 'travel',
    label: '✈️ Travel & Trips',
    keywords: /trip|travel|vacation|holiday|goa|dubai|europe|manali|shimla|flight|hotel|hostel|airbnb|destination|tour|visit|abroad|tour|road trip|weekend/i,
    factors: [
      { name:'Experience',    weight:9, emoji:'🌟' },
      { name:'Cost',          weight:8, emoji:'💰' },
      { name:'Travel time',   weight:7, emoji:'⏰' },
      { name:'Vibe',          weight:8, emoji:'✨' },
    ],
    scores: {
      experience:8, cost:6, time:6, fun:9, social:7
    }
  },
  {
    id: 'career',
    label: '💼 Career & Job',
    keywords: /job|career|internship|offer|salary|company|startup|corporate|freelance|promotion|interview|resign|quit|switch|work from home|wfh|remote|role|position|package/i,
    factors: [
      { name:'Growth',              weight:9, emoji:'📈' },
      { name:'Salary',              weight:8, emoji:'💰' },
      { name:'Work-life balance',   weight:8, emoji:'⚖️' },
      { name:'Learning',            weight:7, emoji:'🧠' },
    ],
    scores: {
      growth:8, salary:7, learning:8, stress:5, social:6
    }
  },
  {
    id: 'education',
    label: '🎓 Education & Study',
    keywords: /college|university|course|degree|mba|btech|engineering|medical|law|masters|phd|admission|exam|study abroad|coaching|tuition|skill|certification/i,
    factors: [
      { name:'Career value',     weight:9, emoji:'🚀' },
      { name:'Interest level',   weight:8, emoji:'❤️' },
      { name:'Cost',             weight:7, emoji:'💰' },
      { name:'Time to complete', weight:6, emoji:'📅' },
    ],
    scores: {
      career:9, learning:9, cost:5, stress:6
    }
  },
  {
    id: 'living',
    label: '🏠 Living & Housing',
    keywords: /flat|apartment|house|rent|buy|pg|hostel|room|move|shift|city|location|neighbourhood|area|society|colony/i,
    factors: [
      { name:'Comfort',   weight:9, emoji:'🏠' },
      { name:'Cost',      weight:8, emoji:'💰' },
      { name:'Location',  weight:8, emoji:'📍' },
      { name:'Safety',    weight:7, emoji:'🔒' },
    ],
    scores: {
      comfort:8, cost:6, location:8, social:5
    }
  },
  {
    id: 'relationship',
    label: '💑 Relationships',
    keywords: /relationship|boyfriend|girlfriend|date|dating|propose|breakup|marriage|wedding|crush|love|partner|rishta|shaadi/i,
    factors: [
      { name:'Happiness',      weight:9, emoji:'😊' },
      { name:'Compatibility',  weight:9, emoji:'💞' },
      { name:'Long-term fit',  weight:8, emoji:'🔮' },
      { name:'Effort needed',  weight:7, emoji:'⚡' },
    ],
    scores: {
      happiness:8, social:9, stress:5, fun:7
    }
  },
  {
    id: 'shopping',
    label: '🛍️ Shopping',
    keywords: /buy|purchase|order|amazon|flipkart|meesho|myntra|shop|shopping|spend|affordable|expensive|cheap|brand|deal|sale|discount/i,
    factors: [
      { name:'Value for money', weight:9, emoji:'💎' },
      { name:'Quality',         weight:8, emoji:'⭐' },
      { name:'Need vs want',    weight:7, emoji:'🤔' },
      { name:'Looks',           weight:6, emoji:'✨' },
    ],
    scores: {
      quality:8, cost:7, fun:5
    }
  },
  {
    id: 'social',
    label: '🎉 Social & Outings',
    keywords: /party|bar|club|friends|hang|go out|night out|event|meet|outing|trip with friends|hang out|gathering|function|picnic/i,
    factors: [
      { name:'Fun',            weight:9, emoji:'🎉' },
      { name:'Social energy',  weight:8, emoji:'🤝' },
      { name:'Cost',           weight:7, emoji:'💸' },
      { name:'FOMO',           weight:7, emoji:'😅' },
    ],
    scores: {
      fun:9, social:9, cost:5, stress:4
    }
  },
  {
    id: 'work_rest',
    label: '📚 Study vs Chill',
    keywords: /study|work|homework|revise|chill|relax|rest|sleep|nap|netflix|procrastinat/i,
    factors: [
      { name:'Productivity',  weight:9, emoji:'⚡' },
      { name:'Relaxation',    weight:8, emoji:'😌' },
      { name:'Stress level',  weight:8, emoji:'🌡️' },
      { name:'Energy after',  weight:7, emoji:'🔋' },
    ],
    scores: {
      productivity:8, fun:4, stress:6, learning:7
    }
  },
  {
    id: 'hobby',
    label: '🎮 Hobbies',
    keywords: /hobby|drawing|painting|photography|guitar|coding project|side project|blog|youtube channel|craft|art|music|dance/i,
    factors: [
      { name:'Enjoyment',    weight:9, emoji:'😍' },
      { name:'Skill growth', weight:7, emoji:'📈' },
      { name:'Cost',         weight:6, emoji:'💰' },
      { name:'Time needed',  weight:6, emoji:'⏱️' },
    ],
    scores: {
      fun:9, learning:8, cost:4, time:5
    }
  },
];

const DEFAULT_CONTEXT = {
  id: 'default', label: '🤔 General',
  factors: [
    { name:'Happiness',       weight:9, emoji:'😊' },
    { name:'Effort',          weight:7, emoji:'⚡' },
    { name:'Cost',            weight:7, emoji:'💰' },
    { name:'Long-term value', weight:8, emoji:'🔮' },
  ],
  scores: { fun:7, cost:5, stress:5, productivity:6 }
};

/* ── FACTOR → DIMENSION BRIDGE ────────────────────────────────
   Maps every factor name (from any context) → a generic
   dimension key used inside CHOICE_PROFILES below.
─────────────────────────────────────────────────────────────── */
const FACTOR_TO_DIM = {
  // food
  'taste':'taste','healthiness':'health','health':'health',
  'food quality':'taste','convenience':'convenience',
  // clothing
  'style':'style','comfort':'comfort','occasion fit':'occasion',
  'looks':'style','fit':'occasion',
  // sports
  'fun factor':'fun','fitness gain':'fitness','skill needed':'skill',
  'enjoyment':'fun','skill growth':'skill',
  // tech
  'performance':'performance','features':'features',
  'build quality':'quality','quality':'quality',
  // travel
  'experience':'experience','travel time':'time','vibe':'vibe',
  'distance':'distance',
  // career
  'growth':'growth','salary':'salary','work-life balance':'balance',
  'learning':'learning','career value':'growth',
  'interest level':'interest','time to complete':'time',
  // shopping
  'value for money':'cost','need vs want':'need','price':'cost',
  // social
  'social energy':'social','fomo':'fomo',
  'social vibe':'social','mood match':'mood',
  // living
  'location':'location','safety':'safety',
  // relationship
  'happiness':'happiness','compatibility':'compat',
  'long-term fit':'longterm','effort needed':'effort',
  // study
  'productivity':'productivity','relaxation':'relax',
  'stress level':'stress','energy after':'energy',
  // general
  'cost':'cost','time needed':'time','fun':'fun',
  'effort':'effort','long-term value':'longterm',
};

/* ── CHOICE PROFILES ──────────────────────────────────────────
   Each entry maps a choice keyword (lowercase) → its honest
   scores across all dimension keys.
   
   Scoring philosophy:
   • Scores reflect real-world trade-offs, NOT balanced defaults
   • Every choice in a comparison should have meaningfully
     different scores so comparisons are actually useful
   • Scale: 1 = very low/poor, 10 = excellent/high
   
   Dimensions: taste,health,cost,convenience,style,comfort,
   occasion,fun,fitness,skill,performance,features,quality,
   experience,time,vibe,distance,growth,salary,balance,
   learning,interest,need,social,fomo,mood,location,safety,
   happiness,compat,longterm,effort,productivity,relax,stress,
   energy,reach,popularity,risk
─────────────────────────────────────────────────────────────── */
const CHOICE_PROFILES = {

  /* ── FOOD ─────────────────────────────────────────────────── */
  'fish':         { taste:7, health:9, cost:7, convenience:4, fun:6, comfort:6 },
  'meat':         { taste:9, health:4, cost:6, convenience:7, fun:7, comfort:9 },
  'chicken':      { taste:8, health:7, cost:6, convenience:8, fun:7, comfort:8 },
  'mutton':       { taste:9, health:4, cost:4, convenience:5, fun:7, comfort:9 },
  'paneer':       { taste:8, health:6, cost:5, convenience:7, fun:6, comfort:8 },
  'vegetables':   { taste:5, health:10,cost:8, convenience:6, fun:3, comfort:5 },
  'veg':          { taste:5, health:10,cost:8, convenience:6, fun:4, comfort:5 },
  'non-veg':      { taste:9, health:4, cost:5, convenience:6, fun:8, comfort:9 },
  'nonveg':       { taste:9, health:4, cost:5, convenience:6, fun:8, comfort:9 },
  'egg':          { taste:7, health:8, cost:9, convenience:9, fun:5, comfort:7 },
  'pizza':        { taste:9, health:2, cost:5, convenience:9, fun:9, comfort:9, vibe:8 },
  'burger':       { taste:8, health:2, cost:5, convenience:9, fun:8, comfort:8, vibe:7 },
  'pasta':        { taste:8, health:5, cost:6, convenience:6, fun:7, comfort:8 },
  'biryani':      { taste:10,health:4, cost:5, convenience:5, fun:9, comfort:10,vibe:8 },
  'rice':         { taste:6, health:6, cost:9, convenience:8, fun:4, comfort:7 },
  'roti':         { taste:6, health:7, cost:9, convenience:6, fun:3, comfort:7 },
  'dal':          { taste:7, health:9, cost:9, convenience:7, fun:4, comfort:8 },
  'salad':        { taste:4, health:10,cost:7, convenience:7, fun:2, comfort:3 },
  'sushi':        { taste:8, health:8, cost:2, convenience:3, fun:8, comfort:6, vibe:9 },
  'noodles':      { taste:8, health:4, cost:6, convenience:9, fun:8, comfort:8 },
  'sandwich':     { taste:7, health:5, cost:7, convenience:10,fun:6, comfort:6 },
  'momos':        { taste:9, health:4, cost:7, convenience:8, fun:9, comfort:8, vibe:7 },
  'dosa':         { taste:8, health:7, cost:7, convenience:6, fun:7, comfort:8 },
  'samosa':       { taste:8, health:3, cost:9, convenience:9, fun:8, comfort:7 },
  'icecream':     { taste:9, health:2, cost:6, convenience:8, fun:9, comfort:9 },
  'ice cream':    { taste:9, health:2, cost:6, convenience:8, fun:9, comfort:9 },
  'coffee':       { taste:7, health:5, cost:5, convenience:8, fun:7, comfort:8, energy:9 },
  'chai':         { taste:8, health:5, cost:9, convenience:9, fun:8, comfort:10,energy:8 },
  'tea':          { taste:7, health:6, cost:9, convenience:9, fun:6, comfort:9, energy:7 },
  'juice':        { taste:7, health:8, cost:6, convenience:7, fun:6, comfort:6 },
  'water':        { taste:1, health:10,cost:10,convenience:10,fun:1, comfort:4 },
  'cola':         { taste:7, health:1, cost:7, convenience:9, fun:8, comfort:6 },
  'chocolate':    { taste:10,health:2, cost:6, convenience:9, fun:9, comfort:10},
  'cake':         { taste:9, health:2, cost:4, convenience:7, fun:9, comfort:9 },
  'fruit':        { taste:6, health:10,cost:7, convenience:8, fun:5, comfort:5 },
  'mcdonalds':    { taste:7, health:2, cost:6, convenience:10,fun:8, comfort:7, vibe:6 },
  'kfc':          { taste:8, health:2, cost:5, convenience:9, fun:8, comfort:8, vibe:7 },
  'dominos':      { taste:8, health:2, cost:5, convenience:9, fun:9, comfort:8, vibe:7 },
  'subway':       { taste:7, health:6, cost:5, convenience:8, fun:6, comfort:7, vibe:6 },
  'homemade':     { taste:7, health:8, cost:9, convenience:3, fun:6, comfort:9 },
  'delivery':     { taste:7, health:4, cost:4, convenience:10,fun:7, comfort:8, vibe:5 },
  'dine out':     { taste:8, health:5, cost:3, convenience:5, fun:9, comfort:7, vibe:9, social:9 },

  /* ── SPORTS & GAMES ───────────────────────────────────────── */
  'cricket':      { fun:9, fitness:6, skill:8, cost:5, social:9, time:6, stress:5, experience:8 },
  'football':     { fun:9, fitness:9, skill:7, cost:7, social:10,time:7, stress:5, experience:8 },
  'soccer':       { fun:9, fitness:9, skill:7, cost:7, social:10,time:7, stress:5, experience:8 },
  'basketball':   { fun:8, fitness:9, skill:7, cost:6, social:8, time:6, stress:5, experience:7 },
  'tennis':       { fun:7, fitness:8, skill:9, cost:4, social:5, time:7, stress:6, experience:7 },
  'badminton':    { fun:8, fitness:7, skill:7, cost:7, social:7, time:5, stress:4, experience:7 },
  'volleyball':   { fun:8, fitness:8, skill:6, cost:8, social:9, time:5, stress:3, experience:7 },
  'chess':        { fun:7, fitness:1, skill:10,cost:9, social:5, time:6, stress:6, experience:8 },
  'kabaddi':      { fun:8, fitness:9, skill:7, cost:9, social:9, time:5, stress:5, experience:7 },
  'hockey':       { fun:7, fitness:9, skill:8, cost:5, social:8, time:6, stress:6, experience:7 },
  'swimming':     { fun:7, fitness:10,skill:7, cost:5, social:4, time:5, stress:2, experience:7 },
  'running':      { fun:5, fitness:10,skill:4, cost:9, social:3, time:4, stress:3, experience:6 },
  'cycling':      { fun:7, fitness:9, skill:5, cost:6, social:4, time:5, stress:2, experience:7 },
  'gym':          { fun:5, fitness:10,skill:5, cost:4, social:4, time:5, stress:4, experience:6 },
  'yoga':         { fun:5, fitness:7, skill:6, cost:6, social:3, time:4, stress:1, experience:6 },
  'gaming':       { fun:10,fitness:1, skill:7, cost:5, social:6, time:7, stress:4, experience:7 },
  'golf':         { fun:6, fitness:5, skill:8, cost:2, social:5, time:7, stress:2, experience:7 },
  'boxing':       { fun:7, fitness:10,skill:8, cost:4, social:4, time:5, stress:5, experience:7 },

  /* ── CLOTHING ─────────────────────────────────────────────── */
  'tshirt':       { style:6, comfort:9, cost:9, occasion:5, quality:7, longterm:6 },
  't-shirt':      { style:6, comfort:9, cost:9, occasion:5, quality:7, longterm:6 },
  'shirt':        { style:8, comfort:6, cost:6, occasion:9, quality:8, longterm:8 },
  'formal shirt': { style:9, comfort:5, cost:4, occasion:10,quality:8, longterm:8 },
  'dress':        { style:9, comfort:6, cost:5, occasion:9, quality:8, longterm:7 },
  'jeans':        { style:7, comfort:7, cost:6, occasion:7, quality:8, longterm:8 },
  'pants':        { style:8, comfort:7, cost:6, occasion:8, quality:8, longterm:8 },
  'shorts':       { style:5, comfort:10,cost:8, occasion:3, quality:6, longterm:5 },
  'kurta':        { style:8, comfort:8, cost:6, occasion:8, quality:7, longterm:7 },
  'hoodie':       { style:7, comfort:10,cost:6, occasion:4, quality:7, longterm:7 },
  'jacket':       { style:8, comfort:7, cost:4, occasion:7, quality:8, longterm:8 },
  'suit':         { style:10,comfort:4, cost:2, occasion:10,quality:9, longterm:9 },
  'saree':        { style:10,comfort:5, cost:3, occasion:10,quality:9, longterm:8 },
  'sneakers':     { style:8, comfort:9, cost:5, occasion:5, quality:7, longterm:7 },
  'shoes':        { style:8, comfort:7, cost:5, occasion:8, quality:7, longterm:7 },
  'boots':        { style:8, comfort:6, cost:4, occasion:7, quality:8, longterm:9 },
  'sandals':      { style:5, comfort:9, cost:7, occasion:3, quality:6, longterm:5 },
  'cap':          { style:6, comfort:8, cost:8, occasion:3, quality:6, longterm:5 },
  'watch':        { style:9, comfort:7, cost:3, occasion:9, quality:8, longterm:9 },

  /* ── TECH ─────────────────────────────────────────────────── */
  'iphone':       { performance:9, features:8, quality:10,cost:2, longterm:9, style:10,comfort:8 },
  'android':      { performance:8, features:10,quality:7, cost:7, longterm:7, style:7, comfort:8 },
  'samsung':      { performance:8, features:9, quality:8, cost:5, longterm:7, style:8, comfort:8 },
  'oneplus':      { performance:9, features:8, quality:8, cost:6, longterm:7, style:7, comfort:8 },
  'mac':          { performance:9, features:8, quality:10,cost:2, longterm:9, style:10,comfort:9 },
  'windows':      { performance:7, features:10,quality:7, cost:7, longterm:7, style:6, comfort:7 },
  'macbook':      { performance:9, features:8, quality:10,cost:2, longterm:9, style:10,comfort:9 },
  'laptop':       { performance:7, features:8, quality:7, cost:6, longterm:7, style:7, comfort:7 },
  'ipad':         { performance:8, features:7, quality:9, cost:4, longterm:8, style:9, comfort:8 },
  'tablet':       { performance:7, features:7, quality:7, cost:5, longterm:7, style:7, comfort:8 },
  'airpods':      { performance:8, features:7, quality:8, cost:3, longterm:7, style:9, comfort:7 },
  'headphones':   { performance:8, features:8, quality:7, cost:5, longterm:7, style:7, comfort:8 },
  'earbuds':      { performance:7, features:7, quality:7, cost:6, longterm:6, style:7, comfort:7 },

  /* ── TRAVEL ───────────────────────────────────────────────── */
  'goa':          { experience:9, cost:5, time:7, vibe:10,social:9, fun:10,stress:3, health:7 },
  'manali':       { experience:9, cost:6, time:6, vibe:9, social:7, fun:9, stress:3, health:8 },
  'shimla':       { experience:8, cost:6, time:6, vibe:8, social:6, fun:8, stress:3, health:8 },
  'dubai':        { experience:9, cost:2, time:5, vibe:9, social:7, fun:9, stress:4, health:7 },
  'europe':       { experience:10,cost:1, time:3, vibe:10,social:7, fun:10,stress:5, health:7 },
  'bali':         { experience:10,cost:4, time:4, vibe:10,social:7, fun:10,stress:2, health:8 },
  'kerala':       { experience:8, cost:6, time:7, vibe:9, social:6, fun:8, stress:2, health:9 },
  'rajasthan':    { experience:9, cost:6, time:5, vibe:9, social:7, fun:8, stress:4, health:7 },
  'train':        { experience:6, cost:8, time:4, vibe:6, social:7, fun:5, stress:4, comfort:6 },
  'flight':       { experience:7, cost:4, time:9, vibe:7, social:4, fun:6, stress:5, comfort:7 },
  'bus':          { experience:4, cost:9, time:2, vibe:3, social:5, fun:3, stress:6, comfort:3 },
  'car':          { experience:7, cost:6, time:7, vibe:7, social:8, fun:7, stress:5, comfort:8 },
  'bike':         { experience:8, cost:8, time:5, vibe:8, social:4, fun:8, stress:5, comfort:5 },

  /* ── ENTERTAINMENT ────────────────────────────────────────── */
  'netflix':      { fun:8, time:7, social:3, mood:8, stress:1, cost:6, productivity:1, fitness:1 },
  'youtube':      { fun:7, time:6, social:4, mood:7, stress:2, cost:9, productivity:3, fitness:1 },
  'movie':        { fun:8, time:5, social:7, mood:9, stress:1, cost:5, productivity:1, fitness:1 },
  'anime':        { fun:9, time:7, social:4, mood:9, stress:2, cost:8, productivity:1, fitness:1 },
  'gaming':       { fun:10,time:7, social:6, mood:9, stress:3, cost:5, productivity:2, fitness:1 },
  'reading':      { fun:6, time:5, social:1, mood:7, stress:1, cost:8, productivity:7, fitness:1 },
  'music':        { fun:8, time:4, social:5, mood:10,stress:1, cost:8, productivity:4, fitness:1 },
  'tiktok':       { fun:7, time:6, social:8, mood:7, stress:3, cost:9, productivity:1, fitness:1 },
  'instagram':    { fun:6, time:5, social:9, mood:6, stress:4, cost:9, productivity:1, fitness:1 },
  'podcast':      { fun:6, time:5, social:2, mood:7, stress:1, cost:9, productivity:6, fitness:1 },
  'concert':      { fun:10,time:4, social:9, mood:10,stress:3, cost:3, productivity:1, fitness:4 },

  /* ── CAREER ───────────────────────────────────────────────── */
  'startup':      { growth:10,salary:5, balance:3, learning:9, stress:8, social:6, risk:3 },
  'corporate':    { growth:6, salary:8, balance:6, learning:5, stress:6, social:7, risk:8 },
  'mnc':          { growth:6, salary:8, balance:6, learning:5, stress:6, social:7, risk:8 },
  'government':   { growth:4, salary:7, balance:9, learning:4, stress:3, social:6, risk:9 },
  'freelance':    { growth:7, salary:6, balance:9, learning:7, stress:6, social:3, risk:5 },
  'remote':       { growth:6, salary:7, balance:9, learning:6, stress:3, social:3, risk:7 },
  'office':       { growth:7, salary:7, balance:5, learning:7, stress:5, social:9, risk:7 },

  /* ── LIFESTYLE / STUDY ────────────────────────────────────── */
  'study':        { productivity:10,relax:1, stress:8, energy:3, fun:2, learning:10,fitness:2 },
  'work':         { productivity:9, relax:1, stress:8, energy:4, fun:3, learning:7, fitness:2 },
  'chill':        { productivity:1, relax:10,stress:1, energy:8, fun:9, learning:1, fitness:1 },
  'sleep':        { productivity:1, relax:10,stress:1, energy:10,fun:4, learning:1, fitness:3, health:10},
  'nap':          { productivity:1, relax:9, stress:1, energy:9, fun:4, learning:1, fitness:2, health:8 },
  'gym':          { productivity:5, relax:2, stress:4, energy:7, fun:5, learning:3, fitness:10,health:10},
  'yoga':         { productivity:4, relax:8, stress:1, energy:7, fun:5, learning:4, fitness:7, health:9 },
  'meditation':   { productivity:5, relax:10,stress:1, energy:8, fun:3, learning:5, fitness:2, health:9 },
  'walk':         { productivity:3, relax:7, stress:2, energy:7, fun:6, learning:3, fitness:7, health:8 },
  'party':        { productivity:1, relax:5, stress:3, energy:4, fun:10,learning:2, fitness:2, social:10},
  'coding':       { productivity:9, relax:2, stress:7, energy:3, fun:6, learning:10,fitness:1 },
  'reading book': { productivity:7, relax:6, stress:2, energy:5, fun:5, learning:9, fitness:1 },

  /* ── TOP TECH / COMPANIES (for job comparisons) ──────────── */
  'amazon':     { growth:8, salary:9, balance:3, learning:8, stress:9, social:7, risk:7 },
  'google':     { growth:9, salary:10,balance:7, learning:10,stress:6, social:8, risk:8 },
  'microsoft':  { growth:8, salary:9, balance:7, learning:9, stress:5, social:8, risk:8 },
  'apple':      { growth:8, salary:10,balance:5, learning:9, stress:7, social:7, risk:8 },
  'meta':       { growth:7, salary:10,balance:5, learning:8, stress:7, social:7, risk:6 },
  'facebook':   { growth:7, salary:10,balance:5, learning:8, stress:7, social:7, risk:6 },
  'ibm':        { growth:6, salary:8, balance:7, learning:7, stress:4, social:7, risk:8 },
  'tcs':        { growth:5, salary:6, balance:7, learning:6, stress:4, social:7, risk:9 },
  'infosys':    { growth:5, salary:6, balance:7, learning:6, stress:4, social:7, risk:9 },
  'wipro':      { growth:5, salary:6, balance:7, learning:6, stress:4, social:7, risk:9 },
  'accenture':  { growth:6, salary:7, balance:6, learning:7, stress:5, social:8, risk:8 },
  'deloitte':   { growth:7, salary:8, balance:5, learning:8, stress:6, social:7, risk:8 },
  'flipkart':   { growth:8, salary:8, balance:5, learning:8, stress:7, social:7, risk:7 },
  'netflix':    { growth:7, salary:10,balance:8, learning:8, stress:6, social:6, risk:6 },
  'uber':       { growth:7, salary:8, balance:5, learning:7, stress:7, social:6, risk:6 },
  'swiggy':     { growth:8, salary:7, balance:4, learning:8, stress:7, social:6, risk:6 },
  'zomato':     { growth:8, salary:7, balance:4, learning:8, stress:7, social:6, risk:6 },
  'byju':       { growth:5, salary:6, balance:4, learning:7, stress:8, social:6, risk:5 },
  'razorpay':   { growth:9, salary:9, balance:6, learning:9, stress:6, social:7, risk:6 },
  'zepto':      { growth:9, salary:8, balance:3, learning:8, stress:8, social:6, risk:5 },
  'paytm':      { growth:6, salary:7, balance:5, learning:7, stress:6, social:6, risk:6 },
  'ola':        { growth:6, salary:7, balance:5, learning:7, stress:7, social:6, risk:5 },
  'airbnb':     { growth:8, salary:9, balance:8, learning:8, stress:5, social:7, risk:7 },
  'twitter':    { growth:5, salary:9, balance:5, learning:7, stress:7, social:7, risk:5 },
  'linkedin':   { growth:7, salary:9, balance:7, learning:8, stress:5, social:9, risk:7 },
  'salesforce': { growth:7, salary:9, balance:7, learning:8, stress:5, social:7, risk:7 },
  'adobe':      { growth:7, salary:9, balance:7, learning:8, stress:5, social:7, risk:8 },
  'oracle':     { growth:5, salary:8, balance:7, learning:6, stress:5, social:6, risk:8 },
  'capgemini':  { growth:5, salary:6, balance:7, learning:6, stress:4, social:7, risk:8 },
  'cognizant':  { growth:5, salary:6, balance:7, learning:6, stress:5, social:7, risk:8 },
  'hcl':        { growth:5, salary:6, balance:7, learning:6, stress:4, social:7, risk:8 },

  /* ── TOP COLLEGES / UNIVERSITIES ─────────────────────────── */
  'iit':        { growth:10,cost:3, stress:9, interest:8, learning:10,balance:4, longterm:10 },
  'iim':        { growth:10,cost:2, stress:9, interest:7, learning:10,balance:4, longterm:10 },
  'nit':        { growth:8, cost:5, stress:7, interest:7, learning:8, balance:5, longterm:8  },
  'bits':       { growth:8, cost:4, stress:7, interest:8, learning:9, balance:5, longterm:8  },
  'du':         { growth:6, cost:7, stress:5, interest:6, learning:7, balance:7, longterm:7  },
  'bhu':        { growth:6, cost:7, stress:5, interest:6, learning:7, balance:7, longterm:7  },
  'vit':        { growth:7, cost:5, stress:6, interest:7, learning:7, balance:6, longterm:7  },
  'srm':        { growth:6, cost:5, stress:5, interest:6, learning:6, balance:7, longterm:6  },
  'mit':        { growth:10,cost:1, stress:9, interest:9, learning:10,balance:4, longterm:10 },
  'harvard':    { growth:10,cost:1, stress:9, interest:9, learning:10,balance:4, longterm:10 },
  'stanford':   { growth:10,cost:1, stress:9, interest:9, learning:10,balance:4, longterm:10 },
  _default:       { taste:5,health:5,cost:5,convenience:5,style:5,comfort:5,fun:5,fitness:5,
                    skill:5,performance:5,features:5,quality:5,experience:5,time:5,vibe:5,
                    growth:5,salary:5,balance:5,learning:5,social:5,happiness:5,
                    productivity:5,relax:5,stress:5,energy:5 },
};

/* ── SCORE LOOKUP (per-choice, per-factor) ────────────────────
   1. Find the choice's profile (exact or partial keyword match)
   2. Find the dimension for this factor name
   3. Return the score, applying inversion for "lower=better" factors
   4. If nothing matches, randomise slightly around 5 so choices
      look different even for unknown items
─────────────────────────────────────────────────────────────── */
const INVERT_FACTORS = new Set([
  'stress level','time needed','cost','price','travel time',
  'time to complete','effort','effort needed','stress','distance',
]);

function getChoiceProfile(choiceName) {
  const lower = choiceName.toLowerCase().trim();
  // 1. Exact match
  if (CHOICE_PROFILES[lower]) return CHOICE_PROFILES[lower];
  // 2. Longest substring match
  let best = null, bestLen = 0;
  for (const key of Object.keys(CHOICE_PROFILES)) {
    if (key === '_default') continue;
    if ((lower.includes(key) || key.includes(lower)) && key.length > bestLen) {
      best = CHOICE_PROFILES[key]; bestLen = key.length;
    }
  }
  return best || null;
}

function getScoreForFactor(factorName, choiceName) {
  const fKey  = factorName.toLowerCase().trim();
  const dim   = FACTOR_TO_DIM[fKey] || fKey;
  const profile = getChoiceProfile(choiceName) || CHOICE_PROFILES._default;

  let score;
  if (profile[dim] !== undefined) {
    score = profile[dim];
  } else if (profile[fKey] !== undefined) {
    score = profile[fKey];
  } else {
    // Stable but unique fallback — hash the full choice+factor string
    // so "Amazon" and "IBM" always get different scores even when unknown
    const str = (choiceName + '::' + factorName).toLowerCase();
    let h1 = 2166136261, h2 = 0;
    for (let i = 0; i < str.length; i++) {
      const c = str.charCodeAt(i);
      h1 ^= c; h1 = Math.imul(h1, 16777619) >>> 0;
      h2 = (h2 + c * (i + 1)) >>> 0;
    }
    score = 1 + ((h1 ^ h2) % 10); // 1–10, very stable & unique per combo
  }

  if (INVERT_FACTORS.has(fKey)) score = 11 - score;
  return Math.max(1, Math.min(10, Math.round(score)));
}

function detectContext(text) {
  const t = (text || '').toLowerCase();
  for (const ctx of CONTEXT_MAP) {
    if (ctx.keywords.test(t)) return ctx;
  }
  return DEFAULT_CONTEXT;
}

/* ── MOODS ────────────────────────────────────────────────── */
const MOODS = [
  { id:'practical',   label:'Practical',   emoji:'⚙️',  boosts:['cost','price','efficiency','productivity','time','budget'] },
  { id:'creative',    label:'Creative',    emoji:'🎨',  boosts:['fun','creativity','novelty','excitement','unique','art','style'] },
  { id:'social',      label:'Social',      emoji:'🤝',  boosts:['social','friends','connection','people','community','fomo'] },
  { id:'relaxed',     label:'Relaxed',     emoji:'😌',  boosts:['comfort','ease','rest','peace','stress','relax','calm'] },
  { id:'ambitious',   label:'Ambitious',   emoji:'🚀',  boosts:['growth','career','impact','success','learning','skill'] },
  { id:'adventurous', label:'Adventurous', emoji:'🌍',  boosts:['adventure','travel','experience','risk','new','explore'] },
];
const MOOD_DESCS = {
  practical:   m => `Practical mode ${m.emoji} — cost, time &amp; efficiency carry extra weight.`,
  creative:    m => `Creative mode ${m.emoji} — style, novelty &amp; fun get a boost.`,
  social:      m => `Social vibes ${m.emoji} — anything involving people matters more.`,
  relaxed:     m => `Chill mode ${m.emoji} — comfort &amp; low-stress options rank higher.`,
  ambitious:   m => `Ambitious ${m.emoji} — growth, career &amp; learning are nudged up.`,
  adventurous: m => `Adventurous ${m.emoji} — bold &amp; new experiences get extra credit.`,
};

const PERSONALITY = {
  addFactor:    ["What matters most? 🎯","That's a solid one 👌","Ooh, good thinking 👀","Noted ✍️"],
  addOption:    ["Interesting choice 👀","Let's size this up 🔍","Hmm… 😏","Got it ✦"],
  setMood:      ["Mood detected 🧠","Vibes captured ✨","Feeling it 🎯","Your mood shifts the numbers 🔢"],
  viewResults:  ["Let's break this down 🧩","Crunching… done! ✦","You already know the answer 😏","Don't overthink 😄"],
  randomPick:   ["Leaving it to fate 🎲","Consulting the universe… ✨","Rolling the dice 🎰","I got you 😌"],
  saveDecision: ["Saved for future you 💾","Locked in 🔒","Decision diary grows 📖","Filed ✦"],
  smartInput:   ["Ooh, a real dilemma 👀","Classic one 😄","Let me think… 🤔","I see what you're dealing with 😅"],
  clearAll:     ["Fresh start 🌱","Clean slate 🧹","New chapter ✦","Let it go… 🍃"],
};
const OPT_COLORS = ['#3D6E55','#BC8A48','#4A7BAB','#AB4A4A','#7250B2','#2E8B8B','#AB4A7B','#7BAB4A'];

/* ── STATE ────────────────────────────────────────────────── */
let state = {
  dec: { id:null, title:'', factors:[], options:[], mood:null },
  history: [], undoStack: [], redoStack: [], dark: false,
};
let nFId = 1, nOId = 1;

/* ── STORAGE ──────────────────────────────────────────────── */
function save() {
  try { localStorage.setItem('decido-v2', JSON.stringify({ dec:state.dec, history:state.history, dark:state.dark, nFId, nOId })); } catch(e){}
}
function load() {
  try {
    const raw = localStorage.getItem('decido-v2') || localStorage.getItem('decido-v1') || localStorage.getItem('dh-v3');
    const d = raw ? JSON.parse(raw) : null;
    if (d) {
      state.dec = d.dec || state.dec; state.history = d.history || [];
      state.dark = d.dark || false; nFId = d.nFId||1; nOId = d.nOId||1;
    }
  } catch(e){}
}

/* ── UNDO/REDO ────────────────────────────────────────────── */
function pushUndo() {
  state.undoStack.push(JSON.stringify(state.dec));
  if (state.undoStack.length > 60) state.undoStack.shift();
  state.redoStack = []; syncUndoUI(); save();
}
function undo() {
  if (!state.undoStack.length) return;
  state.redoStack.push(JSON.stringify(state.dec));
  state.dec = JSON.parse(state.undoStack.pop());
  syncUndoUI(); rerender(); toast('↩ Undone','🔄');
}
function redo() {
  if (!state.redoStack.length) return;
  state.undoStack.push(JSON.stringify(state.dec));
  state.dec = JSON.parse(state.redoStack.pop());
  syncUndoUI(); rerender(); toast('↪ Redone','🔄');
}
function syncUndoUI() {
  document.getElementById('btn-undo').disabled = !state.undoStack.length;
  document.getElementById('btn-redo').disabled = !state.redoStack.length;
}
function rerender() {
  document.getElementById('dec-title').value = state.dec.title||'';
  renderMoods(); renderFactors(); renderOpts();
}

/* ── PERSONALITY ──────────────────────────────────────────── */
function getMsg(key) { const a=PERSONALITY[key]||['On it ✦']; return a[Math.floor(Math.random()*a.length)]; }
function showPersonality(key) {
  const b = document.getElementById('personality-box'); if(!b) return;
  b.innerHTML = `<span class="pb-avatar">🤖</span><span class="pb-text">${getMsg(key)}</span>`;
  b.style.display='flex'; clearTimeout(b._t);
  b._t = setTimeout(()=>{ b.style.display='none'; }, 3200);
}

/* ── FACTOR SUGGESTIONS ───────────────────────────────────── */
function renderSuggestions(ctx) {
  const box = document.getElementById('factor-suggestions-box');
  if (!box) return;
  if (!ctx || ctx.id === 'default') { box.innerHTML = ''; return; }
  const existing = state.dec.factors.map(f => f.name.toLowerCase());
  const available = ctx.factors.filter(f => !existing.includes(f.name.toLowerCase()));
  if (!available.length) { box.innerHTML = ''; return; }
  box.innerHTML = `
    <div class="factor-suggestions">
      <div class="factor-suggestions-label">✦ Suggested for ${ctx.label}</div>
      ${available.map(f => `
        <button class="suggest-chip" onclick="addSuggestedFactor('${esc(f.name)}', ${f.weight})">
          <span class="suggest-chip-emoji">${f.emoji}</span>${esc(f.name)}
        </button>
      `).join('')}
      <button class="suggest-chip" onclick="addAllSuggested()" style="border-color:var(--accent);color:var(--accent);background:var(--accent-l);font-weight:700">
        ✦ Add all
      </button>
    </div>`;
}
window._currentCtx = DEFAULT_CONTEXT;

function addSuggestedFactor(name, weight) {
  if (state.dec.factors.some(f => f.name.toLowerCase() === name.toLowerCase())) return;
  addFactor(name, weight, false);
  renderSuggestions(window._currentCtx);
}
function addAllSuggested() {
  const ctx = window._currentCtx;
  if (!ctx) return;
  ctx.factors.forEach(f => {
    if (!state.dec.factors.some(x => x.name.toLowerCase()===f.name.toLowerCase()))
      addFactor(f.name, f.weight, true);
  });
  save(); renderFactors(); renderOpts(); renderSuggestions(ctx);
  toast('All factors added!','✦');
}

/* ── FACTORS ──────────────────────────────────────────────── */
function addFactor(name='', weight=5, silent=false) {
  if (!silent) { pushUndo(); showPersonality('addFactor'); }
  const f = { id:nFId++, name, weight };
  state.dec.factors.push(f);
  state.dec.options.forEach(o=>{ if(o.scores[f.id]===undefined) o.scores[f.id]=5; });
  renderFactors(); renderOpts(); save();
  if (!silent) setTimeout(()=>{ const inp=document.querySelectorAll('.factor-name-inp'); if(inp.length) inp[inp.length-1].focus(); },50);
}
function removeFactor(id) {
  pushUndo();
  state.dec.factors = state.dec.factors.filter(f=>f.id!==id);
  state.dec.options.forEach(o=>delete o.scores[id]);
  renderFactors(); renderOpts(); renderSuggestions(window._currentCtx); save();
}
function renderFactors() {
  const list = document.getElementById('factor-list');
  const emp  = document.getElementById('factor-empty');
  if (!state.dec.factors.length) { list.innerHTML=''; emp.style.display=''; return; }
  emp.style.display='none';
  list.innerHTML = state.dec.factors.map((f,i)=>`
    <div class="factor-item" data-fid="${f.id}">
      <div class="factor-body">
        <input class="factor-name-inp" type="text" value="${esc(f.name)}" placeholder="e.g. Cost, Fun, Comfort…" data-fid="${f.id}"/>
        <div class="weight-ctrl">
          <div class="slider-wrap">
            <input type="range" min="1" max="10" step="1" value="${f.weight}" class="factor-w-sl" data-fid="${f.id}"/>
            <div class="slider-labels"><span>Low</span><span>Medium</span><span>High</span></div>
          </div>
          <span class="weight-lbl" id="wl-${f.id}">${f.weight}</span>
        </div>
      </div>
      <span class="chip ${i%2===0?'chip-a':'chip-g'}" id="wchip-${f.id}">×${f.weight}</span>
      <button class="btn btn-danger btn-icon" onclick="removeFactor(${f.id})">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>
      </button>
    </div>`).join('');
  list.querySelectorAll('.factor-name-inp').forEach(inp=>{
    inp.addEventListener('change', e=>{
      pushUndo();
      const f=state.dec.factors.find(f=>f.id===+e.target.dataset.fid);
      if(f){ f.name=e.target.value; renderOpts(); save(); }
    });
  });
  list.querySelectorAll('.factor-w-sl').forEach(sl=>{
    setSliderFill(sl,'accent');
    sl.addEventListener('input', e=>{
      const f=state.dec.factors.find(f=>f.id===+e.target.dataset.fid);
      if(f){ f.weight=+e.target.value; document.getElementById(`wl-${f.id}`).textContent=f.weight; document.getElementById(`wchip-${f.id}`).textContent=`×${f.weight}`; setSliderFill(e.target,'accent'); save(); }
    });
    sl.addEventListener('change',()=>pushUndo());
  });
}

/* ── OPTIONS ──────────────────────────────────────────────── */
function addOption(name='', silent=false) {
  if (!silent) { pushUndo(); showPersonality('addOption'); }
  const scores={};
  state.dec.factors.forEach(f=>scores[f.id]=5);
  state.dec.options.push({id:nOId++,name,scores});
  renderOpts(); save();
  if (!silent) setTimeout(()=>{ const inp=document.querySelectorAll('.opt-name-inp'); if(inp.length) inp[inp.length-1].focus(); },50);
}
function removeOpt(id) {
  pushUndo();
  state.dec.options = state.dec.options.filter(o=>o.id!==id);
  renderOpts(); save();
}
function renderOpts() {
  const grid = document.getElementById('opts-grid');
  const cards = state.dec.options.map((opt,idx)=>{
    const letter=String.fromCharCode(65+idx%26), color=OPT_COLORS[idx%OPT_COLORS.length];
    const rows = state.dec.factors.map(f=>`
      <div class="score-row">
        <div class="score-row-head">
          <span class="score-fname">${esc(f.name)||'Factor'}</span>
          <div class="score-val-wrap"><span class="score-val" id="sv-${opt.id}-${f.id}">${opt.scores[f.id]??5}</span><span class="score-match-lbl">/10</span></div>
        </div>
        <div class="slider-wrap">
          <input type="range" min="1" max="10" step="1" value="${opt.scores[f.id]??5}" class="score-slider" data-oid="${opt.id}" data-fid="${f.id}"/>
          <div class="slider-labels"><span>Poor</span><span>Okay</span><span>Great</span></div>
        </div>
      </div>`).join('');
    return `<div class="opt-card" data-oid="${opt.id}">
      <div class="opt-head">
        <div class="opt-badge" style="background:${color}">${letter}</div>
        <input class="opt-name-inp" type="text" value="${esc(opt.name)}" placeholder="e.g. Cricket, Football…" data-oid="${opt.id}"/>
        <button class="btn btn-danger btn-icon" onclick="removeOpt(${opt.id})">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
      </div>
      <div class="opt-scores">${state.dec.factors.length?rows:'<p style="font-size:.73rem;color:var(--text-3);text-align:center;padding:10px 0">Add factors first ☝️</p>'}</div>
    </div>`;
  });
  cards.push(`<button class="add-opt-btn" onclick="addOption()">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>
    Add a Choice
  </button>`);
  grid.innerHTML = cards.join('');
  grid.querySelectorAll('.opt-name-inp').forEach(inp=>{
    inp.addEventListener('change', e=>{
      pushUndo();
      const o=state.dec.options.find(o=>o.id===+e.target.dataset.oid);
      if(o){ o.name=e.target.value; save(); }
    });
  });
  grid.querySelectorAll('.score-slider').forEach(sl=>{
    setSliderFill(sl,'gold');
    sl.addEventListener('input', e=>{
      const oid=+e.target.dataset.oid, fid=+e.target.dataset.fid;
      const o=state.dec.options.find(o=>o.id===oid);
      if(o){ o.scores[fid]=+e.target.value; const l=document.getElementById(`sv-${oid}-${fid}`); if(l) l.textContent=e.target.value; setSliderFill(e.target,'gold'); save(); }
    });
    sl.addEventListener('change',()=>pushUndo());
  });
}

/* ── SLIDER FILL ──────────────────────────────────────────── */
function setSliderFill(el,type) {
  const pct=((el.value-el.min)/(el.max-el.min))*100;
  el.style.background = type==='gold'
    ? `linear-gradient(to right,var(--gold) ${pct}%,var(--border-2) ${pct}%)`
    : `linear-gradient(to right,var(--accent) ${pct}%,var(--border-2) ${pct}%)`;
}

/* ── SCORING ──────────────────────────────────────────────── */
function calcScores() {
  const {factors,options,mood} = state.dec;
  if(!factors.length||!options.length) return [];
  const moodData = mood?MOODS.find(m=>m.id===mood):null;
  function effW(f) {
    if(!moodData) return f.weight;
    const hit = moodData.boosts.some(b=>f.name.toLowerCase().includes(b));
    return hit?Math.min(10,f.weight+2):f.weight;
  }
  const totalW = factors.reduce((s,f)=>s+effW(f),0);
  if(!totalW) return options.map(o=>({...o,pct:0}));
  return options.map(opt=>{
    const raw=factors.reduce((s,f)=>s+effW(f)*(opt.scores[f.id]??0),0);
    return {...opt,pct:Math.round((raw/(totalW*10))*100)};
  }).sort((a,b)=>b.pct-a.pct);
}

/* ── RESULTS ──────────────────────────────────────────────── */
function renderResults() {
  const scores=calcScores(), cont=document.getElementById('results-content');
  if(!scores.length) {
    cont.innerHTML=`<div class="assistant-intro"><span class="assistant-avatar">🤷</span><div><div class="assistant-greeting">Nothing to compare yet.</div><div class="assistant-hint">Head to "Let's Decide", add choices &amp; factors, then come back.</div></div></div><div style="text-align:center;padding:20px 0"><button class="btn btn-primary btn-lg" onclick="switchTab('setup')">← Set up my decision</button></div>`;
    return;
  }
  showPersonality('viewResults');
  const w=scores[0];
  const moodObj=state.dec.mood?MOODS.find(m=>m.id===state.dec.mood):null;
  const moodChip=moodObj?`<span class="chip chip-g" style="font-size:.62rem;margin-left:8px">${moodObj.emoji} ${moodObj.label}</span>`:'';
  const confLabel=w.pct>=80?'Very confident':w.pct>=60?'Fairly confident':w.pct>=45?'Slightly leaning':"It's close…";
  const gap=scores.length>1?w.pct-scores[1].pct:0;
  const topF=state.dec.factors.map(f=>({name:f.name,c:f.weight*(w.scores[f.id]||0)})).sort((a,b)=>b.c-a.c).slice(0,2).filter(f=>f.name).map(f=>`<em>${esc(f.name)}</em>`);
  const because=topF.length?`Because <strong>${esc(w.name||'this choice')}</strong> scores best on ${topF.join(' and ')} — the things you care about most.`:`Based on your ratings, this choice aligns best with everything you said matters.`;

  cont.innerHTML=`<div id="export-target">
    <div class="winner-card glow" id="winner-card">
      <div class="winner-tag">🏆 Best Choice for You</div>
      <div class="winner-go-with">You should go with…</div>
      <div class="winner-name">${esc(w.name||'Option A')}</div>
      <div class="winner-confidence">
        <span class="winner-conf-label">${confLabel} · ${w.pct}%</span>
        <div class="winner-conf-bar-track"><div class="winner-conf-bar-fill" id="conf-bar"></div></div>
        <span style="font-size:.74rem;color:var(--text-2);font-weight:700">${w.pct}%</span>
      </div>
      ${moodChip?`<div style="margin-top:8px">${moodChip}</div>`:''}
      <div class="winner-because">${because}</div>
    </div>
    <div class="card">
      <div class="sec-head"><div class="sec-title">How all your choices compare</div></div>
      <div class="result-bars">
        ${scores.map((s,i)=>`<div class="rbar-item">
          <div class="rbar-head">
            <div class="rbar-name">${esc(s.name||`Choice ${String.fromCharCode(65+i)}`)}${i<3?`<span class="rank-badge r${i+1}">${['🥇','🥈','🥉'][i]}</span>`:''}${i===0&&gap<5&&scores.length>1?`<span class="chip chip-g" style="font-size:.58rem">Close call!</span>`:''}</div>
            <span class="rbar-pct">${s.pct}% match</span>
          </div>
          <div class="rbar-track"><div class="rbar-fill ${i>0?'dim':''}" id="bar-${s.id}"></div></div>
        </div>`).join('')}
      </div>
    </div>
    <div class="ai-box"><div class="ai-lbl">✦ Full Analysis</div><div class="ai-txt">${buildExplanation(scores)}</div></div>
  </div>
  <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:4px">
    <button class="btn btn-primary" onclick="exportImg()">📸 Save as Image</button>
    <button class="btn btn-secondary" onclick="switchTab('setup')">← Adjust my decision</button>
  </div>`;

  requestAnimationFrame(()=>setTimeout(()=>{
    scores.forEach(s=>{ const b=document.getElementById(`bar-${s.id}`); if(b) b.style.width=s.pct+'%'; });
    const cb=document.getElementById('conf-bar'); if(cb) cb.style.width=w.pct+'%';
  },80));
  if(scores.length>=2) setTimeout(()=>{ try{ confetti({particleCount:100,spread:70,origin:{y:.44},colors:['#3D6E55','#BC8A48','#7B9E87','#D4B896','#FFF']}); }catch(e){} },500);
}

function buildExplanation(scores) {
  if(scores.length<2) return 'Add more choices for a detailed breakdown.';
  const w=scores[0],r=scores[1],gap=w.pct-r.pct;
  const wN=esc(w.name||'Option A'), rN=esc(r.name||'Option B');
  const title=state.dec.title?`"${esc(state.dec.title)}"`: 'this decision';
  const mood=state.dec.mood?MOODS.find(m=>m.id===state.dec.mood):null;
  const topF=state.dec.factors.map(f=>({name:f.name,c:f.weight*(w.scores[f.id]||0)})).sort((a,b)=>b.c-a.c).slice(0,2).map(f=>`<em>${esc(f.name)}</em>`);
  let txt=`For ${title}, <strong>${wN}</strong> scores ${w.pct}% `;
  if(gap<5) txt+=`— only ${gap} pts ahead of ${rN} (${r.pct}%). Genuinely close. `;
  else if(gap<15) txt+=`— ${gap} pts ahead of ${rN} (${r.pct}%). Moderate preference. `;
  else txt+=`— clearly ahead of ${rN} (${r.pct}%) by ${gap} pts. Strong preference. `;
  if(topF.length) txt+=`Biggest strengths: ${topF.join(' and ')}. `;
  if(mood) txt+=`With <em>${mood.label}</em> mode on, factors around ${mood.boosts.slice(0,2).join(' and ')} were nudged up. `;
  if(scores.length>2) txt+=`Spread across all ${scores.length} choices: ${scores[0].pct-scores[scores.length-1].pct} points.`;
  return txt;
}

/* ── MOODS ────────────────────────────────────────────────── */
function renderMoods() {
  document.getElementById('mood-grid').innerHTML=MOODS.map(m=>`
    <button class="mood-btn ${state.dec.mood===m.id?'active':''}" onclick="setMood('${m.id}')">
      <span class="mood-emoji">${m.emoji}</span>${m.label}
    </button>`).join('');
  const d=document.getElementById('mood-desc');
  if(state.dec.mood){ const m=MOODS.find(m=>m.id===state.dec.mood); d.style.display='flex'; d.innerHTML=`<span class="mood-desc-emoji">${m.emoji}</span><span class="mood-desc-text">${MOOD_DESCS[m.id]?.(m)||''}</span>`; }
  else d.style.display='none';
}
function setMood(id) {
  pushUndo(); state.dec.mood=state.dec.mood===id?null:id;
  renderMoods(); save(); showPersonality('setMood');
  const m=MOODS.find(m=>m.id===id);
  toast(state.dec.mood?`${m.emoji} ${m.label} mode on`:'Mood cleared','✨');
}

/* ── SAVE / HISTORY ───────────────────────────────────────── */
function saveDecision() {
  const {factors,options,title}=state.dec;
  if(!factors.length||!options.length){ toast('Add factors & choices first!','⚠️'); return; }
  const scores=calcScores(), w=scores[0];
  state.history.unshift({
    id:Date.now(), title:title||'Untitled Decision',
    factorCount:factors.length, optionCount:options.length,
    winner:w?(w.name||'Option A'):'—', winnerPct:w?.pct??0,
    createdAt:new Date().toISOString(),
    snapshot:JSON.parse(JSON.stringify(state.dec))
  });
  if(state.history.length>50) state.history.pop();
  save(); updateHistBadge(); renderHist(); showPersonality('saveDecision');
  toast(`Saved! Best: ${esc(w?.name||'Option A')} 🏆`,'💾');
}
function updateHistBadge() {
  const b=document.getElementById('hist-badge');
  b.textContent=state.history.length; b.style.display=state.history.length?'':'none';
}
function renderHist() {
  const c=document.getElementById('hist-content');
  if(!state.history.length){ c.innerHTML=`<div class="hist-empty"><div class="hist-empty-icon">🕰</div><div>No saved decisions yet.</div></div>`; return; }
  c.innerHTML=`<div class="hist-list">${state.history.map(h=>{
    const opts=(h.snapshot?.options||[]).map(o=>o.name||'?');
    const vs=opts.length<=3?opts.map(n=>esc(n)).join(' <span class="hist-vs-sep">vs</span> '):opts.slice(0,2).map(n=>esc(n)).join(' <span class="hist-vs-sep">vs</span> ')+` <span class="hist-vs-sep">+${opts.length-2} more</span>`;
    return `<div class="hist-item" onclick="loadDec(${h.id})">
      <div class="hist-item-body">
        <div class="hist-item-title">${esc(h.title||'Untitled')}</div>
        <div class="hist-item-vs">${vs}</div>
        <div class="hist-item-meta">${h.factorCount} factor${h.factorCount!==1?'s':''} · ${h.optionCount} choice${h.optionCount!==1?'s':''} · ${fmtDate(h.createdAt)}</div>
        <div class="hist-reload-hint">Click to reload →</div>
      </div>
      <div class="hist-item-result">
        <div class="hist-result-trophy">🏆</div>
        <div class="hist-result-name" title="${esc(h.winner)}">${esc(h.winner)}</div>
        <div class="hist-result-pct">${h.winnerPct}% match</div>
      </div>
    </div>`;
  }).join('')}</div>`;
}
function loadDec(id) {
  const h=state.history.find(h=>h.id===id); if(!h) return;
  pushUndo(); state.dec=JSON.parse(JSON.stringify(h.snapshot));
  // Restore context
  window._currentCtx = detectContext((state.dec.title||'') + ' ' + (state.dec.options||[]).map(o=>o.name).join(' '));
  rerender(); renderSuggestions(window._currentCtx);
  switchTab('setup'); toast('Decision loaded 🔧','📂');
}

/* ── RANDOM PICK ──────────────────────────────────────────── */
function randomPick() {
  const scores=calcScores();
  if(scores.length<2){ toast('Add at least 2 choices first!','⚠️'); return; }
  const total=scores.reduce((s,o)=>s+Math.max(1,o.pct),0);
  let r=Math.random()*total, picked=scores[0];
  for(const o of scores){ r-=Math.max(1,o.pct); if(r<=0){ picked=o; break; } }
  showPersonality('randomPick');
  const ov=document.createElement('div'); ov.className='random-overlay';
  const phrases=['Hmm, let me think…','Weighing everything…','Almost there…','Consulting the universe…','Just a sec 🙈'];
  let ph=0;
  ov.innerHTML=`<div class="random-spinner"></div><div class="random-thinking" id="rand-think">${phrases[0]}</div><div class="random-subtext">Running choices through the Decido engine…</div>`;
  document.body.appendChild(ov);
  const iv=setInterval(()=>{ ph=(ph+1)%phrases.length; const e=document.getElementById('rand-think'); if(e) e.textContent=phrases[ph]; },500);
  setTimeout(()=>{
    clearInterval(iv); ov.remove(); switchTab('results');
    setTimeout(()=>{ renderResults(); const wc=document.getElementById('winner-card'); if(wc){ wc.style.outline='2px solid var(--gold)'; wc.classList.add('pulsing'); setTimeout(()=>{ wc.classList.remove('pulsing'); wc.style.outline=''; },3200); } },80);
    toast(`🎲 I picked: ${esc(picked.name||'a choice')}!`,'🎯');
  },2200);
}

/* ── EXPORT ───────────────────────────────────────────────── */
async function exportImg() {
  const el=document.getElementById('export-target');
  if(!el||!window.html2canvas){ toast('Export not available','❌'); return; }
  toast('Generating image…','📸');
  try {
    const bg=getComputedStyle(document.documentElement).getPropertyValue('--surface').trim()||'#fff';
    const canvas=await html2canvas(el,{backgroundColor:bg,scale:2,useCORS:true,logging:false});
    const a=document.createElement('a'); a.download=`decido-${Date.now()}.png`; a.href=canvas.toDataURL('image/png'); a.click();
    toast('Image saved!','✅');
  } catch(e){ toast('Export failed','❌'); }
}

/* ── CLEAR ────────────────────────────────────────────────── */
function clearAll() {
  if(!confirm('Start fresh? This clears the current setup.')) return;
  pushUndo(); state.dec={id:null,title:'',factors:[],options:[],mood:null};
  nFId=1; nOId=1; window._currentCtx=DEFAULT_CONTEXT;
  rerender(); renderSuggestions(null); save(); showPersonality('clearAll'); toast('Fresh start 🌱','🗑');
}
function clearHist() {
  if(!state.history.length) return;
  if(!confirm('Clear all saved decisions?')) return;
  state.history=[]; save(); updateHistBadge(); renderHist(); toast('History cleared','🗑');
}

/* ── TABS ─────────────────────────────────────────────────── */
function switchTab(tab) {
  document.querySelectorAll('.tab-btn').forEach(b=>b.classList.toggle('active',b.dataset.tab===tab));
  document.querySelectorAll('.tab-panel').forEach(p=>p.classList.toggle('active',p.id===`tab-${tab}`));
  if(tab==='results') renderResults();
  if(tab==='history') renderHist();
}

/* ── THEME ────────────────────────────────────────────────── */
function toggleTheme() {
  state.dark=!state.dark;
  document.documentElement.dataset.theme=state.dark?'dark':'light';
  document.getElementById('btn-theme').textContent=state.dark?'☀️':'🌙';
  save();
}

/* ── SHORTCUTS ────────────────────────────────────────────── */
function toggleOverlay(open){ document.getElementById('overlay').classList.toggle('open',open); }
function handleKey(e) {
  const tag=document.activeElement?.tagName;
  const typing=['INPUT','TEXTAREA','SELECT'].includes(tag);
  if(e.key==='?'&&!typing){ toggleOverlay(true); return; }
  if(e.key==='Escape'){ toggleOverlay(false); return; }
  if(!e.ctrlKey&&!e.metaKey) return;
  switch(e.key.toLowerCase()){
    case 'z': e.preventDefault(); undo(); break;
    case 'y': e.preventDefault(); redo(); break;
    case 'f': e.preventDefault(); addFactor(); break;
    case 'o': e.preventDefault(); addOption(); break;
    case 'r': e.preventDefault(); switchTab('results'); break;
    case 's': e.preventDefault(); saveDecision(); break;
    case 'p': e.preventDefault(); randomPick(); break;
    case 'd': e.preventDefault(); toggleTheme(); break;
  }
}

/* ── SMART INPUT ──────────────────────────────────────────── */

// Category words that act as context labels, not choices themselves
// e.g. "job in amazon or ibm" → strip "job in" → "amazon or ibm"
const CATEGORY_PREFIXES = [
  // job / work
  /^(a\s+)?(job|jobs|work|role|position|offer|post|placement)\s+(at|in|with|@)\s+/i,
  /^(a\s+)?(job|work|internship|intern)\s+/i,
  // college / course / degree
  /^(a\s+)?(college|university|uni|course|degree|program|stream)\s+(at|in|for|of)\s+/i,
  /^(a\s+)?(college|university|course|degree)\s+/i,
  // food / meal / dish
  /^(a\s+)?(food|meal|dish|eat|eating|having|ordering|order)\s+(like|of|between|at)?\s*/i,
  // phone / laptop / gadget
  /^(a\s+)?(phone|mobile|laptop|gadget|device|tab)\s+(like|between)?\s*/i,
  // sport / game
  /^(a\s+)?(sport|game|playing|play)\s+(like|of|between)?\s*/i,
  // movie / show / series
  /^(a\s+)?(movie|film|show|series|watch|watching)\s+(like|between)?\s*/i,
  // trip / travel
  /^(a\s+)?(trip|travel|vacation|holiday|visit)\s+(to|in|at|between)?\s*/i,
  // outfit / clothes
  /^(an?\s+)?(outfit|clothes|clothing|wear|wearing)\s+(like|between)?\s*/i,
  // restaurant / place
  /^(a\s+)?(restaurant|place|cafe|spot)\s+(like|between|at)?\s*/i,
];

// Filler words to strip from each individual choice part
// e.g. "job at Amazon" → "Amazon", "job in IBM" → "IBM"
const CHOICE_FILLERS = [
  /^(job|work|role|position|offer|internship|intern)\s+(at|in|with|@)\s+/i,
  /^(a\s+)?(job|work|role|post|internship)\s+(at|in|with|@)\s+/i,
  /^(a\s+)?(job|work|role|post)\s+/i,
  /^(college|university|course|degree|stream)\s+(at|in|of|for)?\s*/i,
  /^(the\s+|a\s+|an\s+)/i,
  /\s+(company|college|university|institute|firm|startup|corp|inc|ltd)$/i,
];

function parseChoices(raw) {
  let text = raw.trim();

  // 1. Strip question-style prefixes
  [
    /^should i\s+/i, /^should we\s+/i, /^shall i\s+/i,
    /^do i\s+/i, /^would i\s+/i, /^is it better to\s+/i,
    /^help me (choose|decide|pick) between\s+/i,
    /^help me (choose|decide|pick)\s+/i,
    /^(choose|decide|pick) between\s+/i,
    /^(choose|decide|pick)\s+/i,
    /^(i can't decide|confused between)\s+/i,
    /^what (should i|do i)\s+/i,
    /^which (should i|do i|is better|one)\s+/i,
    /^(between|b\/w)\s+/i,
    /^(take|join|go (to|with|for)|get|buy|watch|eat|try)\s+/i,
  ].forEach(rx => { text = text.replace(rx, ''); });

  // 2. Strip category+preposition prefix from the whole sentence
  // e.g. "job in amazon or ibm" → "amazon or ibm"
  CATEGORY_PREFIXES.forEach(rx => { text = text.replace(rx, ''); });

  // 3. Normalise separators
  text = text.replace(/\s+vs\.?\s+/gi, ' or ').replace(/\s+versus\s+/gi, ' or ');
  if (!/ or /i.test(text)) text = text.replace(/[,|/]\s*/g, ' or ');

  // 4. Split on "or"
  let parts = text.split(/ or /i)
    .map(p => {
      let c = p.replace(/[?!.'"()[\]]/g, '').replace(/\s+/g, ' ').trim();
      // Strip filler words from each individual choice
      CHOICE_FILLERS.forEach(rx => { c = c.replace(rx, '').trim(); });
      return c;
    })
    .filter(Boolean);

  // 5. Deduplicate (case-insensitive)
  parts = [...new Map(parts.map(p => [p.toLowerCase(), p])).values()];

  if (parts.length < 2) return null;
  return parts.slice(0, 6);
}
function titleCase(s){ return s.replace(/\w\S*/g,w=>w.charAt(0).toUpperCase()+w.slice(1).toLowerCase()); }

async function handleSmartInput() {
  const field=document.getElementById('smart-input');
  const raw=field.value.trim();
  if(!raw){ field.classList.add('error'); setTimeout(()=>field.classList.remove('error'),580); toast('Type something first!','⚠️'); return; }
  const choices=parseChoices(raw);
  if(!choices){ field.classList.add('error'); setTimeout(()=>field.classList.remove('error'),580); toast('Need at least 2 choices separated by "or" or "vs"','💬'); return; }

  showPersonality('smartInput');

  // Detect context from full input
  const ctx=detectContext(raw+' '+choices.join(' '));
  window._currentCtx=ctx;

  // Show thinking
  const thinkEl=document.getElementById('smart-thinking');
  const lblEl=document.getElementById('thinking-label');
  const btn=document.getElementById('btn-smart-submit');
  document.getElementById('smart-tokens').style.display='none';
  document.getElementById('smart-reply').style.display='none';
  document.getElementById('live-context-hint').innerHTML='';
  thinkEl.style.display='flex'; btn.classList.add('busy');
  const phrases=['Thinking…',`Detected: ${ctx.label}`,'Setting up factors…','Almost ready ✦'];
  let pi=0;
  const iv=setInterval(()=>{ pi=(pi+1)%phrases.length; if(lblEl) lblEl.textContent=phrases[pi]; },280);

  await new Promise(r=>setTimeout(r,1100));
  clearInterval(iv); thinkEl.style.display='none'; btn.classList.add('busy');

  // Apply: set title, seed factors from context, seed options
  pushUndo();
  state.dec.title=raw;
  document.getElementById('dec-title').value=raw;

  // Seed factors
  state.dec.factors=[]; nFId=1;
  ctx.factors.forEach(fd=>state.dec.factors.push({id:nFId++,name:fd.name,weight:fd.weight}));

  // Seed options with smart per-choice scores
  state.dec.options=[]; nOId=1;
  choices.forEach(name=>{
    const scores={};
    state.dec.factors.forEach(f=>{ scores[f.id]=getScoreForFactor(f.name, name); });
    state.dec.options.push({id:nOId++,name:titleCase(name),scores});
  });

  save(); btn.classList.remove('busy');
  renderFactors(); renderOpts(); renderMoods();
  renderSuggestions(ctx);

  // Token chips
  const tokBox=document.getElementById('smart-tokens'); tokBox.style.display='flex';
  tokBox.innerHTML=`<span class="smart-tokens-lbl">Choices:</span>`+choices.map(c=>`<span class="token-chip"><span class="token-chip-dot"></span>${esc(titleCase(c))}</span>`).join('');

  // Reply
  const repBox=document.getElementById('smart-reply'); repBox.style.display='flex';
  repBox.innerHTML=`<span class="smart-reply-avatar">🤖</span><span class="smart-reply-text">Got it — you're choosing between ${choices.map(c=>`<strong>${esc(titleCase(c))}</strong>`).join(' and ')}. I've set up <em>${ctx.label}</em> factors that actually make sense for this. Tweak anything that feels off!</span>`;

  field.value='';
  setTimeout(()=>{ document.querySelector('#opts-grid')?.closest('.card')?.scrollIntoView({behavior:'smooth',block:'start'}); },200);
  toast(`✦ ${choices.length} choices + ${ctx.factors.length} smart factors!`,'🧠');
}

// Live context hint as user types
function handleSmartInputLive(val) {
  const hint=document.getElementById('live-context-hint'); if(!hint) return;
  if(!val||val.length<4){ hint.innerHTML=''; return; }
  const ctx=detectContext(val);
  if(ctx.id==='default'){ hint.innerHTML=''; return; }
  hint.innerHTML=`<div class="live-context-badge"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/></svg> Detected: ${ctx.label}</div>`;
}

/* ── SCROLL SHADOW ────────────────────────────────────────── */
function initScroll() {
  const h=document.querySelector('.app-header');
  window.addEventListener('scroll',()=>h.classList.toggle('scrolled',window.scrollY>20),{passive:true});
}

/* ── TOAST ────────────────────────────────────────────────── */
function toast(msg,icon='✓') {
  const box=document.getElementById('toast-box');
  const el=document.createElement('div'); el.className='toast';
  el.innerHTML=`<span style="font-size:1rem">${icon}</span><span>${msg}</span>`;
  box.appendChild(el);
  setTimeout(()=>{ el.classList.add('out'); setTimeout(()=>el.remove(),250); },2800);
}

/* ── UTILS ────────────────────────────────────────────────── */
function esc(s){ return String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
function fmtDate(iso){ try{ return new Date(iso).toLocaleDateString(undefined,{month:'short',day:'numeric',year:'numeric'}); }catch{ return ''; } }

/* ── SPLASH ───────────────────────────────────────────────── */
function runSplash(cb) {
  const splash=document.getElementById('intro-splash');
  if(!splash){ cb(); return; }
  const wordEl=document.getElementById('splash-word');
  const dotsEl=document.querySelectorAll('.splash-dot');
  const tagEl=document.getElementById('splash-tagline');
  setTimeout(()=>wordEl.classList.add('show'),100);
  setTimeout(()=>dotsEl.forEach(d=>d.classList.add('go')),600);
  setTimeout(()=>{ wordEl.innerHTML='<span style="color:var(--text-3)">thinking…</span>'; },1300);
  setTimeout(()=>tagEl.classList.add('show'),1900);
  setTimeout(()=>{ splash.classList.add('hide'); setTimeout(()=>{ splash.remove(); cb(); },600); },2500);
}

/* ── BOOTSTRAP ────────────────────────────────────────────── */
function bootstrap() {
  if(!state.dec.factors.length) {
    addFactor('Cost',7,true); addFactor('Fun',9,true); addFactor('Time',5,true);
  }
}

/* ── INIT ─────────────────────────────────────────────────── */
function init() {
  load();

  // Smart input
  const smartBtn=document.getElementById('btn-smart-submit');
  const smartField=document.getElementById('smart-input');
  if(smartBtn) smartBtn.addEventListener('click',handleSmartInput);
  if(smartField){
    smartField.addEventListener('keydown',e=>{ if(e.key==='Enter'){ e.preventDefault(); handleSmartInput(); } });
    smartField.addEventListener('input',e=>handleSmartInputLive(e.target.value));
  }

  // Title
  const titleEl=document.getElementById('dec-title');
  titleEl.value=state.dec.title||'';
  titleEl.addEventListener('input',e=>{ state.dec.title=e.target.value; save(); });

  // Buttons
  document.getElementById('btn-add-factor').addEventListener('click',()=>addFactor());
  document.getElementById('btn-save').addEventListener('click',saveDecision);
  document.getElementById('btn-go-results').addEventListener('click',()=>{ showPersonality('viewResults'); switchTab('results'); });
  document.getElementById('btn-random').addEventListener('click',randomPick);
  document.getElementById('btn-clear-all').addEventListener('click',clearAll);
  document.getElementById('btn-clear-mood').addEventListener('click',()=>{ if(state.dec.mood){pushUndo();state.dec.mood=null;renderMoods();save();} });
  document.getElementById('btn-clear-hist').addEventListener('click',clearHist);
  document.getElementById('btn-undo').addEventListener('click',undo);
  document.getElementById('btn-redo').addEventListener('click',redo);
  document.getElementById('btn-theme').addEventListener('click',toggleTheme);
  document.getElementById('btn-kbd').addEventListener('click',()=>toggleOverlay(true));
  document.getElementById('btn-close-kbd').addEventListener('click',()=>toggleOverlay(false));
  document.getElementById('overlay').addEventListener('click',e=>{ if(e.target.id==='overlay') toggleOverlay(false); });

  // Tabs
  document.querySelectorAll('.tab-btn').forEach(b=>b.addEventListener('click',()=>switchTab(b.dataset.tab)));

  // Keyboard
  document.addEventListener('keydown',handleKey);

  // Theme
  if(state.dark){ document.documentElement.dataset.theme='dark'; document.getElementById('btn-theme').textContent='☀️'; }

  initScroll();

  // Detect context from existing data
  const existingText=(state.dec.title||'')+' '+(state.dec.options||[]).map(o=>o.name).join(' ');
  window._currentCtx=detectContext(existingText);

  renderMoods(); renderFactors(); renderOpts();
  renderSuggestions(window._currentCtx);
  updateHistBadge(); renderHist(); syncUndoUI();
  bootstrap();
}

runSplash(init);
