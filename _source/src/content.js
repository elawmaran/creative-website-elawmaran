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
  // Turn a section back on by removing it from this list.
  hiddenSections: ['projects', 'process'],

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
  casinoart: 'Casino Game Visuals',
  art3d: '3D Game Art · Maya, ZBrush, Substance Painter',
};

export const showreel = {
  // Change vimeoId to a dedicated reel whenever you have one.
  provider: 'vimeo',
  vimeoId: '1237524947',
  title: 'Showreel',
  caption: 'Perfumes Noir · AI commercial · 0:27',
  role: "Creative direction \u00b7 AI video \u00b7 Edit", about: "AI-generated luxury perfume commercial for ELAW Perfumes Noir, directed from concept to final cut. My showreel opener.",
  thumb: 'https://i.vimeocdn.com/video/2214330848-5312b28f6423ac3c17b8e11ace2d61e632d2afeb2f96acb7694e15d9e0c2739b-d_1280',
};

export const videos = [
  { id: 'ai-01', hideInGrid: true /* shown as the showreel */, provider: 'vimeo', vimeoId: '1237524947', title: 'Perfumes Noir — AI Commercial', duration: 27, thumb: 'https://i.vimeocdn.com/video/2214330848-5312b28f6423ac3c17b8e11ace2d61e632d2afeb2f96acb7694e15d9e0c2739b-d_960', category: 'ai', note: 'AI video production', role: "Creative direction · AI video · Edit", about: "AI-generated luxury perfume commercial for ELAW Perfumes Noir, directed from concept to final cut. My showreel opener." },
  { id: 'ai-05', provider: 'vimeo', vimeoId: '1253230517', title: 'ELAW Sunscreen — Own Your Sunshine', duration: 20, thumb: 'https://i.vimeocdn.com/video/2234597175-733a3e38fa86f45f2d244783f6cf6bb459e84d55ba461848030f19fa518f55d8-d_960', category: 'ai', note: 'AI beauty & skincare commercial' , role: "Creative direction · Concept · Storyboard · AI video · Edit", about: "Concept commercial for a fictional skincare brand: AI-directed story, consistent characters and cinematic shots generated with Google Flow, plus voiceover and edit." },
  { id: 'ai-06', provider: 'vimeo', vimeoId: '1253258799', title: 'Sugan Eye Hospital — Healthcare Ad (freelance)', duration: 30, thumb: 'https://i.vimeocdn.com/video/2234632195-7bd57c78aa7f5443e53921daff4c5410f00aa6bb3c8c45eb56ab4f840984f291-d_960', category: 'ai', note: 'AI healthcare commercial · freelance, via sub-contract' , role: "AI video production · Freelance", about: "Cinematic healthcare ad for SUGAN Eye Hospital: an elderly man’s journey from blurred vision to renewed confidence, ending with the hospital team’s message of trust and care." },
  { id: 'ai-02', provider: 'vimeo', vimeoId: '1222908196', title: 'Mango — AI Commercial', duration: 10, thumb: 'https://i.vimeocdn.com/video/2234611806-cccdb2a079e83ee0b2975564b6daf15020d7074de0ab6339df62344cd0831a59-d_960', category: 'ai', note: 'AI video production', role: "Creative direction · AI video · Edit", about: "AI-generated product commercial for ELAW Mango: short, bright and built around the product shot." },
  { id: 'ai-03', provider: 'vimeo', vimeoId: '1222908143', title: 'Coffee — AI Commercial', duration: 22, thumb: 'https://i.vimeocdn.com/video/2195992115-c30c5643920f536d5e6091799c7b3aab52a0671d7e7e3ffb52a914ca78253a83-d_960', category: 'ai', note: 'AI video production', role: "Creative direction · AI video · Edit", about: "AI-generated product commercial for ELAW Coffee, from concept and shot design to final edit." },
  { id: 'ai-04', provider: 'vimeo', vimeoId: '1222806571', title: 'Eniyan Sweets — AI Advertisement (freelance)', duration: 8, thumb: 'https://i.vimeocdn.com/video/2195856430-4310debf0f16c5c40596da13b66b0d1c3e125465df5f489b30e692d57f7585e0-d_960', category: 'ai', note: 'AI commercial', role: "AI video production · Edit · Freelance client", about: "Short AI-generated advertisement for Eniyan Sweets, a freelance client project." },
  { id: 'prod-01', provider: 'vimeo', vimeoId: '1163190229', title: 'BETSY — Multiplatform Casino Betting Experience', duration: 29, thumb: 'https://i.vimeocdn.com/video/2234394242-48eef73a5c2bd74550e017e276c9410d29715a886392dcd7afae0288f43f5756-d_960', category: 'product', note: 'Product demo animation' , role: "Creative visual production · Motion graphics · AI-assisted visuals", about: "Marketing demo for BETSY, a multiplatform betting concept that connects mobile play with the casino floor. Visual sequences and motion graphics in After Effects, with AI-generated supporting visuals." },
  { id: 'casino-04', section: 'casino', provider: 'vimeo', vimeoId: '1170234864', title: 'Casino Games Visual Demo', duration: 117, thumb: 'https://i.vimeocdn.com/video/2234611506-c54e1b683f7582b55b0e8113af9c915245dbbc3732bb4544ea35b669b8b80b52-d_960', category: 'casinoart', note: 'Casino game visuals', role: "Visuals · Deliverables · Casino systems coordination", about: "A showcase of casino game visuals: characters, symbols and game screens. I created visuals and deliverables, and coordinated with the casino systems team." },
  { id: 'vr-01', section: 'casino', provider: 'vimeo', vimeoId: '948751859', title: 'VR Casino — Immersive Gaming MVP', duration: 491, thumb: 'https://i.vimeocdn.com/video/2235380139-e6288a79544b450aa43d45183426ebafa9930b3382ace20d40b3c72274436926-d_960', category: 'immersive', note: 'VR project' , role: "3D production · Visual direction · Unity integration · Project management", about: "A working VR casino MVP built with the Unity and casino-systems teams. I created the 3D assets in Blender, set the visual direction, used Adobe Firefly for AI-assisted textures, coordinated the team and demoed it to clients on Meta Quest 3." },
  { id: 'casino-01', section: 'casino', provider: 'vimeo', vimeoId: '808620028', title: 'BingeBash — Final Promo', duration: 124, thumb: 'https://i.vimeocdn.com/video/2235369821-51bad35117851330c6bdd0de18bb7aa58294ddc35984ebe3afe450a3458bf20a-d_960', category: 'casino', note: 'Casino marketing motion graphics' , role: "Creative visual production · Motion graphics · Concept presentation", about: "Marketing demo for BingeBash!, a social-gaming concept that links mobile play with the casino floor to bring younger patrons in. I created the full visual presentation and motion graphics in After Effects for the customer pitch." },
  { id: 'casino-03', section: 'casino', provider: 'vimeo', vimeoId: '948737389', title: 'VR Casino — Immersive Next-Gen Gaming Experience', duration: 137, thumb: 'https://i.vimeocdn.com/video/2235375133-ac7a2424cd5da17b3f1d2d81cd79f404d3177d2e1f565bb9f2670485eb01234e-d_960', category: 'immersive', note: 'VR casino experience' , role: "Concept development · 3D visualisation · Motion graphics · VR demo", about: "Concept film for a next-generation VR casino. I built the 3D visuals and motion graphics, produced the demo film and showed the prototype to clients on Oculus Quest 3." },
  { id: 'art3d-01', section: 'casino', provider: 'vimeo', vimeoId: '816848550', title: 'Game Visual 3D Assets', duration: 64, thumb: 'https://i.vimeocdn.com/video/1654100158-b3f822bd4bbd946c4b601d0f35ed94c545e7dc7587c5c2348485d956f3f13797-d_960', category: 'art3d', note: '3D game art assets', role: "3D modelling · Sculpting · Texturing", about: "3D game characters and assets, modelled, sculpted and textured in Maya, ZBrush and Substance Painter." },
  { id: 'art3d-03', section: 'casino', provider: 'vimeo', vimeoId: '1136021305', title: 'Tale of Fortune — Slot Game Art Assets', duration: 27, thumb: 'https://i.vimeocdn.com/video/2081558961-0d12768056adf8766b12e60e439f5f88099fdd0c6293be730f79e90116f679f1-d_960', category: 'art3d', note: 'Slot game art assets', role: "Slot game art · 3D assets", about: "Slot-game art assets for Tale of Fortune, built in Maya, ZBrush and Substance Painter." },
  { id: 'art3d-02', section: 'casino', provider: 'vimeo', vimeoId: '1222803387', title: 'Sci-fi Power Generator — 3D Asset Turntable', duration: 19, thumb: 'https://i.vimeocdn.com/video/2195852473-608ab4d30e4a044abb2edc9c11cc203c5eb75009216e86f1a4b1208a2d9fbd97-d_960', category: 'art3d', note: '3D asset turntable', role: "3D modelling · Sculpting · Texturing", about: "A sci-fi power generator asset shown as a 360° turntable, made in Maya, ZBrush and Substance Painter." },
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
    tools: ['ChatGPT', 'Claude', 'Midjourney', 'Higgsfield', 'Runway', 'Veo', 'ElevenLabs', 'HeyGen', 'Premiere Pro', 'After Effects'],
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
    role: 'Art Direction · Quality Leadership · Creative Direction',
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
    tools: ['ChatGPT', 'Claude', 'Gemini', 'Midjourney', 'Adobe Firefly', 'Higgsfield', 'Runway', 'Veo', 'ElevenLabs', 'HeyGen'],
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
    role: 'Art & Creative Direction · Game Art · AI Video Production (Contract)',
    org: 'Pugoo Games · Independent clients',
    track: 'Creative leadership',
    points: [
      'Art and creative direction: set the visual direction for Pugoo Games titles and marketing, and review every deliverable for quality and consistency.',
      '2D and 3D game art production: game assets built to the studio’s style and ready for integration.',
      'Marketing and AI video production: promos and campaign videos for Pugoo Games, using motion design and AI video pipelines.',
      'AI-assisted marketing films and social ads for freelance and advertising clients.',
    ],
  },
  {
    period: '2022 — 2026',
    role: 'Art Direction · Quality Leadership · Creative Direction',
    org: 'Light & Wonder',
    track: 'Creative leadership',
    points: [
      'Art direction and supervision: led game-art and multimedia artists, set visual standards and ran reviews from concept to delivery.',
      'Quality leadership: brought QA into creative delivery, with test strategy, regression and release-readiness calls for EBS game applications.',
      'Creative direction for casino media solutions, including EBS / Elite Bonus Games visuals and customer-facing video.',
      'Worked across product, engineering and art teams on game visuals, UI presentation and multimedia integration.',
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
  title: 'Elamaran Sugumar — Creative Director · Games · AI Video & Multimedia Production',
  greeting: 'Hi there! I’m',
  firstName: 'Elamaran',
  lastName: 'Sugumar',
  role: 'Creative Director · Games · AI Video & Multimedia',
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
  title: 'Casino Product Demos & 3D Game Art',
  intro:
    'Product demos, launch promos and marketing concepts for casino gaming, built in After Effects, plus 3D game art assets modelled in Maya, sculpted in ZBrush and textured in Substance Painter. This is hands-on craft, separate from my AI film work.',
  tags: ['After Effects', 'Motion graphics', 'Product demos', 'Launch promos', 'VR', 'Maya', 'ZBrush', 'Substance Painter'],
};

/* ─────────────────────────────  CASE STUDIES (case-studies.html + home teaser)  ─────────────────────────────
 * Format hiring managers expect: impact first, clear "I owned", challenge, approach, people, tools.
 * No invented numbers: impact is written as direction and scope.
 */
export const caseStudies = {
  title: 'Case Studies — Elamaran Sugumar',
  headline: 'Problems I solved, teams I led',
  intro:
    'Fourteen years on international casino products taught me one thing: great visuals only matter if they ship correctly, on time and for the client in front of you. These case studies show how I combine art direction (my major) with quality management (my second strength) to solve real production problems.',
  roleLine: 'Art direction first · Quality management second · People always',
  studies: [
    {
      id: 'ebs',
      flagship: true,
      kicker: 'Flagship product · Light & Wonder',
      title: 'EBS — Elite Bonusing Suite',
      oneLiner: 'Art, visuals, QA and customer-facing video for Light & Wonder’s casino bonusing software, delivered to operators in the USA and South Africa.',
      period: '2019 — 2026',
      what:
        'EBS (Elite Bonusing Suite) is Light & Wonder’s casino bonusing software. It surprises players with bonuses, free play and rewards right on the slot-machine screen (iVIEW) without stopping their game, using the casino’s slot data (SDS) and player-loyalty data (CMP).',
      impact: [
        'Bonus-game art and visuals that ran on live casino floors for international operators',
        'Release-ready EBS game applications through structured QA and clear Go / No-Go calls',
        'Customer-facing visual and AI video support, including G2E (Global Gaming Expo) game-show experiences',
      ],
      challenge:
        'Bonus games had to look exciting, match each casino’s brand, and work flawlessly across machines, screens and casino data systems. A single visual or integration error reaches real players on a live floor.',
      owned: [
        'Art and visuals for EBS bonus-game production (my major)',
        'QA for EBS game applications: test strategy, regression and release readiness (my second strength)',
        'Customer visual support and AI-assisted video production for client presentations',
        'Visual and video experiences for G2E trade-show demonstrations',
      ],
      approach: [
        'Used my art background to review visuals the way a player sees them, not only against a test case',
        'Set review gates so art, UI and integration issues were caught before release, not on the floor',
        'Brought design, development, product and art into early requirement reviews (shift-left)',
        'Turned complex bonusing flows into clear visuals and videos customers could understand',
      ],
      people: 'Worked across art, product, engineering and customer teams in India and the USA; mentored QA and art team members on standards and review practice.',
      tools: ['Photoshop', 'After Effects', 'Premiere Pro', 'Jira', 'QTest', 'Python', 'Playwright', 'Cypress', 'AI video tools'],
      media: [],
      link: { href: 'https://qa.elawmaran.tech/#ebs', label: 'See the EBS QA walkthrough' },
    },
    {
      id: 'slot-art-qa',
      kicker: 'Art direction + quality · Casino slot games',
      title: 'Slot-game art direction with built-in quality',
      oneLiner: 'Set up 2D and 3D asset pipelines and visual direction for client-centric casino games, and closed the gap between “looks right” and “works right”.',
      period: '2012 — 2022',
      impact: [
        'Consistent, client-specific visual direction across slot and bonus-game titles',
        'Fewer late art and integration surprises, because quality checks sat inside the art pipeline',
        'Teams that knew exactly what “done” looked like, from asset spec to final build',
      ],
      challenge:
        'Each casino client wanted its own look, but every title had to meet strict technical, platform and regulatory requirements. Art and QA often worked in separate silos, so problems surfaced late and cost rework.',
      owned: [
        'Visual direction for client-centric slot and bonus-game art',
        'Setting up 2D and 3D asset-creation pipelines: specs, naming, formats and hand-offs',
        'Visual reviews and quality gates from concept to integrated build',
        'Supervising multidisciplinary game-art and multimedia teams',
      ],
      approach: [
        'Wrote clear asset specs and style references so every artist built to the same standard',
        'Put review checkpoints at concept, asset, animation and integration stages',
        'Used QA thinking (defect tracking, regression, evidence) on visual problems, not only software',
        'Balanced client wishes against platform limits and deadlines, and explained the trade-offs',
      ],
      people: 'Allocated tasks, set priorities and ran review cycles for art and multimedia teams; coached artists to self-check against the spec before hand-off.',
      tools: ['Photoshop', 'Illustrator', 'Maya', 'ZBrush', 'Substance Painter', '3ds Max', 'After Effects', 'Unity', 'Jira'],
      media: [{ type: 'vimeo', id: '1170234864' }, { type: 'vimeo', id: '1136021305' }, { type: 'vimeo', id: '816848550' }, { type: 'vimeo', id: '1222803387' }],
    },
    {
      id: 'marketing-demos',
      kicker: 'Marketing & client demos · Motion graphics',
      title: 'Marketing visuals and client demo films',
      oneLiner: 'Product demos, launch promos and teasers that helped sales and customers understand casino products at a glance.',
      period: '2012 — 2026',
      impact: [
        'Launch promos and teasers for casino products, such as the BingeBash patron engagement program',
        'Client demo films that explain complex products in seconds',
        'A reusable motion toolkit that sped up each new promo',
      ],
      challenge:
        'Casino products are complex and fast-moving. Sales and customers needed short, high-energy visuals that showed the product clearly, often on tight launch and trade-show deadlines.',
      owned: [
        'Concept, storyboard and motion design for marketing and demo videos',
        '3D titles, logo reveals, light and energy effects, and compositing',
        'Edit, sound and final delivery for screens, trade shows and online',
      ],
      approach: [
        'Started from the one message each video had to land, then designed motion around it',
        'Built 3D product and logo shots with Element 3D, and energy and light effects with Saber and Optical Flares',
        'Kept templates and presets so later promos reused proven looks',
      ],
      people: 'Worked with marketing, product and sales teams to agree the message, timings and review rounds.',
      tools: ['After Effects', 'Premiere Pro', 'Element 3D', 'Saber', 'Optical Flares', 'Video Copilot plug-ins', 'Photoshop', 'Illustrator'],
      media: [{ type: 'vimeo', id: '808620028' }],
    },
    {
      id: 'ai-pipeline',
      kicker: 'AI-first production · Today',
      title: 'An AI-centric pipeline for art and video',
      oneLiner: 'Designing a production pipeline where AI speeds up concept, asset and video work, while human art direction keeps quality and brand consistency.',
      period: '2024 — Present',
      impact: [
        'AI commercials from brief to final cut: ELAW Sunscreen, Perfumes Noir, Sugan Eye Hospital and more',
        'Faster exploration: many visual directions tested before one is chosen',
        'A repeatable pipeline now used for Pugoo Games art and marketing',
      ],
      challenge:
        'AI tools are powerful but inconsistent: characters drift, styles change between shots and results can look generic. Studios need AI speed without losing art direction or quality.',
      owned: [
        'End-to-end AI pipeline design: ideation, scripting, image, video, voice, music and edit',
        'Art direction and consistency rules for characters, products and environments',
        'Quality review of every AI output for artefacts, continuity and brand fit',
      ],
      approach: [
        'Research and write with Claude, ChatGPT, Gemini, Perplexity and NotebookLM: concepts, scripts, shot lists and prompts',
        'Generate key frames and assets with Midjourney, Adobe Firefly and Higgsfield, guided by reference images',
        'Animate with Veo, Runway and Higgsfield; voice and avatars with ElevenLabs and HeyGen',
        'Finish in Premiere Pro and After Effects; check every shot like a QA pass before delivery',
        'Automate repeat steps with n8n and Zapier, and build tools with Claude Code, Cursor and GitHub Copilot',
      ],
      people: 'Direct art and AI video production for Pugoo Games as a contractor, and share practical AI workflows with students and teams through workshops.',
      toolGroups: [
        { label: 'Research & writing', items: ['ChatGPT', 'Claude', 'Google Gemini', 'Perplexity', 'NotebookLM'] },
        { label: 'Image & video', items: ['Midjourney', 'Adobe Firefly', 'Higgsfield', 'Runway', 'Veo', 'ElevenLabs', 'HeyGen'] },
        { label: 'Code & build', items: ['Claude Code', 'Cursor', 'GitHub Copilot'] },
        { label: 'Automation & agents', items: ['n8n', 'Zapier', 'Microsoft Copilot', 'LangGraph'] },
        { label: 'Finishing', items: ['Premiere Pro', 'After Effects'] },
      ],
      tools: [],
      media: [{ type: 'vimeo', id: '1253230517' }, { type: 'vimeo', id: '1253258799' }],
    },
  ],
};

/* 14 years, one company group. Logos: drop official files in public/assets/img/logos/ and set `logo` to show them. */
export const companies = [
  {
    name: 'Bally Technologies',
    years: '2012 — 2016',
    logo: '/assets/img/logos/bally.webp',
    roles: 'Graphic Artist → Senior Graphic Artist',
    visuals: 'Game art, UI and marketing motion for international slot-game projects.',
    people: 'Grew from artist to trusted reviewer of team assets; performed on stage at Bally Day.',
  },
  {
    name: 'Scientific Games',
    years: '2016 — 2019',
    logo: '/assets/img/logos/scientific-games.webp',
    roles: 'Lead Media Technician (Lead Media Tech QA I & II)',
    visuals: 'Led slot-game media production: visual assets, audio, animation, UI and integration checks.',
    people: 'First lead role: coordinated media work and quality checks across artists and engineers.',
  },
  {
    name: 'Light & Wonder',
    years: '2019 — 2026',
    logo: '/assets/img/logos/light-and-wonder.webp',
    roles: 'Supervisor, Game Art & QA → Associate Manager → Art & QA lead on EBS',
    visuals: 'Bonus-game art, multimedia and QA for EBS, the flagship bonusing suite, plus customer and G2E visuals.',
    people: 'Supervised multidisciplinary art and QA teams, ran reviews, mentored juniors and made release calls.',
  },
];

export const clients = {
  note: 'International casino operators I supported through slot, bonusing and EBS projects. Names shown for experience context only; no endorsement implied.',
  list: [
    { name: 'Caesars Entertainment', region: 'USA' },
    { name: 'Sun International', region: 'South Africa' },
    { name: 'Parx Casino', region: 'Pennsylvania, USA' },
    { name: 'Golden Nugget', region: 'USA' },
    { name: 'Sahara Las Vegas', region: 'Nevada, USA' },
    { name: 'Chickasaw', region: 'Oklahoma, USA' },
    { name: 'Marnell Gaming', region: 'Nevada, USA' },
    { name: 'Casino Miami', region: 'Florida, USA' },
    { name: 'Miami Valley Gaming', region: 'Ohio, USA' },
    { name: 'Kansas Crossing Casino', region: 'Kansas, USA' },
  ],
};

/* Beyond work: speaking, learning, music (main page) */
export const beyond = {
  speaking: {
    title: 'Chief guest & industry speaker',
    event: 'Imaginxt — Creative Career Connect · Image Creative Education, Puducherry · 2025',
    text: 'Invited as chief guest to open the event and lead a practical workshop for animation and VFX students on how the industry now works with 3D, AI and filmmaking. My way of giving back: real pipelines, honest career advice and hands-on examples.',
    topics: ['All we need is a story', 'The 3D production pipeline', 'AI in filmmaking', 'Careers in games & animation'],
    photos: [
      { src: '/assets/img/life/speak-hall', alt: 'Packed hall of students during Elamaran’s workshop', pos: '50% 40%', caption: 'A full hall of animation & VFX students' },
      { src: '/assets/img/life/speak-honour', alt: 'Elamaran being honoured on stage as chief guest', pos: '62% 35%', caption: 'Honoured as chief guest' },
      { src: '/assets/img/life/speak-story', alt: 'Elamaran presenting “All we need is a story”', pos: '68% 40%', caption: '“All we need is a story”' },
      { src: '/assets/img/life/speak-pipeline', alt: 'Elamaran presenting the 3D production pipeline', pos: '70% 45%', caption: 'Walking through the 3D pipeline' },
      { src: '/assets/img/life/speak-lamp', alt: 'Elamaran lighting the ceremonial lamp to open the event', pos: '40% 35%', caption: 'Opening the event' },
      { src: '/assets/img/life/speak-podium', alt: 'Elamaran speaking at the podium', pos: '50% 30%', caption: 'Keynote at the podium' },
    ],
  },
  learning: [
    {
      kind: 'Certificate of participation · IIT Madras Research Park',
      title: 'AI for Movie Making',
      org: 'SinthanAI Academy × Mechanica ’25, IIT Madras · IIT Madras Research Park',
      date: '12–13 July 2025 · 2-day offline workshop',
      img: '/assets/img/life/cert-iit', alt: 'Certificate of participation, AI for Movie Making, IIT Madras Research Park',
      photos: [
        { src: '/assets/img/life/iit-award', alt: 'Elamaran receiving his certificate', pos: '45% 35%' },
        { src: '/assets/img/life/iit-group', alt: 'Workshop group photo at IIT Madras Research Park', pos: '50% 50%' },
      ],
    },
    {
      kind: 'Certificate of completion · 21Draw',
      title: 'Learn Anatomy in 21 Days',
      org: '21Draw · online art course',
      date: 'Completed 4 Oct 2025 · 9 hours',
      w: 1600, h: 1248, img: '/assets/img/life/cert-21draw', alt: '21Draw certificate of completion, Learn Anatomy in 21 Days',
      photos: [],
    },
  ],
  music: {
    title: 'Off the clock: guitarist',
    text: 'Music is how I reset. I play guitar for myself and the people I love, and I have performed on stage at company celebrations across my years at Bally and Scientific Games. The same things make a good band and a good team: listen, keep time, and make the others sound great.',
    photos: [
      { src: '/assets/img/life/music-bollywood', alt: 'Elamaran playing guitar on stage at a company Bollywood night', pos: '30% 50%', caption: 'Company night on stage' },
      { src: '/assets/img/life/music-bally', alt: 'Elamaran performing guitar at Bally Day 2012', pos: '45% 45%', caption: 'Bally Day' },
      { src: '/assets/img/life/music-sgday', alt: 'Elamaran performing guitar at SG Day', pos: '30% 50%', caption: 'SG Day' },
    ],
  },
};
