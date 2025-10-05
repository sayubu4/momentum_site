
'use client';
import { useState } from 'react';
import './globals.css';

export default function MomentumAdvisorySite() {
  const [open, setOpen] = useState(false);
  const nav = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "expertise", label: "Our Expertise" },
    { id: "approach", label: "Our Approach" },
    { id: "why", label: "Why Momentum" },
    { id: "impact", label: "Impact & Method" },
    { id: "clients", label: "Our Clients" },
    { id: "contact", label: "Contact" },
  ];

  // Contact form state for dynamic mailto
  const [formName, setFormName] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [formOrg, setFormOrg] = useState("");
  const [formMsg, setFormMsg] = useState("");

  const scrollToId = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    setOpen(false);
  };

  const buildMailto = () => {
    const to = "yvan.darcy@momentum-advisory.org";
    const subject = encodeURIComponent("Inquiry from Momentum Website");
    const bodyLines = [
      formMsg && `Message: ${formMsg}`,
      "",
      formName && `Name: ${formName}`,
      formEmail && `Email: ${formEmail}`,
      formOrg && `Organization: ${formOrg}`,
    ].filter(Boolean);
    const body = encodeURIComponent(bodyLines.join("\\n"));
    return `mailto:${to}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="min-h-screen text-gray-800 scroll-smooth">
      {/* NAV */}
      <header className="sticky top-0 z-50 backdrop-blur bg-white/80 border-b">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Replace with real logo if you like */}
            <div className="h-9 w-9 rounded-full bg-blue-600 grid place-items-center overflow-hidden">
              <img src="/logos/momentum-logo-03.png" alt="Momentum" className="object-contain" />
            </div>
            <div>
              <p className="font-extrabold text-xl leading-tight">Momentum</p>
              <p className="-mt-1 text-sm tracking-wide">Advisory</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm">
            {nav.map((n) => (
              <button key={n.id} onClick={() => scrollToId(n.id)} className="hover:text-blue-600 transition">
                {n.label}
              </button>
            ))}
            <a href="#contact" onClick={(e)=>{e.preventDefault();scrollToId('contact')}} className="ml-2 px-4 py-2 rounded-2xl bg-blue-600 text-white hover:opacity-90">Get in touch</a>
          </nav>

          <button onClick={() => setOpen(!open)} className="md:hidden p-2 border rounded-xl">☰</button>
        </div>
        {open && (
          <div className="md:hidden border-t">
            <div className="max-w-6xl mx-auto px-4 py-3 flex flex-col gap-3">
              {nav.map((n) => (
                <button key={n.id} onClick={() => scrollToId(n.id)} className="text-left py-1">
                  {n.label}
                </button>
              ))}
              <a href="#contact" onClick={(e)=>{e.preventDefault();scrollToId('contact')}} className="px-4 py-2 rounded-2xl bg-blue-600 text-white text-center">Get in touch</a>
            </div>
          </div>
        )}
      </header>

      {/* HERO */}
      <section id="home" className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-blue-50 via-white to-indigo-50" />
        <div className="max-w-6xl mx-auto px-4 py-20 md:py-28 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-[1.1]">
              Transforming your ambitions into <span className="text-blue-600">sustainable results</span>
            </h1>
            <p className="mt-6 text-lg md:text-xl text-gray-600 max-w-xl">
              Independent advisory firm with cross‑disciplinary expertise in strategy, transformation, financing, digital, and leadership — in service of sustainable impact.
            </p>
            <div className="mt-8 flex gap-3">
              <a href="#expertise" onClick={(e)=>{e.preventDefault();scrollToId('expertise')}} className="px-5 py-3 rounded-2xl bg-blue-600 text-white">Explore our expertise</a>
              <a href="#contact" onClick={(e)=>{e.preventDefault();scrollToId('contact')}} className="px-5 py-3 rounded-2xl border">Book a consultation</a>
            </div>
          </div>
          <div className="relative">
            <div className="rounded-3xl border shadow-sm p-6 bg-white">
              <div className="grid grid-cols-2 gap-4">
                {[
                  { t: "Strategy & Growth", d: "Strategic plans, business plans, national & international scaling." },
                  { t: "Management & Organization", d: "Process optimization, performance improvement, change management." },
                  { t: "Finance & Investments", d: "Fundraising, structuring, and financing high‑impact projects." },
                  { t: "Innovation & Digital", d: "Digital transformation and tailored technology adoption." },
                ].map((c) => (
                  <div key={c.t} className="p-4 rounded-2xl bg-gray-50">
                    <p className="font-semibold">{c.t}</p>
                    <p className="text-sm text-gray-600 mt-1">{c.d}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="max-w-6xl mx-auto px-4 py-16 md:py-24">
        <div className="grid md:grid-cols-3 gap-10 items-start">
          <div className="md:col-span-2">
            <h2 className="text-3xl md:text-4xl font-bold">Who we are</h2>
            <p className="mt-4 text-gray-600 leading-relaxed">
              We are an independent and committed firm. Our vision: a world where organizations prosper while creating positive and lasting social impact. Our mission: to support leaders and teams in building strong, innovative and fair strategies that deliver measurable results.
            </p>
          </div>
          <ul className="space-y-3">
            {[
              "Independent & objective",
              "Impact‑driven mindset",
              "Multi‑disciplinary expertise",
              "International experience",
            ].map((i)=> (
              <li key={i} className="flex items-start gap-3"><span className="text-blue-600 mt-1">▸</span><span>{i}</span></li>
            ))}
          </ul>
        </div>
      </section>

      {/* EXPERTISE */}
      <section id="expertise" className="bg-gray-50 border-y">
        <div className="max-w-6xl mx-auto px-4 py-16 md:py-24">
          <h2 className="text-3xl md:text-4xl font-bold">Our Expertise</h2>
          <p className="mt-3 text-gray-600 max-w-3xl">Tailored, end‑to‑end support — from strategic definition to implementation and results measurement.</p>

          <div className="mt-10 grid md:grid-cols-3 gap-6">
            {[
              { t: "Strategy & Growth", d: "Strategic roadmaps, business plans, market entry & scale‑up." },
              { t: "Management & Organization", d: "Operational excellence, process re‑design, change enablement." },
              { t: "Finance & Investments", d: "Investment readiness, funding strategy, investor relations." },
              { t: "Innovation & Digital", d: "Technology adoption, product discovery, data‑driven operations." },
              { t: "Strategic Communication", d: "Brand positioning, reputation & crisis management." },
              { t: "Leadership & Training", d: "Executive coaching, capability building, inclusive leadership." },
            ].map((c)=> (
              <div key={c.t} className="p-6 rounded-3xl bg-white border shadow-sm">
                <h3 className="text-lg font-semibold">{c.t}</h3>
                <p className="mt-2 text-sm text-gray-600">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* APPROACH */}
      <section id="approach" className="max-w-6xl mx-auto px-4 py-16 md:py-24">
        <h2 className="text-3xl md:text-4xl font-bold">Our Approach</h2>
        <p className="mt-3 text-gray-600 max-w-3xl">A rigorous, impact‑centered process delivered in four steps.</p>
        <div className="mt-10 grid md:grid-cols-4 gap-6">
          {[
            { n: "01", t: "Listening & Diagnosis", d: "Deep dive into context, stakeholders and needs." },
            { n: "02", t: "Tailored Design", d: "Co‑creating solutions anchored in reality and objectives." },
            { n: "03", t: "Operational Support", d: "Delivery, change management and team mobilization." },
            { n: "04", t: "Measurement & Adjustment", d: "Outcomes tracking, learning loops and optimization." },
          ].map((s) => (
            <div key={s.n} className="p-6 rounded-3xl border shadow-sm">
              <div className="text-sm text-gray-500">{s.n}</div>
              <h3 className="mt-1 font-semibold">{s.t}</h3>
              <p className="mt-2 text-sm text-gray-600">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* WHY MOMENTUM */}
      <section id="why" className="bg-gray-50 border-y">
        <div className="max-w-6xl mx-auto px-4 py-16 md:py-24">
          <h2 className="text-3xl md:text-4xl font-bold">Why Momentum?</h2>
          <div className="mt-8 grid md:grid-cols-2 gap-6">
            {[
              { t: "Independent & committed", d: "Objective guidance focused on your best interests." },
              { t: "Network of experts & investors", d: "An ecosystem to accelerate delivery and financing." },
              { t: "Multi‑sector experience", d: "Health, tech, industry, social economy — in France and internationally." },
              { t: "Impact at our core", d: "Every project balances performance with social & environmental criteria." },
            ].map((c) => (
              <div key={c.t} className="p-6 rounded-3xl bg-white border shadow-sm">
                <h3 className="font-semibold">{c.t}</h3>
                <p className="mt-2 text-sm text-gray-600">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* IMPACT & METHOD */}
      <section id="impact" className="max-w-6xl mx-auto px-4 py-16 md:py-24">
        <h2 className="text-3xl md:text-4xl font-bold">Impact & Methodology</h2>
        <p className="mt-3 text-gray-600 max-w-3xl">
          We leverage the Impact Gaps Canvas to map problems, review existing solutions, and identify high‑leverage actions. This helps teams align, focus resources, and measure progress over time.
        </p>
        <div className="mt-8 grid md:grid-cols-3 gap-6 text-sm text-gray-600">
          <div className="p-6 rounded-3xl border">
            <p className="text-gray-900 font-semibold">1) Map the problem</p>
            <p className="mt-2">Understand scope, obstacles and root causes.</p>
          </div>
          <div className="p-6 rounded-3xl border">
            <p className="text-gray-900 font-semibold">2) Map the solutions</p>
            <p className="mt-2">What exists, what works, and what doesn’t.</p>
          </div>
          <div className="p-6 rounded-3xl border">
            <p className="text-gray-900 font-semibold">3) Identify impact zones</p>
            <p className="mt-2">Pinpoint priority actions to unlock outcomes.</p>
          </div>
        </div>
      </section>

      {/* CLIENTS */}
      <section id="clients" className="bg-gray-50 border-y">
        <div className="max-w-6xl mx-auto px-4 py-16 md:py-24">
          <h2 className="text-3xl md:text-4xl font-bold">Our Clients & Partners</h2>
          <p className="mt-3 text-gray-600 max-w-3xl">People and organizations we already work with.</p>

          {
/* Logo grid (grouped by region) */
          <div className="mt-10 space-y-10">
            {/* France */}
            <div>
              <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">France</h4>
              <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 items-center">
                {[
                  { alt: 'Live For Good', src: '/logos/live-for-good.png' },
                  { alt: 'Yunus Sports Hub', src: '/logos/yunus-sports-hub.jpeg' },
                  { alt: 'AFD Groupe', src: '/logos/afd.png' },
                  { alt: 'Siegfried Haack Consulting', src: '/logos/siegfried-haack.png' },
                ].map((l) => (
                  <div key={l.alt} className="group h-20 md:h-24 flex items-center justify-center rounded-2xl bg-white border shadow-sm p-3 transition-transform">
                    <img src={l.src} alt={l.alt} className="max-h-full max-w-full object-contain mix-blend-multiply grayscale group-hover:grayscale-0 group-hover:scale-[1.03] transition" />
                  </div>
                ))}
              </div>
            </div>

            {/* Africa */}
            <div>
              <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Africa</h4>
              <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 items-center">
                {[
                  { alt: 'Business Club Africa (Senegal)', src: '/logos/business-club-africa.jpg' },
                  { alt: 'HUB Africa (Morocco)', src: '/logos/hub-africa.jpg' },
                  { alt: 'Positive Impact (Comoros)', src: '/logos/positive-impact.jpeg' },
                ].map((l) => (
                  <div key={l.alt} className="group h-20 md:h-24 flex items-center justify-center rounded-2xl bg-white border shadow-sm p-3 transition-transform">
                    <img src={l.src} alt={l.alt} className="max-h-full max-w-full object-contain mix-blend-multiply grayscale group-hover:grayscale-0 group-hover:scale-[1.03] transition" />
                  </div>
                ))}
              </div>
            </div>

            {/* Europe (outside France) */}
            <div>
              <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Europe</h4>
              <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 items-center">
                {[
                  { alt: 'GDC (Switzerland)', src: '/logos/gdc.png' },
                  { alt: 'Oecumene Studio (Ireland/Tunisia)', src: '/logos/oecumene.webp' },
                ].map((l) => (
                  <div key={l.alt} className="group h-20 md:h-24 flex items-center justify-center rounded-2xl bg-white border shadow-sm p-3 transition-transform">
                    <img src={l.src} alt={l.alt} className="max-h-full max-w-full object-contain mix-blend-multiply grayscale group-hover:grayscale-0 group-hover:scale-[1.03] transition" />
                  </div>
                ))}
              </div>
            </div>

            {/* North America */}
            <div>
              <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">North America</h4>
              <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 items-center">
                {[
                  { alt: 'Miemib (Canada)', src: '/logos/miemib.svg' },
                ].map((l) => (
                  <div key={l.alt} className="group h-20 md:h-24 flex items-center justify-center rounded-2xl bg-white border shadow-sm p-3 transition-transform">
                    <img src={l.src} alt={l.alt} className="max-h-full max-w-full object-contain mix-blend-multiply grayscale group-hover:grayscale-0 group-hover:scale-[1.03] transition" />
                  </div>
                ))}
              </div>
            </div>
          </div>


          /* Partner map */}
          <div className="mt-16">
            <div className="flex items-end justify-between gap-6">
              <div>
                <h3 className="text-2xl font-semibold">Partner Map</h3>
                <p className="text-gray-600">A simple regional map placing partners near their headquarters.</p>
              </div>
              <div className="text-sm text-gray-500 hidden md:block">Hover a logo to see the location.</div>
            </div>

            <div className="mt-6 w-full rounded-3xl border bg-white shadow-sm overflow-hidden">
              <svg viewBox="0 0 900 480" className="w-full h-auto">
                {/* Background grid */}
                <defs>
                  <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
                    <path d="M60 0 H0 V60" fill="none" stroke="#eef2ff" />
                  </pattern>
                  <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
                    <feDropShadow dx="0" dy="1" stdDeviation="2" floodColor="#000" floodOpacity="0.2" />
                  </filter>
                </defs>
                <rect x="0" y="0" width="900" height="480" fill="#f8fafc"/>
                <rect x="0" y="0" width="900" height="480" fill="url(#grid)"/>

                {/* Stylized continent blobs (minimalist) */}
                <g opacity="0.15" fill="#93c5fd">
                  <ellipse cx="220" cy="170" rx="160" ry="90" /> {/* North America */}
                  <ellipse cx="520" cy="180" rx="150" ry="80" /> {/* Europe */}
                  <ellipse cx="520" cy="280" rx="180" ry="120" /> {/* Africa */}
                </g>

                {/* Markers: approximate placements */}
                {[
                  { name: 'Live For Good', logo: '/logos/live-for-good.png', points: [{ label: 'France (Paris)', x: 500, y: 185 }] },
                  { name: 'Yunus Sports Hub', logo: '/logos/yunus-sports-hub.jpeg', points: [{ label: 'France (Paris)', x: 500, y: 185 }] },
                  { name: 'Miemib', logo: '/logos/miemib.svg', points: [{ label: 'Canada (Montréal)', x: 230, y: 140 }] },
                  { name: 'AFD Groupe', logo: '/logos/afd.png', points: [{ label: 'France (Paris)', x: 500, y: 185 }] },
                  { name: 'GDC', logo: '/logos/gdc.png', points: [{ label: 'Switzerland (Bern)', x: 520, y: 190 }] },
                  { name: 'Business Club Africa', logo: '/logos/business-club-africa.jpg', points: [{ label: 'Senegal (Dakar)', x: 430, y: 260 }] },
                  { name: 'HUB Africa', logo: '/logos/hub-africa.jpg', points: [{ label: 'Morocco (Casablanca)', x: 450, y: 220 }] },
                  { name: 'Positive Impact', logo: '/logos/positive-impact.jpeg', points: [{ label: 'Comoros (Moroni)', x: 610, y: 340 }] },
                  { name: 'Oecumene Studio', logo: '/logos/oecumene.webp', points: [
                    { label: 'Ireland (Dublin)', x: 480, y: 175 },
                    { label: 'Tunisia (Tunis)', x: 510, y: 230 },
                  ] },
                  { name: 'Siegfried Haack Consulting', logo: '/logos/siegfried-haack.png', points: [{ label: 'France (Paris)', x: 500, y: 185 }] },
                ].flatMap((p) => p.points.map((pt, i) => ({ ...p, idx: i, ...pt }))).map((m) => (
                  <g key={`${m.name}-${m.idx}-${m.x}-${m.y}`} transform={`translate(${m.x}, ${m.y})`} className="cursor-pointer">
                    <circle r="9" fill="#2563eb" opacity="0.15" />
                    <image href={m.logo} x={-18} y={-18} width="36" height="36" style={{ filter: 'url(#shadow)' }} />
                    <title>{`${m.name} — ${m.label}`}</title>
                    <g transform="translate(0, 28)" opacity="0.95">
                      <rect x={-70} y={-18} rx={8} ry={8} width={140} height={24} fill="#1f2937" opacity="0.85" />
                      <text x="0" y="0" textAnchor="middle" fontSize="11" fill="#fff">{m.name}</text>
                    </g>
                  </g>
                ))}
              </svg>
            </div>
            <p className="mt-2 text-xs text-gray-500">Locations are approximate for visualization purposes.</p>
          </div>

          <p className="mt-10 text-sm text-gray-500">Logos are used for identification only and remain the property of their respective owners.</p>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="bg-blue-600 text-white">
        <div className="max-w-6xl mx-auto px-4 py-16 md:py-24 grid md:grid-cols-3 gap-10 items-start">
          <div className="md:col-span-2">
            <h2 className="text-3xl md:text-4xl font-bold">Let’s work together</h2>
            <p className="mt-3 text-blue-100 max-w-2xl">Tell us about your ambitions and we’ll come back with a tailored approach.</p>

            <form className="mt-8 grid md:grid-cols-2 gap-4" onSubmit={(e)=>e.preventDefault()}>
              <input value={formName} onChange={(e)=>setFormName(e.target.value)} placeholder="Name" className="px-4 py-3 rounded-xl text-gray-800"/>
              <input value={formEmail} onChange={(e)=>setFormEmail(e.target.value)} type="email" placeholder="Email" className="px-4 py-3 rounded-xl text-gray-800"/>
              <input value={formOrg} onChange={(e)=>setFormOrg(e.target.value)} placeholder="Organization" className="px-4 py-3 rounded-xl text-gray-800 md:col-span-2"/>
              <textarea value={formMsg} onChange={(e)=>setFormMsg(e.target.value)} placeholder="How can we help?" rows={4} className="px-4 py-3 rounded-xl text-gray-800 md:col-span-2"/>
              <a href={buildMailto()} className="mt-2 md:mt-0 px-5 py-3 rounded-2xl bg-white text-blue-700 font-semibold w-fit text-center">Send inquiry</a>
            </form>
          </div>
          <div className="space-y-3">
            <p className="font-semibold">Contact</p>
            <a href="mailto:yvan.darcy@momentum-advisory.org" className="underline decoration-white/30 hover:decoration-white">yvan.darcy@momentum-advisory.org</a>
            <p>+33 1 23 45 67 89</p>
            <div className="pt-6 text-blue-100 text-sm">© {new Date().getFullYear()} Momentum Advisory. All rights reserved.</div>
          </div>
        </div>
      </section>
    </div>
  );
}
