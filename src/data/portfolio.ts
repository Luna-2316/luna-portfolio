/**
 * LUNA® — personal portfolio content.
 * Only user-confirmed facts are included. Update this file to change portfolio content.
 */
export type Palette = { from: string; via: string; to: string; accent: string };
export const profile = {
  fullName: 'Junaid Shaik',
  displayName: 'Junaid Shaik',
  firstName: 'JUNAID',
  seriesTag: 'THE SERIES',
  originalLabel: 'A LUNA® ORIGINAL',
  role: 'CSE Student · Designer · Builder',
  tagline: ['CSE Student', 'Design & Technology', 'LUNA Studio'],
  intro: 'A Computer Science and Engineering student exploring the space between design, software and ideas. I create visual identities, experiment with technology, and turn curiosity into projects — one build at a time.',
  location: 'Andhra Pradesh, India',
  email: '',
  links: { linkedin: '', github: '' },
  resumePdf: '',
  portrait: {
    src: '/assets/portrait-720.webp',
    srcSet: '/assets/portrait-420.webp 420w, /assets/portrait-720.webp 720w, /assets/portrait-1100.webp 1100w',
    alt: 'Junaid Shaik — portrait',
  },
  interests: ['Creative technology', 'AI applications', 'Product building', 'Visual storytelling'],
};
export const education = [{
  school: 'Bapatla Engineering College',
  place: 'Bapatla, Andhra Pradesh',
  degree: 'B.Tech — Computer Science and Engineering',
  period: 'Current',
  score: 'CGPA 8.12',
}];
export const experience: { company: string; role: string; place: string; period: string; points: string[] }[] = [];
export type Metric = { value: string; label: string };
export type Project = {
  id: string; title: string; year: string; genre: string; logline: string; stack: string[];
  build: string[]; features: string[]; metrics: Metric[]; github?: string; palette: Palette;
  motif: 'shield' | 'flow' | 'tenants';
};
const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };
export const projects: Project[] = [
  {
    id: 'seven-eleven', title: '7 ELEVEN FITNESS STUDIO', year: '2026',
    genre: 'Product Design • SaaS • Web Application',
    logline: 'A gym-management platform concept being developed around clear owner and member experiences.',
    stack: ['React', 'Web App', 'Database Design', 'Payments'],
    build: ['Designed the Phase 1 product direction for a gym-management platform with separate owner and member areas.', 'Defined membership and payment workflows, including an append-only payment ledger and derived balances.'],
    features: ['Owner and member areas', 'Membership and rate-card workflows', 'Online and offline payment flows', 'Receipt and ledger model'],
    metrics: [], palette: crimson, motif: 'shield',
  },
  {
    id: 'campus-hub', title: 'Campus Hub', year: '2026',
    genre: 'App Concept • Campus Productivity',
    logline: 'An early concept for a connected campus experience that brings useful student services into one place.',
    stack: ['App Design', 'Product Thinking', 'UI/UX'],
    build: ['Exploring a campus super-app concept and its core student-facing workflows.'],
    features: ['Campus-focused experience', 'Student utility concepts', 'Early product exploration'],
    metrics: [], palette: ocean, motif: 'tenants',
  },
  {
    id: 'luna-ai', title: 'LUNA AI Assistant', year: '2026',
    genre: 'Personal AI • Automation',
    logline: 'A personal assistant project exploring local AI, voice interaction and modular desktop tools.',
    stack: ['Python', 'Ollama', 'Local LLM', 'Speech Tools'],
    build: ['Building a modular personal assistant with a local-inference direction and an emphasis on practical desktop workflows.'],
    features: ['Local model integration', 'Assistant memory exploration', 'Voice interaction experiments', 'Modular tool architecture'],
    metrics: [], palette: violet, motif: 'shield',
  },
  {
    id: 'luna-studio', title: 'LUNA Studio', year: '2026',
    genre: 'Creative Studio • Design • Technology',
    logline: 'An independent creative identity taking shape across design, branding and digital solutions.',
    stack: ['Branding', 'Graphic Design', 'Web Design', 'Digital Products'],
    build: ['Developing the studio identity, service structure and portfolio to support future client work.'],
    features: ['Brand identity direction', 'Digital design services', 'Web and app concepts', 'Creative technology'],
    metrics: [], palette: amber, motif: 'flow',
  },
  {
    id: 'portfolio', title: 'LUNA® Portfolio', year: '2026',
    genre: 'Personal Brand • Interactive Web',
    logline: 'A cinematic portfolio presenting the work, experiments and evolving journey behind LUNA.',
    stack: ['React', 'TypeScript', 'Vite', 'Framer Motion'],
    build: ['Adapting a streaming-inspired portfolio experience into a personal showcase with verified information and original photography.'],
    features: ['Interactive project gallery', 'Personal story and education', 'Skills and credentials', 'Responsive motion-led presentation'],
    metrics: [], palette: jade, motif: 'tenants',
  },
];
export type Achievement = { id: string; title: string; org: string; detail: string; laurel: string; link?: string };
export const achievements: Achievement[] = [
  {
    id: 'novyra-2026', title: 'NOVYRA 2K26',
    org: 'Bapatla Engineering College · CSE Department',
    detail: 'Served as Student Manager / Coordinator for the CSE Department freshers event, helping coordinate event operations and student participation.',
    laurel: 'Student Leadership',
  },
  {
    id: 'ibm-internship', title: 'AI Data Science & Predictive Analytics Internship',
    org: 'BharatCares · IBM SkillsBuild',
    detail: 'Completed the internship learning programme. Certificate issued 20 December 2026.',
    laurel: 'Internship Completed',
    link: '/assets/AI-Data-Science-Predictive-Analytics-Internship.pdf',
  },
];
export type Certification = { issuer: string; name: string; link: string; issued?: string; kind?: string };
export const certifications: Certification[] = [
  { issuer: 'IBM SkillsBuild', name: 'Generative AI in Action', link: '/assets/credentials/GenAI_completion_certificate.pdf', issued: '20 Dec 2026', kind: 'Digital Credential' },
  { issuer: 'IBM SkillsBuild', name: 'Data Fundamentals', link: '/assets/credentials/Data_Fundamentals_Completion_Certificate.pdf', issued: '18 Dec 2026', kind: 'Skill Credential' },
  { issuer: 'IBM SkillsBuild', name: 'Build an AI Agent', link: '/assets/credentials/Build_an_AI_Agent_Completion_Certficate.pdf', issued: '15 Dec 2026', kind: 'Digital Credential' },
  { issuer: 'IBM SkillsBuild', name: 'Generative AI Essentials: Using LLMs to Work with Data', link: '/assets/credentials/GenAI_Prompt_to_Production_Completion_Certificate.pdf', issued: '24 Feb 2026', kind: 'Digital Credential' },
  { issuer: 'IBM SkillsBuild', name: 'Getting Started with Data', link: '/assets/credentials/Getting_Started_with_Data_Completion_Certificate.pdf', issued: '22 Dec 2025', kind: 'Digital Credential' },
  { issuer: 'IBM SkillsBuild', name: 'Data Analytics & Business Intelligence Lab', link: '/assets/credentials/Data_Analytics_Business Intelligence_Lab_Completion_Certificate.pdf', kind: 'Completion Certificate' },
  { issuer: 'IBM SkillsBuild', name: 'Data Pathway', link: '/assets/credentials/Data_Pathway_Completion_Certificate.pdf', kind: 'Completion Certificate' },
  { issuer: 'IBM SkillsBuild', name: 'Generative AI: From Prompt to Production', link: '/assets/credentials/GenAI_Prompt_to_Production_Completion_Certificate.pdf', kind: 'Completion Certificate' },
];
export const skillBadges = [
  { name: 'Supercharge Your Data Analytics with Generative AI', image: '/assets/credentials/Supercharge Your Data Analytics with Generative AI.png' },
  { name: 'Use Generative AI for Software Development', image: '/assets/credentials/Use Generative AI for Software Development.png' },
  { name: 'Getting Started with Data', image: '/assets/credentials/getting-started-with-data.webp' },
  { name: 'Generative AI in Action', image: '/assets/credentials/generative-ai-in-action.webp' },
  { name: 'Generative AI Essentials: Using LLMs to Work with Data', image: '/assets/credentials/generative-ai-essentials-llms-data.webp' },
  { name: 'Build an AI Agent', image: '/assets/credentials/build-an-ai-agent.webp' },
  { name: 'Data Fundamentals', image: '/assets/credentials/data-fundamentals.webp' },
];
export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };
export const skillCategories: SkillCategory[] = [
  { id: 'design', title: 'Design & Visuals', subtitle: 'A primary creative strength', skills: [
    { name: 'Graphic Design', mono: 'Gd' }, { name: 'Branding', mono: 'Br' }, { name: 'Photo Editing', mono: 'Ph' }, { name: 'Canva', mono: 'Cv' },
  ]},
  { id: 'programming', title: 'Programming', subtitle: 'Building foundations through practice', skills: [
    { name: 'C', mono: 'C' }, { name: 'C++', mono: 'C+' }, { name: 'Python', mono: 'Py' }, { name: 'JavaScript', mono: 'Js' },
  ]},
  { id: 'web', title: 'Web Development', subtitle: 'Learning and building for the web', skills: [
    { name: 'HTML', mono: 'Ht' }, { name: 'CSS', mono: 'Cs' }, { name: 'React', mono: 'Re' }, { name: 'Next.js', mono: 'Nx' }, { name: 'Node.js', mono: 'No' },
  ]},
  { id: 'ai', title: 'AI & Automation', subtitle: 'Applied AI experiments', skills: [
    { name: 'Generative AI', mono: 'AI' }, { name: 'LLMs', mono: 'LL' }, { name: 'AI Agents', mono: 'Ag' }, { name: 'Ollama', mono: 'Ol' },
  ]},
  { id: 'product', title: 'Product & Interface', subtitle: 'Designing useful experiences', skills: [
    { name: 'UI/UX', mono: 'Ux' }, { name: 'Figma', mono: 'Fg' }, { name: 'Flutter', mono: 'Fl' }, { name: 'App Concepts', mono: 'Ap' },
  ]},
  { id: 'data', title: 'Data & Tools', subtitle: 'Exploring data and workflows', skills: [
    { name: 'Tableau', mono: 'Tb' }, { name: 'Git', mono: 'Gt' }, { name: 'GitHub', mono: 'Gh' }, { name: 'Microsoft Office', mono: 'Of' },
  ]},
];
export const skillEvidence: Record<string, string[]> = {
  'Graphic Design': ['LUNA Studio'], Branding: ['LUNA Studio'], 'Photo Editing': ['Visual content and design practice'],
  C: ['Programming coursework'], 'C++': ['Programming coursework'], Python: ['AI project experiments'],
  'Generative AI': ['IBM SkillsBuild credentials', 'LUNA AI Assistant'], LLMs: ['LUNA AI Assistant'],
  'AI Agents': ['IBM SkillsBuild — Build an AI Agent'], React: ['Portfolio and web application work'],
  'UI/UX': ['Campus Hub', '7 ELEVEN FITNESS STUDIO'], Flutter: ['App development exploration'],
  Tableau: ['Data visualization learning'], Git: ['Project development workflow'],
};
export type Episode = { code: string; title: string; description: string; tags: string[]; runtime: string; palette: Palette };
export type Season = { number: number; title: string; period: string; synopsis: string; episodes: Episode[] };
export const seasons: Season[] = [
  { number: 1, title: 'Curiosity First', period: 'The beginning', synopsis: 'A growing interest in design, computers and the many ways technology can be used to solve problems.', episodes: [
    { code: 'S01 E01', title: 'The Explorer', description: 'Trying different creative and technical disciplines instead of choosing only one.', tags: ['Curiosity', 'Learning'], runtime: 'Ongoing', palette: amber },
  ]},
  { number: 2, title: 'Learning to Build', period: 'B.Tech · CSE', synopsis: 'Studying Computer Science and Engineering while developing practical skills through coursework, experiments and independent projects.', episodes: [
    { code: 'S02 E01', title: 'The Student', description: 'B.Tech Computer Science and Engineering at Bapatla Engineering College. Current CGPA: 8.12.', tags: ['CSE', 'CGPA 8.12'], runtime: 'Current', palette: ocean },
    { code: 'S02 E02', title: 'The Maker', description: 'Exploring programming, web development, visual design, AI tools and product ideas.', tags: ['Code', 'Design', 'AI'], runtime: 'Ongoing', palette: violet },
  ]},
  { number: 3, title: 'Building Ideas', period: 'Current projects', synopsis: 'Turning ideas into experiments and early products — learning through the process of building.', episodes: [
    { code: 'S03 E01', title: 'The Product', description: 'Developing the 7 ELEVEN FITNESS STUDIO management platform concept.', tags: ['SaaS', 'Product'], runtime: 'In development', palette: crimson },
    { code: 'S03 E02', title: 'The Studio', description: 'Building LUNA Studio as a creative identity spanning design and technology.', tags: ['Branding', 'Creative'], runtime: 'Building stage', palette: jade },
  ]},
  { number: 4, title: 'The Next Chapter', period: 'In progress', synopsis: 'The next chapter is still being written — more experiments, better products and new things to learn.', episodes: [
    { code: 'S04 E01', title: 'Keep Exploring', description: 'Learning, experimenting and improving one project at a time.', tags: ['Growth', 'Build'], runtime: 'To be continued', palette: violet },
  ]},
];
export type TopPick = { label: string; title: string; detail: string; palette: Palette };
export const topPicks: TopPick[] = [
  { label: 'Education', title: 'CSE', detail: 'Bapatla Engineering College · CGPA 8.12', palette: ocean },
  { label: 'Creative work', title: 'LUNA Studio', detail: 'Design and technology', palette: amber },
  { label: 'Product build', title: '7 ELEVEN', detail: 'Gym management platform · in development', palette: crimson },
  { label: 'AI exploration', title: 'LUNA AI', detail: 'Personal assistant project', palette: violet },
  { label: 'Campus idea', title: 'Campus Hub', detail: 'Early-stage concept', palette: jade },
  { label: 'Learning', title: 'IBM SkillsBuild', detail: 'IBM SkillsBuild digital credentials', palette: ocean },
  { label: 'Internship', title: 'AI Data Science', detail: 'Predictive Analytics · BharatCares', palette: crimson },
];
export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };
export const introSlides: IntroSlide[] = [
  { kicker: 'Identity', title: 'Junaid Shaik', lines: ['A multidisciplinary builder exploring design and technology.', 'Ideas with gravity.'], chips: ['LUNA®'] },
  { kicker: 'Education', title: 'B.Tech · CSE', lines: ['Bapatla Engineering College', 'Current CGPA: 8.12'], chips: ['Computer Science & Engineering'] },
  { kicker: 'Creative', title: 'Design & Branding', lines: ['Graphic design, visual content and brand identity.', 'Building LUNA Studio.'] },
  { kicker: 'Technology', title: 'Code & Create', lines: ['Programming, web development, AI tools and app concepts.', 'Learning by building.'] },
  { kicker: 'Projects', title: 'Ideas in Progress', lines: ['7 ELEVEN FITNESS STUDIO', 'Campus Hub', 'LUNA AI Assistant', 'LUNA Studio'] },
  { kicker: 'Credentials', title: 'IBM SkillsBuild', lines: ['Generative AI in Action · Data Fundamentals', 'Build an AI Agent · Generative AI Essentials · Getting Started with Data'] },
  { kicker: 'Current mission', title: 'Ideas with gravity.', lines: ['Explore. Design. Build. Improve.'] },
];
export type ProfileId = 'sushmita' | 'recruiter' | 'developer' | 'creative';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';
export const viewerProfiles: { id: ProfileId; name: string; blurb: string; color: string; order: SectionId[] }[] = [
  { id: 'sushmita', name: 'Explore', blurb: 'The full story, in order', color: '#e5132b', order: ['about','journey','originals','picks','skills','moments','story'] },
  { id: 'recruiter', name: 'Recruiter', blurb: 'Education, skills and work', color: '#4cc9ff', order: ['story','moments','skills','originals','about','journey','picks'] },
  { id: 'developer', name: 'Builder', blurb: 'Projects and technology first', color: '#46e3a8', order: ['originals','skills','journey','moments','about','picks','story'] },
  { id: 'creative', name: 'Creative', blurb: 'The story and visual work', color: '#ffb547', order: ['journey','picks','originals','moments','about','skills','story'] },
];
export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'About', card: 'About Me', meta: 'The Pilot • Education & interests', palette: violet },
  journey: { nav: 'Journey', card: 'My Journey', meta: `${seasons.length} Chapters • ${seasons.reduce((n,s)=>n+s.episodes.length,0)} Moments`, palette: amber },
  originals: { nav: 'Projects', card: 'Selected Work', meta: `${projects.length} Projects`, palette: crimson },
  picks: { nav: 'Highlights', card: 'Highlights', meta: 'A few things to know', palette: jade },
  skills: { nav: 'Skills', card: 'Skills & Tools', meta: `${skillCategories.length} Areas`, palette: ocean },
  moments: { nav: 'Credentials', card: 'Credentials', meta: `${achievements.length} Internship • ${certifications.length} Credentials`, palette: crimson },
  story: { nav: 'Profile', card: 'Profile Summary', meta: 'Education • Projects • Skills', palette: violet },
};
