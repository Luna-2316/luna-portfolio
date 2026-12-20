
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useFinePointer, useReducedMotionPref } from '../hooks/useMedia';
import { achievements, certifications, education, projects, skillBadges, skillCategories, type ProfileId, type Project } from '../data/portfolio';
import ProfileSwitcher from './ProfileSwitcher';

type Props = {
  profileId: Exclude<ProfileId, 'sushmita'>;
  onSwitch: (id: ProfileId) => void;
  onResume: () => void;
  onProject: (project: Project) => void;
};

const photo = '/assets/portrait-profile.webp';

export default function ProfileExperience({ profileId, onSwitch, onResume, onProject }: Props) {
  const finePointer = useFinePointer();
  const reducedMotion = useReducedMotionPref();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [4, -4]), { stiffness: 130, damping: 18 });
  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-5, 5]), { stiffness: 130, damping: 18 });
  const shiftX = useSpring(useTransform(pointerX, [-0.5, 0.5], [-7, 7]), { stiffness: 130, damping: 18 });
  const shiftY = useSpring(useTransform(pointerY, [-0.5, 0.5], [-5, 5]), { stiffness: 130, damping: 18 });
  const glowX = useTransform(pointerX, [-0.5, 0.5], ['42%', '58%']);
  const glowY = useTransform(pointerY, [-0.5, 0.5], ['38%', '62%']);
  const portraitGlow = useTransform([glowX, glowY], ([x, y]) => `radial-gradient(circle at ${x} ${y}, rgba(125,211,252,.18), transparent 48%)`);

  const switcher = <ProfileSwitcher profileId={profileId} onSwitch={onSwitch} />;

  if (profileId === 'recruiter') return (
    <main className="relative isolate min-h-screen w-full max-w-full overflow-x-clip bg-[#080b10] text-[#f4f5f7]">
      <header className="gutter sticky top-0 z-[120] flex flex-wrap items-center justify-between gap-4 border-b border-white/10 bg-[#080b10]/90 py-4 backdrop-blur-xl">
        <a href="#top" className="font-display text-2xl tracking-wider">JUNAID <span className="text-sky-300">SHAIK</span></a>{switcher}
      </header>
      <section id="top" className="gutter relative grid min-h-[calc(100svh-4.5rem)] min-w-0 items-center gap-5 overflow-hidden py-8 sm:gap-8 sm:py-10 lg:grid-cols-[.94fr_1.06fr] lg:gap-8 lg:py-5 xl:gap-12">
        <div className="relative z-10 order-2 min-w-0 max-w-[46rem] lg:order-1">
          <p className="text-[13px] font-bold uppercase tracking-[.35em] text-sky-300 sm:text-sm">Professional profile / 2026</p>
          <h1 className="mt-5 text-[3.15rem] font-semibold leading-[.96] tracking-tight sm:text-[4.65rem] xl:text-[4.95rem]">
            Computer Science student.<br />
            <span className="text-sky-300">Creative problem solver.</span>
          </h1>
          <p className="mt-7 max-w-2xl text-[1.18rem] leading-relaxed text-slate-300 sm:text-[1.22rem]">
            I'm Junaid Shaik, a B.Tech CSE student at Bapatla Engineering College, exploring software, design and applied AI through independent projects and practical learning.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button onClick={onResume} className="rounded-md bg-sky-300 px-6 py-3.5 text-[15px] font-bold text-slate-950 transition hover:bg-sky-200">View resume ↗</button>
            <a href="#credentials" className="rounded-md border border-white/20 px-6 py-3.5 text-[15px] font-semibold transition hover:border-sky-200/70 hover:bg-white/[.04]">Credentials ↓</a>
          </div>
          <div className="mt-10 grid max-w-xl grid-cols-2 gap-4 sm:mt-12 sm:grid-cols-3">
            {[['8.12','Current CGPA'],['B.Tech','CSE'],['BEC','Bapatla']].map(([v,l]) => (
              <div key={l} className="border-l-2 border-sky-300 pl-4">
                <div className="text-[2rem] font-semibold leading-none sm:text-[2.15rem]">{v}</div>
                <div className="mt-2 text-[11px] uppercase tracking-[.16em] text-slate-400">{l}</div>
              </div>
            ))}
          </div>
        </div>

        <motion.div
          className="relative order-1 mx-auto flex min-h-[42svh] w-full max-w-[520px] items-center justify-center [perspective:1100px] sm:min-h-[50svh] lg:order-2 lg:min-h-[78vh] lg:max-w-none"
          onPointerMove={(event) => {
            if (!finePointer || reducedMotion) return;
            const rect = event.currentTarget.getBoundingClientRect();
            pointerX.set((event.clientX - rect.left) / rect.width - 0.5);
            pointerY.set((event.clientY - rect.top) / rect.height - 0.5);
          }}
          onPointerLeave={() => { pointerX.set(0); pointerY.set(0); }}
        >
          {/* A fuller blue-lit portrait stage gives the cut-out a deliberate visual home. */}
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <div className="absolute inset-[4%] rounded-full bg-[radial-gradient(ellipse_at_52%_48%,rgba(56,189,248,.19),rgba(14,116,144,.08)_42%,transparent_72%)] blur-2xl" />
            <div className="absolute right-[4%] top-[8%] aspect-square w-[82%] rounded-full border border-sky-100/[.11]" />
            <div className="absolute right-[11%] top-[15%] aspect-square w-[68%] rounded-full border border-sky-100/[.07]" />
            <div className="absolute inset-x-[8%] bottom-[10%] h-px bg-gradient-to-r from-transparent via-sky-200/25 to-transparent" />
            <div className="absolute inset-0 bg-[linear-gradient(135deg,transparent_45%,rgba(56,189,248,.035)_46%,transparent_47%)]" />
          </div>

          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-[10%] rounded-full blur-3xl"
            style={{ x: shiftX, y: shiftY, background: `radial-gradient(circle, rgba(56,189,248,.24), transparent 70%)` }}
          />

          <motion.div
            className="relative z-[1] flex h-full min-h-[42svh] w-full items-end justify-center sm:min-h-[50svh] lg:min-h-[78vh]"
            style={finePointer && !reducedMotion ? { rotateX, rotateY, x: shiftX, y: shiftY, transformPerspective: 1100 } : undefined}
            animate={reducedMotion ? undefined : { y: [0, -10, 0] }}
            transition={reducedMotion ? undefined : { duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          >
            <img
              src={photo}
              alt="Junaid Shaik"
              draggable={false}
              className="relative mx-auto block max-h-[48svh] w-full max-w-[500px] select-none object-contain object-bottom drop-shadow-[0_34px_54px_rgba(0,0,0,.48)] sm:max-h-[58svh] sm:max-w-[560px] lg:max-h-[78vh] lg:max-w-[700px]"
            />
            <motion.div
              aria-hidden
              className="pointer-events-none absolute inset-0 opacity-70 mix-blend-screen"
              style={{ background: portraitGlow }}
            />
          </motion.div>

          {/* Small evidence cards fill the negative space without obscuring the face. */}
          <motion.div
            className="glass absolute left-[1%] top-[17%] z-[2] hidden rounded-xl border border-sky-200/20 bg-[#0b1722]/80 px-4 py-3 shadow-[0_14px_40px_rgba(0,0,0,.28)] lg:block"
            animate={reducedMotion ? undefined : { y: [0, -6, 0] }}
            transition={reducedMotion ? undefined : { duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <p className="text-[9px] font-bold uppercase tracking-[.22em] text-sky-300">Academic snapshot</p>
            <p className="mt-1 text-2xl font-semibold leading-none text-white">8.12 <span className="text-xs font-medium text-slate-400">CGPA</span></p>
          </motion.div>
          <motion.div
            className="glass absolute bottom-[13%] right-[0%] z-[2] hidden max-w-[218px] rounded-xl border border-sky-200/20 bg-[#0b1722]/85 px-4 py-3 shadow-[0_14px_40px_rgba(0,0,0,.3)] lg:block"
            animate={reducedMotion ? undefined : { y: [0, 6, 0] }}
            transition={reducedMotion ? undefined : { duration: 6.2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <p className="text-[9px] font-bold uppercase tracking-[.2em] text-sky-300">Student leadership</p>
            <p className="mt-1 text-sm font-semibold text-white">NOVYRA 2K26</p>
            <p className="mt-1 text-[11px] leading-relaxed text-slate-300">CSE Department · Student Manager / Coordinator</p>
          </motion.div>
          <div className="absolute bottom-[7%] left-[7%] z-[2] hidden rounded-full border border-sky-200/15 bg-[#0b1722]/70 px-3 py-2 text-[9px] font-semibold uppercase tracking-[.18em] text-sky-100/75 lg:block">
            Design · Software · Applied AI
          </div>
        </motion.div>
      </section>
      <section className="gutter border-y border-white/10 bg-white/[.025] py-16"><p className="text-xs font-bold uppercase tracking-[.3em] text-sky-300">01 / Education</p><h2 className="mt-3 text-4xl font-semibold">Academic background</h2><div className="mt-8 max-w-3xl rounded-xl border border-white/10 bg-white/[.035] p-7"><p className="text-2xl font-semibold">{education[0].school}</p><p className="mt-2 text-slate-300">{education[0].degree}</p><p className="mt-5 inline-block rounded-full bg-sky-300/10 px-4 py-2 text-sm font-semibold text-sky-200">{education[0].score}</p></div></section>
      <section className="gutter py-16"><p className="text-xs font-bold uppercase tracking-[.3em] text-sky-300">02 / Capability</p><h2 className="mt-3 text-4xl font-semibold">Skills & tools</h2><div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{skillCategories.map(c=><article key={c.id} className="rounded-xl border border-white/10 p-5"><h3 className="text-lg font-semibold">{c.title}</h3><p className="mt-1 text-sm text-slate-400">{c.subtitle}</p><div className="mt-4 flex flex-wrap gap-2">{c.skills.map(s=><span key={s.name} className="rounded bg-white/[.07] px-3 py-2 text-sm">{s.name}</span>)}</div></article>)}</div></section>
      <section id="credentials" className="gutter border-y border-white/10 bg-white/[.025] py-16"><p className="text-xs font-bold uppercase tracking-[.3em] text-sky-300">03 / Professional learning</p><h2 className="mt-3 text-4xl font-semibold">Credentials & milestones</h2><div className="mt-8 grid gap-3 md:grid-cols-2">{achievements.map(a=><article key={a.id} className="rounded-xl border border-white/10 p-5"><p className="text-xs uppercase tracking-widest text-sky-300">{a.org}</p><h3 className="mt-2 text-xl font-semibold">{a.title}</h3><p className="mt-2 text-sm leading-relaxed text-slate-300">{a.detail}</p>{a.link&&<a className="mt-4 inline-block text-sm text-sky-300 underline" href={a.link} target="_blank" rel="noreferrer">View certificate ↗</a>}</article>)}</div><div className="mt-6 grid gap-3 sm:grid-cols-2">{certifications.map(c=><a key={c.name} href={c.link} target="_blank" rel="noreferrer" className="rounded-lg border border-white/10 p-4 hover:border-sky-300/50"><span className="text-[10px] uppercase tracking-widest text-sky-300">{c.issuer}</span><p className="mt-2 font-semibold">{c.name}</p><span className="mt-3 inline-block text-xs text-slate-400">Open credential ↗</span></a>)}</div><div className="mt-8 flex flex-wrap gap-4">{skillBadges.map(b=><div key={b.name} className="flex max-w-sm items-center gap-3 rounded-lg border border-white/10 p-3"><img src={b.image} alt="" className="h-16 w-16 object-contain"/><span className="text-sm font-semibold">{b.name}</span></div>)}</div></section>
      <section className="gutter py-16"><p className="text-xs font-bold uppercase tracking-[.3em] text-sky-300">04 / Leadership</p><h2 className="mt-3 text-4xl font-semibold">NOVYRA 2K26</h2><p className="mt-4 max-w-3xl text-slate-300">Student Manager / Coordinator — CSE Department Freshers Event, Bapatla Engineering College. Supported student coordination and event management for approximately 350–400 participants.</p></section>
      <footer className="gutter border-t border-white/10 py-8 text-sm text-slate-400">Junaid Shaik · LUNA® · Ideas with gravity.</footer>
    </main>
  );

  if (profileId === 'developer') return (
    <main className="relative isolate min-h-screen w-full max-w-full overflow-x-clip bg-[#07110e] text-[#ecfff6]">
      <header className="gutter sticky top-0 z-[120] flex flex-wrap items-center justify-between gap-4 border-b border-emerald-200/10 bg-[#07110e]/90 py-4 backdrop-blur-xl"><a href="#top" className="font-mono text-lg font-bold tracking-widest">LUNA<span className="text-emerald-300">_BUILD</span></a>{switcher}</header>
      <section id="top" className="gutter relative min-w-0 overflow-hidden py-20 sm:py-24 lg:py-32"><div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-emerald-400/10 blur-3xl"/><p className="font-mono text-xs tracking-[.3em] text-emerald-300">BUILD LOG / JUNAID SHAIK</p><h1 className="mt-6 max-w-5xl text-5xl font-bold leading-[.95] tracking-tight sm:text-7xl">Ideas become<br/><span className="text-emerald-300">systems.</span></h1><p className="mt-7 max-w-2xl text-lg leading-relaxed text-emerald-50/65">A project-first view of experiments in web applications, AI assistants, campus products and creative technology.</p><div className="mt-10 flex flex-wrap gap-3">{projects.map((p,i)=><a key={p.id} href={`#project-${p.id}`} className="rounded-full border border-emerald-100/20 px-4 py-2 font-mono text-xs text-emerald-100/75 hover:border-emerald-300">{String(i+1).padStart(2,'0')} / {p.title}</a>)}</div></section>
      <section className="gutter py-12"><div className="mb-8 flex items-end justify-between gap-4"><div><p className="font-mono text-xs tracking-[.3em] text-emerald-300">SELECTED BUILDS</p><h2 className="mt-2 text-4xl font-bold">Project repository</h2></div><span className="font-mono text-sm text-emerald-100/50">{projects.length} PROJECTS</span></div><div className="grid gap-4 lg:grid-cols-2">{projects.map((p,i)=><motion.article id={`project-${p.id}`} key={p.id} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} className="group rounded-2xl border border-emerald-100/10 bg-emerald-100/[.025] p-6 transition hover:border-emerald-300/40"><div className="flex items-center justify-between font-mono text-xs text-emerald-300"><span>BUILD_{String(i+1).padStart(2,'0')}</span><span>{p.year}</span></div><h3 className="mt-5 text-2xl font-bold">{p.title}</h3><p className="mt-3 leading-relaxed text-emerald-50/60">{p.logline}</p><div className="mt-5 flex flex-wrap gap-2">{p.stack.map(s=><span key={s} className="rounded bg-emerald-300/10 px-2.5 py-1.5 font-mono text-[11px] text-emerald-100">{s}</span>)}</div><button onClick={()=>onProject(p)} className="mt-7 border-b border-emerald-300 pb-1 text-sm font-semibold text-emerald-300">Inspect build ↗</button></motion.article>)}</div></section>
      <section className="gutter border-y border-emerald-100/10 bg-emerald-100/[.025] py-16"><p className="font-mono text-xs tracking-[.3em] text-emerald-300">TOOLKIT</p><h2 className="mt-2 text-4xl font-bold">Technology & methods</h2><div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{skillCategories.map(c=><article key={c.id} className="rounded-xl border border-emerald-100/10 p-5"><h3 className="font-semibold">{c.title}</h3><div className="mt-4 flex flex-wrap gap-2">{c.skills.map(s=><span key={s.name} className="rounded bg-emerald-300/10 px-3 py-2 text-sm">{s.name}</span>)}</div></article>)}</div></section>
      <section className="gutter py-16"><p className="font-mono text-xs tracking-[.3em] text-emerald-300">CURRENT CONTEXT</p><h2 className="mt-2 text-4xl font-bold">Learning while shipping</h2><p className="mt-5 max-w-3xl leading-relaxed text-emerald-50/65">B.Tech Computer Science and Engineering at Bapatla Engineering College. Current work includes product thinking, UI implementation, database workflows and local AI experiments.</p></section>
      <footer className="gutter border-t border-emerald-100/10 py-8 font-mono text-xs text-emerald-100/50">LUNA_BUILD // Junaid Shaik</footer>
    </main>
  );

  return (
    <main className="relative isolate min-h-screen w-full max-w-full overflow-x-clip bg-[#100b08] text-[#fff4e9]">
      <header className="gutter sticky top-0 z-[120] flex flex-wrap items-center justify-between gap-4 border-b border-amber-100/10 bg-[#100b08]/90 py-4 backdrop-blur-xl"><a href="#top" className="font-display text-2xl tracking-widest">LUNA® <span className="text-amber-300">STUDIO</span></a>{switcher}</header>
      <section id="top" className="gutter relative grid min-w-0 min-h-[80vh] items-center gap-8 py-12 sm:py-16 lg:gap-10 lg:py-20 lg:grid-cols-[.85fr_1.15fr]"><div className="relative z-10"><p className="text-xs font-bold uppercase tracking-[.35em] text-amber-300">Visual direction / selected work</p><h1 className="mt-6 font-display text-7xl leading-[.88] sm:text-9xl">MAKE<br/><span className="text-amber-300">IT</span><br/>MEAN.</h1><p className="mt-7 max-w-lg text-lg leading-relaxed text-amber-50/65">A visual notebook of design, identity, photography and ideas in progress by Junaid Shaik.</p><a href="#gallery" className="mt-9 inline-flex rounded-full bg-amber-200 px-6 py-3 text-sm font-bold text-[#1b1208]">Explore visual work ↓</a></div><div className="grid grid-cols-1 gap-3 sm:grid-cols-12 sm:grid-rows-[minmax(220px,34vh)_minmax(150px,22vh)]">
        <figure className="relative min-h-[280px] overflow-hidden rounded-2xl sm:col-span-8 sm:row-span-2 border border-amber-100/10 bg-[#1b140e]">
          <img src="/assets/junaid-outdoors.png" alt="Junaid outdoors" className="absolute inset-0 h-full w-full object-cover object-[50%_34%] transition duration-700 hover:scale-[1.025]"/>
          <figcaption className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-5 text-[10px] font-bold tracking-[.22em]">PORTRAIT / OUTSIDE THE FRAME</figcaption>
        </figure>
        <figure className="relative min-h-[190px] overflow-hidden rounded-2xl sm:col-span-4 border border-amber-100/10 bg-[#1b140e]">
          <img src="/assets/junaid-campus.png" alt="Junaid on campus" className="absolute inset-0 h-full w-full object-cover object-[50%_18%] transition duration-700 hover:scale-[1.04]"/>
          <figcaption className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-3 text-[9px] font-bold tracking-[.18em]">CAMPUS DAYS</figcaption>
        </figure>
        <figure className="relative min-h-[190px] overflow-hidden rounded-2xl sm:col-span-4 border border-amber-100/10 bg-[#1b140e]">
          <img src="/assets/junaid-study.png" alt="Junaid studying" className="absolute inset-0 h-full w-full object-cover object-[50%_35%] transition duration-700 hover:scale-[1.04]"/>
          <figcaption className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-3 text-[9px] font-bold tracking-[.18em]">AFTER HOURS</figcaption>
        </figure>
      </div></section>
      <section id="gallery" className="gutter border-y border-amber-100/10 bg-amber-100/[.025] py-16"><p className="text-xs font-bold uppercase tracking-[.3em] text-amber-300">01 / Creative practice</p><h2 className="mt-2 font-display text-5xl sm:text-6xl">DESIGN, IMAGE & IDENTITY</h2><p className="mt-4 max-w-2xl text-amber-50/60">Graphic design, brand identity, photo editing and visual storytelling — areas where curiosity becomes a visual language.</p><div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{['Graphic Design','Branding','Photo Editing','Visual Content','UI/UX Exploration','Creative Direction'].map((s,i)=><div key={s} className="flex min-h-40 flex-col justify-between rounded-xl border border-amber-100/10 bg-gradient-to-br from-amber-200/[.08] to-transparent p-5"><span className="font-display text-4xl text-amber-300">0{i+1}</span><span className="text-lg font-semibold">{s}</span></div>)}</div></section>
      <section className="gutter border-y border-amber-100/10 bg-[#17110c] py-16">
        <p className="text-xs font-bold uppercase tracking-[.3em] text-amber-300">02 / Creative archive</p>
        <h2 className="mt-2 font-display text-6xl">SELECTED EXPERIMENTS</h2>
        <p className="mt-4 max-w-2xl text-amber-50/60">A growing collection of ideas across identity, digital products and creative technology. These are works in progress and explorations, not a list of claimed client commissions.</p>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {projects.filter((p) => ['luna-studio','portfolio','campus-hub'].includes(p.id)).map((p, i) => (
            <article key={p.id} className="group rounded-2xl border border-amber-100/10 bg-gradient-to-br from-amber-100/[.06] to-transparent p-6 transition hover:border-amber-200/35">
              <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[.2em] text-amber-300"><span>EXPERIMENT 0{i+1}</span><span>{p.year}</span></div>
              <h3 className="mt-5 text-2xl font-semibold">{p.title}</h3>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-amber-50/60">{p.logline}</p>
              <div className="mt-5 flex flex-wrap gap-2">{p.stack.map((tag) => <span key={tag} className="rounded-full border border-amber-100/15 px-3 py-1.5 text-[10px] text-amber-50/70">{tag}</span>)}</div>
              <button type="button" onClick={() => onProject(p)} className="mt-7 border-b border-amber-300 pb-1 text-xs font-bold uppercase tracking-widest text-amber-300">View project ↗</button>
            </article>
          ))}
        </div>
      </section>
      <section className="gutter py-16">
        <p className="text-xs font-bold uppercase tracking-[.3em] text-amber-300">03 / Learning & credentials</p>
        <h2 className="mt-2 font-display text-6xl">BADGES EARNED</h2>
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {skillBadges.map((badge) => <article key={badge.name} className="rounded-xl border border-amber-100/10 bg-amber-100/[.035] p-3 transition hover:-translate-y-1 hover:border-amber-200/30">
            <img src={badge.image} alt={badge.name} loading="lazy" className="aspect-square w-full rounded-lg object-contain"/>
            <h3 className="mt-3 text-xs font-semibold leading-snug text-amber-50/90">{badge.name}</h3>
            <p className="mt-1 text-[9px] uppercase tracking-widest text-amber-300/60">IBM SkillsBuild</p>
          </article>)}
        </div>
      </section>
      <section className="gutter py-16"><p className="text-xs font-bold uppercase tracking-[.3em] text-amber-300">04 / Studio in progress</p><h2 className="mt-2 font-display text-6xl">LUNA STUDIO</h2><p className="mt-5 max-w-3xl text-lg leading-relaxed text-amber-50/65">A multidisciplinary creative studio in development, bringing together design, branding, websites and digital product ideas. Ideas with gravity.</p><div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{['Brand identity','Website design','Digital experiences','Visual content'].map(s=><div key={s} className="rounded-lg border border-amber-100/15 p-4 text-sm">{s}</div>)}</div></section>
      <footer className="gutter border-t border-amber-100/10 py-8 text-xs uppercase tracking-widest text-amber-100/45">Junaid Shaik · LUNA Studio · Ideas with gravity.</footer>
    </main>
  );
}
