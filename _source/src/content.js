/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  ELAMARAN SUGUMAR — PORTFOLIO CONTENT
 *  This is the ONLY file you need to edit to change text, projects and videos.
 *  After editing, run:  node build.mjs   (or: npm run build)
 *
 *  Lines marked  // TODO  are placeholders or details to confirm.
 *  Nothing here invents clients, results or responsibilities: every career fact
 *  comes from your resume or from what you told me.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const site = {
  name: 'Elamaran Sugumar',
  shortName: 'Elamaran',
  url: 'https://creative.elawmaran.tech', // canonical address (no trailing slash)
  title: 'Elamaran Sugumar — Creative Director · Art Director · Creative Technologist',
  description:
    'Creative Director and Art Director with 15+ years across casino gaming, game art, 3D, motion graphics and AI filmmaking. Bally Technologies / Light & Wonder alumnus, now leading art direction for Pugoo Games.',
  email: 'elawmaran@gmail.com',
  phone: '', // optional, e.g. '+91 99650 15215' — left empty so it is not public by default
  location: 'Chennai, India · Open to Bengaluru / Hybrid / Remote',
  linkedin: 'https://www.linkedin.com/in/elawmaran',
  resume: '/assets/docs/Elamaran-Sugumar-Resume.pdf',
  portrait: '/assets/img/portrait', // .webp + .jpg are generated
  ogImage: '/assets/img/og.jpg',

  // Extra profile links. Empty ones are hidden automatically.
  links: {
    vimeo: '', // TODO e.g. 'https://vimeo.com/yourprofile'
    artstation: '', // TODO
    behance: '', // TODO
    instagram: '', // TODO
    youtube: '', // TODO
  },

  // While you are still adding work, placeholder cards are shown so you can
  // see every slot. Set to false before sharing the site with recruiters:
  // placeholder cards are then hidden and only real work is shown.
  showPlaceholders: true,

  // CONTACT FORM — real delivery.
  // Create a free form at https://formspree.io (or Web3Forms / Getform) and
  // paste its endpoint below, e.g. 'https://formspree.io/f/abcdwxyz'.
  // If left empty, the form opens the visitor's email app with the message
  // pre-filled (nothing is faked).
  contactEndpoint: '',
};

export const hero = {
  eyebrow: 'Creative Director · Art Director · Creative Technologist',
  headline: ['Creative vision.', 'Technical depth.', 'Digital experiences.'],
  supporting:
    'Transforming ideas into compelling visual experiences through art direction, 3D, motion, AI and creative technology.',
  stats: [
    { value: '15+', label: 'Years of creative experience' },
    { value: '14', label: 'Years in international casino gaming' },
    { value: '3D + AI', label: 'Art, motion and film production' },
  ],
};

/* Navigation (ids must match section ids) */
export const nav = [
  { id: 'home', label: 'Home' },
  { id: 'work', label: 'Work' },
  { id: 'art-direction', label: 'Art Direction' },
  { id: 'gaming', label: '3D & Gaming' },
  { id: 'motion', label: 'AI & Motion' },
  { id: 'experience', label: 'Experience' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

/* ─────────────────────────────  VIDEOS  ─────────────────────────────
 * Add a video by adding one object. Supported providers:
 *   { provider: 'vimeo', vimeoId: '123456789' }
 *   { provider: 'youtube', youtubeId: 'abc123' }
 *   { provider: 'file', src: '/assets/video/clip.mp4', webm: '/assets/video/clip.webm', poster: '/assets/video/clip.jpg' }
 * title: leave '' to use the title from Vimeo automatically.
 * thumb: thumbnail image URL (optional; shown instantly). duration: seconds (optional).
 * category: one of the keys in videoCategories.
 * hideInGrid: true keeps a video out of the film grid (e.g. when it is the showreel).
 * section: 'casino' shows it in the Casino Product Demos section instead of Films.
 */
export const videoCategories = {
  ai: 'AI Films & Ads',
  product: 'Product Animation',
  casino: 'Casino Motion Graphics',
  immersive: 'VR & Immersive',
};

export const showreel = {
  // Change vimeoId to a dedicated reel whenever you have one.
  provider: 'vimeo',
  vimeoId: '1237524947',
  title: 'Showreel',
  caption: 'Perfumes Noir · AI commercial · 0:27',
  thumb: 'https://i.vimeocdn.com/video/2214330848-5312b28f6423ac3c17b8e11ace2d61e632d2afeb2f96acb7694e15d9e0c2739b-d_1280',
};

export const videos = [
  { id: 'ai-01', hideInGrid: true /* shown as the showreel */, provider: 'vimeo', vimeoId: '1237524947', title: 'Perfumes Noir — AI Commercial', duration: 27, thumb: 'https://i.vimeocdn.com/video/2214330848-5312b28f6423ac3c17b8e11ace2d61e632d2afeb2f96acb7694e15d9e0c2739b-d_960', category: 'ai', note: 'AI video production' },
  { id: 'ai-05', provider: 'vimeo', vimeoId: '1253230517', title: 'ELAW Sunscreen — Own Your Sunshine', duration: 20, thumb: 'https://i.vimeocdn.com/video/2234597175-733a3e38fa86f45f2d244783f6cf6bb459e84d55ba461848030f19fa518f55d8-d_960', category: 'ai', note: 'AI beauty & skincare commercial' },
  { id: 'ai-06', provider: 'vimeo', vimeoId: '1253258799', title: 'Sugan Eye Hospital — Healthcare Ad', duration: 30, thumb: 'https://i.vimeocdn.com/video/2234632195-7bd57c78aa7f5443e53921daff4c5410f00aa6bb3c8c45eb56ab4f840984f291-d_960', category: 'ai', note: 'AI healthcare commercial' },
  { id: 'ai-02', provider: 'vimeo', vimeoId: '1222908196', title: 'Mango — AI Commercial', duration: 10, thumb: 'https://i.vimeocdn.com/video/2195992183-54cc31f70e9d82f9be5a7665d721eab11a7c3279e2b8c74543444784714dd426-d_960', category: 'ai', note: 'AI video production' },
  { id: 'ai-03', provider: 'vimeo', vimeoId: '1222908143', title: 'Coffee — AI Commercial', duration: 22, thumb: 'https://i.vimeocdn.com/video/2195992115-c30c5643920f536d5e6091799c7b3aab52a0671d7e7e3ffb52a914ca78253a83-d_960', category: 'ai', note: 'AI video production' },
  { id: 'ai-04', provider: 'vimeo', vimeoId: '1222806571', title: 'Eniyan Sweets — AI Advertisement', duration: 8, thumb: 'https://i.vimeocdn.com/video/2195856430-4310debf0f16c5c40596da13b66b0d1c3e125465df5f489b30e692d57f7585e0-d_960', category: 'ai', note: 'AI commercial' },
  { id: 'prod-01', provider: 'vimeo', vimeoId: '1163190229', title: 'Product Intro Demo Animation', duration: 29, thumb: 'https://i.vimeocdn.com/video/2119287707-4ae0d3b1939aac7aa2f8a5ab2417421d9e712e978983f54f62fa57dc839f83d9-d_960', category: 'product', note: 'Product demo animation' },
  { id: 'vr-01', section: 'casino', provider: 'vimeo', vimeoId: '948751859', title: 'VR Demo Project', duration: 491, thumb: 'https://i.vimeocdn.com/video/1856117926-9ad40656d468a89bb21a62515c059a308bc7d64c019ce7f95e3dbe54e28309d8-d_960', category: 'immersive', note: 'VR project' },
  { id: 'casino-01', section: 'casino', provider: 'vimeo', vimeoId: '808620028', title: 'Binge Bash — Final Promo', duration: 124, thumb: 'https://i.vimeocdn.com/video/1633419323-70b5c4fd318e4c0b77311889a5c35639c4824a5c793a5161480ae414ef830402-d_960', category: 'casino', note: 'Casino marketing motion graphics' },
  { id: 'casino-02', section: 'casino', provider: 'vimeo', vimeoId: '803001663', title: 'Binge Bash — Teaser', duration: 48, thumb: 'https://i.vimeocdn.com/video/1620919295-3959b692b3f10d77a806f120490783eb19f5120cbdbe13737e9c425e6cd47f5e-d_960', category: 'casino', note: 'Casino marketing motion graphics' },
  { id: 'casino-03', section: 'casino', provider: 'vimeo', vimeoId: '948737389', title: 'Motion Graphics Demo Reel', duration: 137, thumb: 'https://i.vimeocdn.com/video/1856071680-7ab5d77d9bfdcc03c5650c8f4991b4f053794ee51e082f2946abf834ab03335f-d_960', category: 'casino', note: 'Casino marketing motion graphics' },
  // TODO add more: { id: 'ai-05', provider: 'vimeo', vimeoId: '...', title: '', category: 'ai', note: '' },
];

/* ─────────────────────────────  PROJECTS  ─────────────────────────────
 * category keys: see projectCategories.
 * status: 'live' = real work with media · 'media-pending' = real work, media to add
 *         'placeholder' = empty slot (hidden when site.showPlaceholders = false)
 * kind: 'Professional' | 'Contract' | 'Freelance' | 'Personal' | 'Concept' | 'Experimental'
 * media items: { type: 'vimeo', id } | { type: 'image', src, alt } | { type: 'video', src, poster } | { type: 'link', href, label }
 * cover: { vimeoId } or { image: '/assets/img/...' } (a Vimeo thumbnail is fetched automatically)
 */
export const projectCategories = {
  'art-direction': 'Art Direction & Creative Leadership',
  gaming: 'Gaming & Casino Art',
  '3d': '3D Art & Technical Art',
  ai: 'AI Filmmaking',
  motion: 'Motion Graphics & Multimedia',
  branding: 'Graphic Design & Branding',
  uiux: 'UI/UX & Digital Experiences',
  tech: 'Creative Technology',
};

export const projects = [
  {
    slug: 'pugoo-games-art-direction',
    title: 'Pugoo Games — Studio Art Direction',
    category: 'art-direction',
    kind: 'Contract',
    status: 'media-pending',
    org: 'Pugoo Games',
    year: '2026 — Present',
    role: 'Art Direction (contract)',
    summary: 'Complete art direction for the studio: game asset art, marketing videos and AI video production.',
    description:
      'Leading the visual direction of Pugoo Games as a contractor: defining the look of game assets, producing marketing and promotional videos, and building AI-assisted video production into the studio pipeline.',
    contribution: ['Studio-wide art direction', 'Game asset artwork', 'UI/UX creative support', 'Marketing & promotional videos', 'AI video production'],
    tools: ['Photoshop', 'Illustrator', 'After Effects', 'Premiere Pro', 'Generative AI video'],
    media: [], // TODO add key art, asset sheets, marketing videos (check your contract for what can be shown)
    cover: { image: '' },
  },
  {
    slug: 'ai-video-production',
    title: 'AI Video Production',
    category: 'ai',
    kind: 'Freelance',
    status: 'live',
    year: '2026',
    role: 'Creative direction & AI video production',
    summary: 'AI-assisted films and advertisements, from concept and shot planning to edit and final delivery.',
    description:
      'A set of AI-generated films and advertising pieces. Work spans concept ideation, script direction, storyboarding and shot planning, then generation with reference-led prompting for subject and environment consistency, finishing with editing, compositing, colour, sound and delivery.',
    contribution: ['Concept & script direction', 'Storyboard & shot planning', 'Generative production', 'Edit, colour & sound', 'Final delivery'],
    tools: ['Runway', 'Google Flow', 'Midjourney', 'Luma', 'ElevenLabs', 'Suno', 'Premiere Pro', 'After Effects'], // TODO confirm per film
    media: [
      { type: 'vimeo', id: '1237524947' },
      { type: 'vimeo', id: '1253230517' },
      { type: 'vimeo', id: '1253258799' },
      { type: 'vimeo', id: '1222908196' },
      { type: 'vimeo', id: '1222908143' },
      { type: 'vimeo', id: '1222806571' },
    ],
    cover: { vimeoId: '1237524947' },
  },
  {
    slug: 'casino-marketing-motion',
    title: 'Casino Marketing Motion Graphics',
    category: 'motion',
    kind: 'Professional',
    status: 'live',
    year: '', // TODO year
    role: 'Motion graphics & marketing video', // TODO confirm
    summary: 'Promotional motion pieces for casino slot-game products.',
    description:
      'Marketing videos and motion graphics created to launch and promote casino slot-game products, translating in-game art into short, high-energy promotional pieces.',
    contribution: ['Motion design', 'Animation', 'Compositing', 'Edit'],
    tools: ['After Effects', 'Premiere Pro', 'Photoshop'], // TODO confirm
    media: [
      { type: 'vimeo', id: '808620028' },
      { type: 'vimeo', id: '803001663' },
      { type: 'vimeo', id: '948737389' },
    ],
    cover: { vimeoId: '808620028' },
  },
  {
    slug: 'product-demo-animation',
    title: 'Product Demo Animation',
    category: 'motion',
    kind: 'Professional', // TODO confirm (Professional / Freelance / Personal)
    status: 'live',
    year: '',
    role: '3D / motion animation', // TODO confirm
    summary: 'An animated product demonstration.',
    description: 'Product demo animation presenting a product and its features through motion.', // TODO add the brief
    contribution: ['Animation', 'Motion design'],
    tools: [],
    media: [{ type: 'vimeo', id: '1163190229' }],
    cover: { vimeoId: '1163190229' },
  },
  {
    slug: 'vr-demo-project',
    title: 'VR Demo Project',
    category: 'tech',
    kind: 'Experimental', // TODO confirm
    status: 'live',
    year: '',
    role: 'VR design & real-time 3D', // TODO confirm
    summary: 'An immersive VR experience built in real time.',
    description: 'A virtual-reality demo exploring immersive, real-time 3D presentation.', // TODO add details
    contribution: ['Real-time 3D', 'Environment', 'Interaction'],
    tools: ['Unity / Unreal'], // TODO confirm which
    media: [{ type: 'vimeo', id: '948751859' }],
    cover: { vimeoId: '948751859' },
  },
  {
    slug: 'light-and-wonder-media-solutions',
    title: 'Light & Wonder — Casino Media Solutions',
    category: 'art-direction',
    kind: 'Professional',
    status: 'media-pending',
    org: 'Light & Wonder (formerly Scientific Games / Bally Technologies)',
    year: '2019 — 2026',
    role: 'Art Direction · Multimedia Production Manager',
    summary: 'Art direction for casino media solutions, including EBS / Elite Bonus Games experiences.',
    description:
      'Directed creative and multimedia production for casino gaming applications, EBS / Elite Bonus Games and bonus-game experiences. Supervised multidisciplinary game-art and multimedia teams, guided 2D/3D asset creation, animation and UI integration, and ran review cycles through to delivery readiness.',
    contribution: ['Art direction', 'Team supervision', 'Visual reviews', 'UI presentation', 'Production planning', 'Quality & release readiness'],
    tools: ['Photoshop', 'Illustrator', 'After Effects', 'Maya', 'Unity'],
    media: [], // TODO add visuals you are allowed to show publicly
    cover: { image: '' },
  },
  {
    slug: 'bally-slot-game-art',
    title: 'Bally Technologies — International Slot Game Art',
    category: 'gaming',
    kind: 'Professional',
    status: 'media-pending',
    org: 'Bally Technologies',
    year: '2012 — 2019',
    role: 'Graphic Artist → Senior Graphic Artist → Lead Media Technician',
    summary: 'Game art assets, UI and marketing motion for international slot-game projects.',
    description:
      'Produced and reviewed casino visual assets, UI components and multimedia for international slot-game production pipelines, alongside marketing videos and motion graphics. Later led media production across visual assets, audio, animation, UI and integration.',
    contribution: ['Game art assets', 'Slot-game UI', 'Marketing video', 'Motion graphics', 'Integration'],
    tools: ['Photoshop', 'Illustrator', 'After Effects', '3ds Max / Maya'], // TODO confirm
    media: [],
    cover: { image: '' },
  },
  {
    slug: 'image-infotainment-3d',
    title: 'Image Infotainment — 3D Characters & Game Assets',
    category: '3d',
    kind: 'Professional',
    status: 'media-pending',
    org: 'Image Infotainment',
    year: '2010 — 2012',
    role: '3D Artist (3D generalist)',
    summary: 'Where it started: 3D character animation, rigging and game-engine assets.',
    description:
      'Started as a 3D generalist creating 3D character animation, rigging and game-engine assets for 2D/3D game production.',
    contribution: ['Modelling', 'Rigging', 'Character animation', 'Game-engine assets'],
    tools: ['Maya', '3ds Max'], // TODO confirm
    media: [],
    cover: { image: '' },
  },
  // ── Placeholder slots (fill in or delete) ──
  {
    slug: 'branding-placeholder',
    title: 'Brand & Campaign Artwork',
    category: 'branding',
    kind: 'Professional',
    status: 'placeholder',
    role: '', summary: 'Logo, identity, key art and campaign design.', description: '', contribution: [], tools: [], media: [], cover: { image: '' },
  },
  {
    slug: 'game-ui-placeholder',
    title: 'Game UI & Interface Design',
    category: 'uiux',
    kind: 'Professional',
    status: 'placeholder',
    role: '', summary: 'Slot-game UI, bonus screens and app interfaces.', description: '', contribution: [], tools: [], media: [], cover: { image: '' },
  },
  {
    slug: '3d-assets-placeholder',
    title: '3D Asset & Environment Showcase',
    category: '3d',
    kind: 'Personal',
    status: 'placeholder',
    role: '', summary: 'Modelling, sculpting, texturing and lighting turntables.', description: '', contribution: [], tools: [], media: [], cover: { image: '' },
  },
];

/* ─────────────────────────────  ART DIRECTION  ───────────────────────────── */
export const artDirection = {
  intro:
    'Art direction is a promise: that every frame, asset and screen belongs to one idea. I define that idea, build the visual language around it and lead teams to deliver it to production quality.',
  pipeline: [
    { step: 'Brief', text: 'Understand the audience, product and goal. Agree what success looks like.' },
    { step: 'Visual development', text: 'Moodboards, references and style exploration to find the visual idea.' },
    { step: 'Style definition', text: 'Lock palette, lighting, typography and asset rules into a style guide the team can follow.' },
    { step: 'Production', text: 'Assign, guide and unblock artists across 2D, 3D, motion and AI workflows.' },
    { step: 'Creative review', text: 'Structured reviews for consistency, readability and craft, backed by a QA mindset.' },
    { step: 'Delivery', text: 'Integration, final checks and release-ready output on time.' },
  ],
  // Image slots for moodboards / style frames / before-after. Add src paths to fill them.
  boards: [
    { label: 'Moodboard', src: '', alt: '' }, // TODO
    { label: 'Style frame', src: '', alt: '' }, // TODO
    { label: 'Concept → final', src: '', alt: '' }, // TODO
    { label: 'Style guide page', src: '', alt: '' }, // TODO
  ],
  principles: [
    { title: 'One visual idea', text: 'A clear idea that every artist can apply without asking.' },
    { title: 'Consistency at scale', text: 'Style guides and review gates that keep hundreds of assets coherent.' },
    { title: 'Craft + feasibility', text: 'Ambitious visuals that still ship inside engine, budget and deadline.' },
  ],
};

/* ─────────────────────────────  3D & GAMING  ─────────────────────────────
 * models: GLB/GLTF files in /public/assets/models/. They load only when selected.
 * Leave the list empty to show only the built-in procedural material study.
 */
export const gaming = {
  intro:
    'From 3D generalist to game art supervisor: modelling, rigging, slot-game art, UI and real-time production for international casino titles.',
  models: [
    // { title: 'Slot cabinet', src: '/assets/models/slot-cabinet.glb', credit: 'Personal study', scale: 1 },
  ],
  disciplines: [
    { title: 'Modelling & sculpting', tools: 'Maya · Blender · ZBrush', src: '' },
    { title: 'Texturing & materials', tools: 'Substance Painter · Photoshop', src: '' },
    { title: 'Lighting & rendering', tools: 'Maya · Blender · Unreal', src: '' },
    { title: 'Rigging & animation', tools: 'Maya', src: '' },
    { title: 'Casino & slot game art', tools: 'Symbols · backgrounds · bonus screens', src: '' },
    { title: 'Game UI', tools: 'Photoshop · Illustrator · Figma', src: '' },
    { title: 'Real-time production', tools: 'Unity · Unreal Engine · Godot', src: '' },
    { title: 'Technical art', tools: 'Pipelines · integration · optimisation', src: '' },
  ],
};

/* ─────────────────────────────  CAPABILITIES  ───────────────────────────── */
export const capabilities = [
  {
    discipline: 'Creative leadership',
    summary: 'Setting direction and leading teams to it.',
    items: ['Creative & art direction', 'Visual development', 'Team supervision & mentoring', 'Production planning', 'Stakeholder collaboration', 'Creative reviews'],
  },
  {
    discipline: 'AI & generative production',
    summary: 'AI as a production tool, directed with a film eye.',
    items: ['AI filmmaking', 'Text/image/video-to-video', 'Reference-led consistency', 'Creative automation'],
    tools: ['Runway', 'Google Flow', 'Midjourney', 'Luma', 'Pika', 'ElevenLabs', 'Suno'],
  },
  {
    discipline: '3D & real-time',
    summary: 'Assets and worlds built for engines.',
    items: ['Modelling & sculpting', 'Texturing & materials', 'Rigging & animation', 'Real-time visualisation', 'Game-engine integration'],
    tools: ['Blender', 'Maya', 'ZBrush', 'Substance Painter', 'Unity', 'Unreal Engine', 'Godot'],
  },
  {
    discipline: 'Motion, video & post',
    summary: 'Story told in time.',
    items: ['Motion graphics', 'Video editing', 'Compositing', 'Storyboarding', 'Sound & music'],
    tools: ['After Effects', 'Premiere Pro', 'Logic Pro'],
  },
  {
    discipline: 'Design, brand & UI/UX',
    summary: 'Clear hierarchy, strong identity.',
    items: ['Graphic design & branding', 'Marketing creatives', 'UI/UX design', 'Digital prototyping'],
    tools: ['Photoshop', 'Illustrator', 'Figma', 'Adobe XD'],
  },
  {
    discipline: 'Quality & delivery',
    summary: 'Creative that actually ships.',
    items: ['Visual & functional validation', 'Review gates', 'Release readiness', 'Cross-team integration'],
  },
];

/* ─────────────────────────────  EXPERIENCE  ───────────────────────────── */
export const experience = [
  {
    period: '2026 — Present',
    role: 'Art Director & AI Video Producer (Contract)',
    org: 'Pugoo Games · Independent clients',
    track: 'Creative leadership',
    points: [
      'Complete art direction for Pugoo Games: game asset art, marketing videos and AI video production.',
      'AI-assisted marketing films, promotional content and social ads for freelance and advertising clients.',
    ],
  },
  {
    period: '2022 — 2026',
    role: 'Art Direction · Multimedia Production Manager',
    org: 'Light & Wonder',
    track: 'Creative leadership',
    points: [
      'Art direction and multimedia production for casino media solutions, including EBS / Elite Bonus Games.',
      'Worked across game visuals, UI presentation and multimedia integration with product, engineering and art teams.',
      'Added software QA and product-quality leadership to creative delivery.',
    ],
  },
  {
    period: '2019 — 2022',
    role: 'Game Art Supervisor · Associate Manager',
    org: 'Scientific Games / Light & Wonder',
    track: 'Production management',
    points: [
      'Supervised multidisciplinary game-art and multimedia teams across casino, bonus-game, web and mobile products.',
      'Guided 2D/3D asset creation, animation, visual reviews and UI integration.',
    ],
  },
  {
    period: '2016 — 2019',
    role: 'Lead Media Technician',
    org: 'Bally Technologies / Scientific Games',
    track: 'Multimedia production',
    points: ['Led slot-game media production across visual assets, audio, animation, UI and integration.'],
  },
  {
    period: '2012 — 2016',
    role: 'Graphic Artist → Senior Graphic Artist',
    org: 'Bally Technologies',
    track: 'Gaming',
    points: ['Game art assets, UI, marketing videos and motion graphics for international slot-game projects.'],
  },
  {
    period: '2010 — 2012',
    role: '3D Artist (3D Generalist)',
    org: 'Image Infotainment',
    track: '3D & digital art',
    points: ['3D character animation, rigging and game-engine assets. Where the visual journey began.'],
  },
];

export const education = [
  { year: '2015', title: 'MSc Visual Communication', note: 'The master’s that grounded my confidence in visual thinking.' },
  { year: '2009', title: 'PG Diploma, 3D Animation Technology', note: 'ICAT · Image Infotainment, Chennai. The course that opened the creative door.' },
  { year: '2008', title: 'BSc Electronics Media', note: '' },
];

export const highlights = [
  'Industry speaker, Imaginxt Creative Career Connect, Image Creative Education (2025)',
  'AI Unplugged Workshop on Generative & Agentic AI, SinthanAI Academy, IIT Madras Research Park (2025)',
  '14 years on international casino-gaming products at Bally Technologies → Light & Wonder',
];

/* ─────────────────────────────  ABOUT  ───────────────────────────── */
export const about = {
  headline: 'Creativity is where art, technology and human imagination meet.',
  story: [
    'I started as a 3D generalist at Image Infotainment, where a 3D animation course had first opened the creative door for me. A master’s in Visual Communication later gave me the confidence and vocabulary to lead visual thinking.',
    'At Bally Technologies, later Scientific Games and Light & Wonder, I spent fourteen years on international casino games: building game art and marketing motion, then leading media production, supervising game art teams and directing art for casino media solutions.',
    'Today I direct art for Pugoo Games as a contractor and produce AI-assisted films and advertising, combining traditional craft with new tools.',
  ],
  pillars: [
    { title: 'Vision', text: 'Start with one idea strong enough to guide every decision.' },
    { title: 'Storytelling', text: 'Every frame, symbol and screen should move a story forward.' },
    { title: 'Technology', text: 'Engines, pipelines and AI are instruments; taste decides how to play them.' },
    { title: 'Production excellence', text: 'Beautiful is not done until it is consistent, integrated and shipped.' },
    { title: 'Collaboration', text: 'Great work comes from teams who understand the why, not just the what.' },
    { title: 'Craft × AI', text: 'Traditional skills set the bar; AI tools help reach it faster.' },
  ],
};


/* ─────────────────────────────  SIDEBAR PORTFOLIO (main page, index.html)  ─────────────────────────────
 * The main page is a clean sidebar layout tuned for recruiters (e.g. BCG Senior Creative).
 * The 3D experience stays available at /immersive.html.
 */
export const folio = {
  title: 'Elamaran Sugumar — Senior Creative · AI Video & Multimedia Production',
  greeting: 'Hi there! I’m',
  firstName: 'Elamaran',
  lastName: 'Sugumar',
  role: 'Senior Creative · AI Video & Multimedia Production',
  // Rotating line in the hero
  rotating: ['AI films & advertising', 'Art direction', 'Motion graphics', 'Game art & 3D', 'Creative technology'],
  intro:
    '15+ years turning briefs into films, motion and visual systems, from international casino games at Bally / Light & Wonder to AI-generated campaigns today.',
  aboutLead:
    'I’m Elamaran Sugumar, a senior creative who directs and makes. I take work from brief and concept through visual development, production, review and delivery.',
  aboutBody: [
    'My career started as a 3D generalist at Image Infotainment and grew through fourteen years at Bally Technologies, Scientific Games and Light & Wonder: game art, marketing motion, media production, game art supervision and art direction for casino media solutions.',
    'Today I direct art for Pugoo Games as a contractor and produce AI-assisted films and advertising for clients. Traditional craft sets the bar; generative tools help me reach it faster and explore more directions.',
  ],
  stats: [
    { value: 15, suffix: '+', label: 'Years experience' },
    { value: 14, suffix: '', label: 'Years in casino gaming' },
    { value: 6, suffix: '', label: 'Career roles, 3D artist → art direction' },
    { value: 11, suffix: '', label: 'Films & motion pieces online' },
  ],
  services: [
    { icon: 'film', title: 'AI video production', text: 'Concept, script, storyboard, generation, edit and sound for ads, promos and short films.' },
    { icon: 'motion', title: 'Motion & multimedia', text: 'Motion graphics, compositing and product animation for marketing and launches.' },
    { icon: 'eye', title: 'Art direction', text: 'Visual language, style guides and creative reviews that keep teams consistent.' },
    { icon: 'cube', title: 'Game art & 3D', text: 'Slot-game art, UI, 3D assets and real-time production in Unity and Unreal.' },
  ],
  process: [
    { tc: '00:00', step: 'Brief', track: 'V2', text: 'Audience, message, format and success measures agreed with stakeholders.' },
    { tc: '00:08', step: 'Concept', track: 'V2', text: 'Script direction, storyboard, shot list and visual treatment.' },
    { tc: '00:16', step: 'Generate', track: 'V1', text: 'Reference-led AI generation with subject, style and environment consistency.' },
    { tc: '00:24', step: 'Edit & finish', track: 'V1', text: 'Edit, motion design, compositing, colour, voice and music.' },
    { tc: '00:32', step: 'Review & QA', track: 'A1', text: 'Checks for artefacts, continuity, brand fit and platform specs.' },
    { tc: '00:40', step: 'Deliver', track: 'A1', text: 'Final masters and cut-downs for every channel, on time.' },
  ],
  // Real recommendations only (e.g. from LinkedIn). Empty = section hidden
  // (or a placeholder card while showPlaceholders is true).
  testimonials: [
    // { quote: '…', name: 'Name', role: 'Title, Company' },
  ],
};


/* ─────────────────────────────  AI LAB (ai-lab.html)  ─────────────────────────────
 * Your own AI products. Screenshots live in public/assets/img/lab/ (.jpg + .webp).
 */
export const aiLab = {
  title: 'AI Lab — Elamaran Sugumar',
  kicker: 'AI Lab',
  headline: 'Products I designed, built and host myself',
  intro:
    'Beyond AI films, I design and ship working AI products. They run open-source models on my own server, use human-in-the-loop by design, and get the same art direction I give a game or a campaign. Both demos below are live; open them and try them.',
  stats: [
    { value: '2', label: 'Live AI products' },
    { value: '6', label: 'AI agents in the CRM' },
    { value: 'Qwen3 4B', label: 'Open-source model, self-hosted' },
    { value: '100%', label: 'AI actions need human confirmation' },
  ],
  products: [
    {
      id: 'elaw-ai',
      name: 'ELAW AI',
      tagline: 'Free, open-source AI on my own server',
      status: 'Live',
      url: 'https://ai.elawmaran.tech',
      urlLabel: 'ai.elawmaran.tech',
      accent: '#7c4dff',
      intro:
        'A personal AI platform that runs the open-source Qwen3 4B model through Ollama on my own CPU-only server, with no paid AI APIs. It shows how I turn a model into a product people can use: clear UX, fair-use limits and tools built for creative and production work.',
      shots: [
        { src: '/assets/img/lab/elaw-ai-prompt-builder', label: 'Prompt Builder result' },
        { src: '/assets/img/lab/elaw-ai-home', label: 'Home' },
      ],
      features: [
        { title: 'Prompt Builder', text: 'Type a rough idea in plain English. It detects the task (image, video, code, writing…), scores prompt readiness, suggests what to add, and outputs universal, structured, image and JSON prompts. No account needed.' },
        { title: 'Refine in one click', text: 'Improve, Make Detailed, Make Concise and Regenerate, plus copy-ready prompt or JSON.' },
        { title: 'StoryForge (beta)', text: 'Write stories, novels and screenplays in Tamil by typing in English letters. Works on phone, iPad and computer.' },
        { title: 'Private AI chat', text: 'Chat with the self-hosted model through a simple email-and-password account, with no SMS or paid sign-in service.' },
        { title: 'Fair-use by design', text: 'Guests get 5 builds a day and free accounts 20, which keeps a free server fair for everyone.' },
      ],
      roadmap: ['Game QA Creator', 'Creative AI'],
      stack: ['Qwen3 4B (open source)', 'Ollama', 'Self-hosted CPU server', 'Python web app'],
      role: 'Concept, UX/UI design, prompt engineering, build and hosting',
    },
    {
      id: 'travel-crm',
      name: 'AI-native Travel CRM',
      tagline: 'AI operations for travel agencies',
      status: 'Live · Recruiter demo',
      url: 'https://crm.elawmaran.tech',
      urlLabel: 'crm.elawmaran.tech',
      accent: '#2f5bd8',
      intro:
        'A complete CRM for travel agents (leads, clients, trips, payments and proposals) with an AI operations layer that reads the data each day and recommends the next move. It includes a one-click Recruiter Demo with a fully populated workspace of synthetic data.',
      shots: [
        { src: '/assets/img/lab/crm-command-center', label: 'Command Center' },
        { src: '/assets/img/lab/crm-ai-agents', label: 'AI Agent Workforce' },
        { src: '/assets/img/lab/crm-login', label: 'Recruiter demo login' },
      ],
      features: [
        { title: 'AI operations briefing', text: 'A daily, prioritised list of what needs attention (expiring passports, overdue deposits, hot leads), each with an AI recommendation and one-click task.' },
        { title: 'AI agent workforce', text: 'Six specialised agents: Lead scoring, Proposal builder (local LLM), Follow-up drafts, Payment tracking, Document checks (6-month passport rule, visas, insurance) and Analytics.' },
        { title: 'AI insights', text: 'Plain-English insights calculated from live CRM records: pipeline concentration, follow-ups due, cash due this week, conversion rate.' },
        { title: 'Ask ELAW assistant', text: 'A built-in assistant (⌘K) that answers questions about the business data.' },
        { title: 'Human in the loop', text: 'Agents run on request and every action needs confirmation. The modular architecture is ready for n8n, CrewAI, Python workers and RAG.' },
      ],
      roadmap: [],
      stack: ['Qwen3 4B instruct (local)', 'Rules engines', 'Agent architecture', 'Dashboard UI'],
      role: 'Product concept, UX/UI design, AI workflow design, build and hosting',
      demoNote: 'Click “Try Live Demo” on the sign-in page. No sign-up needed.',
    },
  ],
  inDevelopment: [
    { name: 'AI Content Studio', text: 'A YouTube content pipeline: idea → script → AI music → AI video → assembly → thumbnail → metadata → human review → publish. Nothing goes out without approval.', tags: ['Local open-source models', 'Remotion', 'Human approval'] },
    { name: 'ReelStudio', text: 'Drop a talking-head video into a folder and it produces an edited reel with animated motion-graphics, captions and pacing.', tags: ['Automation', 'Motion graphics', 'Captions'] },
  ],
  principles: [
    { title: 'Open & self-hosted', text: 'Open-source models on my own hardware. Private, low-cost and under control.' },
    { title: 'Human in the loop', text: 'AI recommends; people approve. Every action is reviewable.' },
    { title: 'Designed, not bolted on', text: 'AI features get real UX and art direction, not just a chat box.' },
    { title: 'Built to ship', text: 'Live URLs, fair-use limits and demo data, ready for real users.' },
  ],
};

/* Casino Product Demos section (main page). Videos with section: 'casino' appear here. */
export const casinoDemos = {
  title: 'Casino Product Demos',
  intro:
    'Product demos, launch promos and marketing concepts for casino gaming, built in After Effects. This is motion-graphics craft, separate from my AI film work.',
  tags: ['After Effects', 'Motion graphics', 'Product demos', 'Launch promos', 'VR'],
};
