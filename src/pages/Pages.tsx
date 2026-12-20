import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from "react";
import { Link, NavLink, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { ArrowLeft, ArrowRight, ArrowUpRight, CalendarDays, Check, ChevronLeft, ChevronRight, Clock3, HeartPulse, Mail, MapPin, Phone, Search, ShieldCheck, Sparkles, Stethoscope, UsersRound, X } from "lucide-react";
import { articles } from "../data/articles";
import { departments } from "../data/departments";
import { doctors, featuredDoctors } from "../data/doctors";
import { facilities, unsplash } from "../data/facilities";
import { faqs } from "../data/faqs";
import { packages } from "../data/packages";
import { services } from "../data/services";
import { testimonials } from "../data/testimonials";
import { useApp } from "../context/AppContext";
import { ButtonLink, BlogCard, DemoNotice, DepartmentCard, DoctorCard, EmptyState, FAQAccordion, FacilityCard, Icon, PackageCard, PageHero, SectionHeading, ServiceCard, Stat, TestimonialCard, TimeBadge } from "../components/UI";

const doctorSpecialty = (name: string) => ({
  Cardiology: "Cardiologist", Neurology: "Neurologist", Dermatology: "Dermatologist", Pediatrics: "Pediatrician",
  Orthopedics: "Orthopedic specialist", Dentistry: "Dentist", Ophthalmology: "Ophthalmologist", Gynecology: "Gynecologist",
  Oncology: "Oncologist", "General Medicine": "General physician", Physiotherapy: "Physiotherapist", Radiology: "Radiologist",
}[name] || name);

const revealVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65 } },
};

function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduceMotion = useReducedMotion();
  return <motion.div className={className} variants={revealVariants} initial={reduceMotion ? false : "hidden"} whileInView="visible" viewport={{ once: true, amount: 0.12 }} transition={{ delay }}>{children}</motion.div>;
}

function Section({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`section ${className}`}><div className="container">{children}</div></section>;
}

function SectionLink({ to, children = "Explore all" }: { to: string; children?: ReactNode }) {
  return <Link className="text-link section-link" to={to}>{children}<ArrowRight size={17} /></Link>;
}

function QuickBooking() {
  const { addAppointment, notify } = useApp();
  const [form, setForm] = useState({ department: "Cardiology", doctor: "", date: "", time: "", name: "", email: "" });
  const filteredDoctors = doctors.filter((doctor) => doctor.department === form.department);
  const update = (field: keyof typeof form, value: string) => setForm((current) => ({ ...current, [field]: value, ...(field === "department" ? { doctor: "" } : {}) }));
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.doctor || !form.date || !form.time || !form.name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      notify("Please complete each field with a valid email.", "info");
      return;
    }
    addAppointment({ ...form, doctor: doctors.find((doctor) => doctor.id === form.doctor)?.name || form.doctor });
    notify("Demo request saved in this browser only.");
    setForm((current) => ({ ...current, doctor: "", date: "", time: "", name: "", email: "" }));
  };
  const today = new Date().toISOString().slice(0, 10);
  return <div className="quick-booking">
    <div className="quick-booking-intro"><span className="eyebrow eyebrow-light">A simple first step</span><h2>Find a time that works for you.</h2><p>Choose a sample visit and share your contact details. This frontend demo does not create a real appointment.</p><div className="booking-assurance"><span><ShieldCheck size={17} /> Private, demo-only request</span><span><Clock3 size={17} /> Takes about a minute</span></div></div>
    <form className="quick-booking-form" onSubmit={submit}>
      <div className="form-grid">
        <label>Department<select value={form.department} onChange={(e) => update("department", e.target.value)}>{departments.map((department) => <option key={department.slug}>{department.name}</option>)}</select></label>
        <label>Preferred doctor<select value={form.doctor} onChange={(e) => update("doctor", e.target.value)} required><option value="">Select a sample doctor</option>{filteredDoctors.map((doctor) => <option value={doctor.id} key={doctor.id}>{doctor.name}</option>)}</select></label>
        <label>Preferred date<input type="date" min={today} value={form.date} onChange={(e) => update("date", e.target.value)} required /></label>
        <label>Available time<select value={form.time} onChange={(e) => update("time", e.target.value)} required><option value="">Choose a demo time</option>{["09:00 AM", "10:30 AM", "01:00 PM", "02:30 PM", "04:00 PM"].map((time) => <option key={time}>{time}</option>)}</select></label>
        <label>Your name<input autoComplete="name" value={form.name} onChange={(e) => update("name", e.target.value)} placeholder="Full name" required /></label>
        <label>Email address<input autoComplete="email" type="email" value={form.email} onChange={(e) => update("email", e.target.value)} placeholder="you@example.com" required /></label>
      </div>
      <div className="quick-booking-submit"><small>By continuing, you agree that this is a local demo interaction only.</small><button className="button button-light" type="submit">Request a demo visit <ArrowRight size={17} /></button></div>
    </form>
  </div>;
}

export function HomePage() {
  return <>
    <section className="home-hero">
      <div className="home-hero-bg"><img src="/images/medix-hero.jpg" alt="Doctor welcoming patients in a bright, modern hospital" fetchPriority="high" /></div>
      <div className="container home-hero-content">
        <motion.div className="home-hero-copy" initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.12 } } }}>
          <motion.div className="brand-hero-line" variants={revealVariants}><span className="brand-symbol"><Stethoscope size={19} /></span><span>Medix <i>·</i> Your Health. Our Priority.</span></motion.div>
          <motion.h1 variants={revealVariants}>Your Health.<br /><em>Our Priority.</em></motion.h1>
          <motion.p variants={revealVariants}>Compassionate healthcare, experienced specialists and modern medical services designed around your wellbeing.</motion.p>
          <motion.div className="hero-actions" variants={revealVariants}><ButtonLink to="/appointment">Book an appointment</ButtonLink><ButtonLink to="/services" secondary>Explore services</ButtonLink></motion.div>
        </motion.div>
      </div>
    </section>

    <Section className="stats-section">
      <div className="stat-strip"><Stat value="12" label="Medical departments" detail="One connected care team" /><Stat value="20+" label="Sample specialists" detail="Profiles are fictional" /><Stat value="8" label="Patient-focused spaces" detail="Illustrative facility photos" /><Stat value="24/7" label="Emergency information" detail="Local details editable" /><div className="stat-emergency"><span className="emergency-dot" /><span><small>Urgent support</small><strong>Local contact details</strong><Link to="/faq">View emergency information <ArrowRight size={14} /></Link></span></div></div>
    </Section>

    <Section className="quick-booking-section"><QuickBooking /></Section>

    <Section className="departments-section">
      <Reveal><SectionHeading eyebrow="Find your care" title="Expertise, all under one roof." description="Explore connected specialties with clear information to help you understand where to begin." action={<SectionLink to="/departments">All departments</SectionLink>} /></Reveal>
      <div className="department-grid">{departments.slice(0, 6).map((department, index) => <Reveal key={department.slug} delay={index * 0.04}><DepartmentCard department={department} /></Reveal>)}</div>
    </Section>

    <Section className="doctors-section tinted-section">
      <Reveal><SectionHeading eyebrow="Meet your care team" title="People make the difference." description="Get to know the sample specialists behind every thoughtful conversation." action={<SectionLink to="/doctors">Meet all doctors</SectionLink>} /></Reveal>
      <div className="doctor-grid doctor-grid-featured">{featuredDoctors.map((doctor, index) => <Reveal key={doctor.id} delay={index * 0.06}><DoctorCard doctor={doctor} /></Reveal>)}</div>
      <DemoNotice />
    </Section>

    <Section className="services-section">
      <Reveal><SectionHeading eyebrow="Care, your way" title="Support shaped around you." description="From everyday questions to specialist visits, find out what each service can offer." action={<SectionLink to="/services">View all services</SectionLink>} /></Reveal>
      <div className="service-grid">{services.slice(0, 3).map((service, index) => <Reveal key={service.slug} delay={index * 0.07}><ServiceCard service={service} /></Reveal>)}</div>
    </Section>

    <Section className="why-section">
      <div className="why-layout">
        <Reveal className="why-image-wrap"><img src={unsplash("photo-1576091160399-112ba8d25d1d", 1100)} alt="Healthcare professionals speaking together in a bright hospital" /><div className="why-image-note"><span className="why-note-icon"><HeartPulse size={24} /></span><span><strong>Care, made human.</strong><small>At every step of the journey</small></span></div></Reveal>
        <Reveal className="why-copy"><span className="eyebrow">The Medix approach</span><h2>Good care starts with feeling heard.</h2><p>We believe a better healthcare experience is built on clear communication, considerate spaces and people who take time to listen.</p><div className="why-points"><div><span>01</span><p><strong>People before process</strong><small>Thoughtful conversations guide each visit.</small></p></div><div><span>02</span><p><strong>Clarity at every step</strong><small>Simple, accessible information to help you prepare.</small></p></div><div><span>03</span><p><strong>Connected expertise</strong><small>Specialists and services working together.</small></p></div></div><ButtonLink to="/about" secondary>Discover our philosophy</ButtonLink></Reveal>
      </div>
    </Section>

    <Section className="facility-feature-section tinted-section">
      <Reveal><SectionHeading eyebrow="Spaces that support care" title="Designed for ease and comfort." description="A glimpse into calm, modern spaces created to make each visit feel more welcoming." action={<SectionLink to="/facilities">Explore facilities</SectionLink>} /></Reveal>
      <div className="facility-feature-row"><Link to="/facilities" className="facility-feature-main"><img src={unsplash(facilities[0].image, 1200)} alt={facilities[0].name} /><span><small>01 / Patient suites</small><strong>Space to rest and recover</strong><ArrowUpRight size={18} /></span></Link><div className="facility-feature-side"><Link to="/facilities"><img src={unsplash(facilities[4].image, 850)} alt={facilities[4].name} /><span>Welcoming arrivals <ArrowUpRight size={16} /></span></Link><Link to="/facilities"><img src={unsplash(facilities[2].image, 850)} alt={facilities[2].name} /><span>Modern diagnostics <ArrowUpRight size={16} /></span></Link></div></div>
    </Section>

    <Section className="steps-section">
      <Reveal><SectionHeading eyebrow="A clear path" title="Care that starts with one step." description="Our demo booking flow helps visitors understand what to expect, from selection to confirmation." align="center" /></Reveal>
      <div className="steps-grid"><div><span>01</span><CalendarDays size={25} /><h3>Choose a department</h3><p>Browse specialties and find the right place to start.</p></div><div><span>02</span><UsersRound size={25} /><h3>Find your specialist</h3><p>Explore sample profiles and choose a preferred doctor.</p></div><div><span>03</span><Check size={25} /><h3>Send a demo request</h3><p>Select a preferred time and review a local confirmation.</p></div></div>
      <p className="center-note">This website is a frontend template. No real appointment is booked.</p>
    </Section>

    <Section className="testimonials-section tinted-section">
      <Reveal><SectionHeading eyebrow="Kind words" title="A little reassurance goes a long way." description="Fictional testimonial examples help you envision your own patient stories." action={<SectionLink to="/testimonials">All testimonials</SectionLink>} /></Reveal>
      <div className="testimonial-grid">{testimonials.slice(0, 3).map((testimonial) => <Reveal key={testimonial.name}><TestimonialCard testimonial={testimonial} /></Reveal>)}</div><DemoNotice>All testimonials and ratings are fictional demonstration content, not real patient endorsements.</DemoNotice>
    </Section>

    <Section className="journal-section">
      <Reveal><SectionHeading eyebrow="The health journal" title="A little more knowledge, every day." description="General educational articles for curious readers. Not a substitute for personal medical advice." action={<SectionLink to="/journal">Visit the journal</SectionLink>} /></Reveal>
      <div className="blog-grid">{articles.slice(0, 3).map((article, index) => <Reveal key={article.slug} delay={index * 0.06}><BlogCard article={article} /></Reveal>)}</div>
    </Section>

    <Section className="home-faq-section tinted-section">
      <div className="split-heading"><div><span className="eyebrow">Good to know</span><h2>Questions, answered simply.</h2><p>For more help, explore the full frequently asked questions and emergency information.</p><ButtonLink to="/faq" secondary>See all FAQs</ButtonLink></div><FAQAccordion items={faqs.slice(0, 4)} /></div>
    </Section>

    <Section className="newsletter-section"><div className="newsletter-box"><div><span className="eyebrow eyebrow-light">Thoughtful updates</span><h2>Wellbeing notes, delivered gently.</h2><p>Get occasional general wellness articles and product updates. This signup is a frontend demo only.</p></div><NewsletterForm /></div></Section>
    <FinalCTA />
  </>;
}

function NewsletterForm() {
  const { notify } = useApp();
  const [email, setEmail] = useState("");
  return <form className="newsletter-form" onSubmit={(event) => { event.preventDefault(); if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { notify("Please enter a valid email address.", "info"); return; } notify("Thanks. This demo does not add you to a mailing list."); setEmail(""); }}><label className="sr-only" htmlFor="newsletter-email">Email address</label><input id="newsletter-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email address" required /><button type="submit" aria-label="Subscribe"><ArrowRight size={19} /></button><small>No emails are sent. You can customize this form for your own platform.</small></form>;
}

function FinalCTA() {
  return <section className="final-cta"><div className="container final-cta-inner"><div><span className="eyebrow eyebrow-light">Your next step starts here</span><h2>Let's make your health a priority.</h2><p>Find a specialist, explore a service or send a demonstration appointment request.</p></div><ButtonLink to="/appointment" secondary>Request an appointment</ButtonLink><span className="final-cta-mark"><HeartPulse size={115} strokeWidth={0.7} /></span></div></section>;
}

export function AboutPage() {
  return <>
    <PageHero eyebrow="About Medix" title="Care with compassion. Built around you." description="An independent sample hospital profile designed for teams who want to make care feel clearer, more connected and more human." image={unsplash("photo-1576091160399-112ba8d25d1d", 1400)} actions={<ButtonLink to="/departments">Explore our departments</ButtonLink>} />
    <Section><div className="about-intro-grid"><div><span className="eyebrow">Our story</span><h2>A thoughtful template for a more human hospital.</h2></div><div><p className="large-copy">Medix is a fictional, customizable healthcare brand. It brings the core parts of a hospital website together: clear service information, specialist profiles, practical booking tools and useful patient resources.</p><p>Every name, doctor profile, statistic, price and patient story in this demonstration is sample content. Make it yours by replacing these details with verified information for your organization.</p><ButtonLink to="/contact" secondary>Talk to our team</ButtonLink></div></div></Section>
    <Section className="history-section tinted-section"><div className="history-grid"><div><span className="eyebrow">A sample timeline</span><h2>Created for care that keeps moving forward.</h2><p>Use this flexible history section to share your organization's milestones. The example below is fictional and easy to replace.</p></div><div className="timeline"><div><span>2008</span><p><strong>A vision takes shape</strong><small>A fictional founding story and a commitment to patient-centred care.</small></p></div><div><span>2014</span><p><strong>Growing together</strong><small>Expanded access to specialty services and a more connected care team.</small></p></div><div><span>2020</span><p><strong>Spaces reimagined</strong><small>Modernized facilities designed for comfort, clarity and collaboration.</small></p></div><div><span>Today</span><p><strong>Care for what comes next</strong><small>Continuing to learn, listen and improve the experience for every visitor.</small></p></div></div></div></Section>
    <Section><SectionHeading eyebrow="What guides us" title="A shared purpose. A clear point of view." description="Three ideas shape how the Medix sample organization shows up for people." /><div className="mission-grid"><article><span>01 / MISSION</span><HeartPulse size={28} /><h3>Our mission</h3><p>Make quality healthcare information easier to find and every patient interaction more considerate.</p></article><article><span>02 / VISION</span><Sparkles size={28} /><h3>Our vision</h3><p>A future where people feel informed, welcomed and supported throughout their healthcare journey.</p></article><article><span>03 / PHILOSOPHY</span><UsersRound size={28} /><h3>Our philosophy</h3><p>Listen carefully, communicate clearly and recognize that each person's needs are different.</p></article></div></Section>
    <Section className="about-values tinted-section"><div className="split-heading"><div><span className="eyebrow">Our values</span><h2>Care is in the details.</h2><p>Use these values as a starting point for your own organization's culture and care commitments.</p></div><div className="value-list"><div><b>01</b><span><strong>Empathy</strong><small>Listen with patience and meet people with kindness.</small></span></div><div><b>02</b><span><strong>Clarity</strong><small>Use plain language and make the next step easy to understand.</small></span></div><div><b>03</b><span><strong>Respect</strong><small>Protect privacy and make room for every person's perspective.</small></span></div><div><b>04</b><span><strong>Learning</strong><small>Keep improving through thoughtful reflection and collaboration.</small></span></div></div></div></Section>
    <Section className="about-facilities-section"><SectionHeading eyebrow="Spaces for care" title="A setting that puts people at ease." description="Illustrative facilities and sample statistics, ready to customize with verified organization information." /><div className="stat-strip about-stat-strip"><Stat value="12" label="Sample departments" detail="Fictional organization" /><Stat value="20+" label="Sample specialists" detail="Fictional profiles" /><Stat value="8" label="Care environments" detail="Illustrative photography" /><Stat value="15+" label="Years in care" detail="Editable sample statistic" /></div><div className="facility-grid about-facility-grid">{facilities.slice(0, 4).map((facility) => <FacilityCard key={facility.name} facility={facility} />)}</div><DemoNotice>All Medix organization details and statistics are fictional sample content.</DemoNotice></Section>
    <Section className="tinted-section"><SectionHeading eyebrow="Why choose us" title="A more considered healthcare experience." description="An example of how to communicate your organization's strengths in a clear, human way." /><div className="detail-benefits"><div><HeartPulse size={24} /><h3>Patient-first perspective</h3><p>Thoughtful communication and a welcoming approach to every interaction.</p></div><div><Stethoscope size={24} /><h3>Connected expertise</h3><p>Clear routes to a broad range of sample specialties and support services.</p></div><div><ShieldCheck size={24} /><h3>Modern, comfortable spaces</h3><p>Illustrative facilities designed to help make a visit feel more straightforward.</p></div></div></Section>
    <Section><SectionHeading eyebrow="Leadership" title="The people behind the sample story." description="Fictional leadership profiles for your team introduction section." /><div className="leadership-grid">{[{ name: "Dr. Elise Morgan", role: "Chief Medical Officer", image: "photo-1559839734-2b71ea197ec2" }, { name: "Dr. Daniel Reynolds", role: "Director of Patient Experience", image: "photo-1612349317150-e413f6a5b16d" }, { name: "Maya Bennett", role: "Director of Care Operations", image: "photo-1594824476967-48c8b964273f" }].map((person) => <div className="leader" key={person.name}><img src={unsplash(person.image, 700)} alt={`Fictional sample portrait of ${person.name}`} /><span className="small-label">Fictional leadership profile</span><h3>{person.name}</h3><p>{person.role}</p></div>)}</div><DemoNotice>Organization, history and leadership are fictional examples for customization.</DemoNotice></Section>
    <FinalCTA />
  </>;
}

export function DepartmentsPage() {
  const [search, setSearch] = useState("");
  const filtered = departments.filter((item) => `${item.name} ${item.description}`.toLowerCase().includes(search.toLowerCase()));
  return <>
    <PageHero eyebrow="Medical departments" title="The right expertise, in one place." description="Explore twelve sample specialties, understand their focus and discover fictional doctors working across the Medix directory." image={unsplash("photo-1576091160550-2173dba999ef", 1300)} />
    <Section><div className="directory-toolbar"><div><span className="eyebrow">12 specialties</span><h2>Find your department</h2></div><label className="search-field"><Search size={19} /><input type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search departments" aria-label="Search departments" /></label></div>
      <div className="department-grid">{filtered.map((department, index) => <Reveal key={department.slug} delay={(index % 4) * 0.04}><DepartmentCard department={department} /></Reveal>)}</div>
      {filtered.length === 0 && <EmptyState title="No departments found" description="Try a different search term." />}</Section>
    <Section className="tinted-section"><div className="split-heading"><div><span className="eyebrow">Need help choosing?</span><h2>Start with a conversation.</h2><p>General department information can help you prepare questions. If you are unsure where to begin, use a local contact route provided by your organization.</p></div><ButtonLink to="/contact">Contact information</ButtonLink></div></Section>
  </>;
}

export function DepartmentDetailsPage() {
  const { slug = "" } = useParams();
  const department = departments.find((item) => item.slug === slug);
  if (!department) return <NotFoundPage />;
  const relatedDoctors = doctors.filter((doctor) => doctor.departmentSlug === slug).slice(0, 4);
  const related = departments.filter((item) => item.slug !== slug).slice(0, 3);
  return <>
    <PageHero eyebrow={`Department / ${department.focus}`} title={`${department.name}, with care at the centre.`} description={department.description} image={unsplash(department.image, 1400)} actions={<ButtonLink to={`/appointment?department=${slug}`}>Request a demo visit</ButtonLink>} />
    <Section><div className="department-detail-intro"><div><span className="eyebrow">A thoughtful approach</span><h2>Specialist support, explained clearly.</h2></div><div><p className="large-copy">The {department.name.toLowerCase()} sample department brings clinical expertise and patient education together in a calm, welcoming environment.</p><p>Every profile and service detail on this page is illustrative. Before publishing, replace it with current, verified information that reflects your real care teams and facilities.</p></div></div><div className="detail-benefits"><div><Icon name={department.icon} size={24} /><h3>Clear information</h3><p>Understand the kinds of conversations and services a department may support.</p></div><div><UsersRound size={24} /><h3>Connected specialists</h3><p>Explore fictional profiles and customize the team details for your organization.</p></div><div><ShieldCheck size={24} /><h3>Thoughtful visits</h3><p>Give people a straightforward way to prepare questions and request a visit.</p></div></div></Section>
    <Section className="tinted-section"><SectionHeading eyebrow="Sample care pathways" title="Services offered" description="Replace these general examples with a clinically reviewed list of services for your department." /><div className="service-list-columns">{["Initial consultations and care conversations", "Preventive health education", "Diagnostic service coordination", "Specialist follow-up information", "Patient and family support resources", "Referral and care navigation"].map((item, index) => <div key={item}><span>0{index + 1}</span>{item}<Check size={17} /></div>)}</div></Section>
    <Section><SectionHeading eyebrow="Department facilities" title="Spaces to support the patient journey." description="Illustrative facilities for your department detail template." /><div className="facility-grid">{facilities.slice(0, 2).map((facility) => <FacilityCard key={facility.name} facility={facility} />)}</div></Section>
    <Section><SectionHeading eyebrow="Meet the team" title={`Sample ${department.name.toLowerCase()} specialists`} description="All doctors shown are fictional example profiles." action={<SectionLink to="/doctors">View full directory</SectionLink>} /><div className="doctor-grid">{relatedDoctors.map((doctor) => <DoctorCard key={doctor.id} doctor={doctor} />)}</div><DemoNotice /></Section>
    <Section className="faq-detail-section tinted-section"><div className="split-heading"><div><span className="eyebrow">Department FAQs</span><h2>Some helpful starting points.</h2><p>General information only. A qualified healthcare professional can answer questions about your personal circumstances.</p></div><FAQAccordion items={[{ question: `What does ${department.name.toLowerCase()} focus on?`, answer: department.description }, { question: "How do I meet a specialist?", answer: "Use the demo appointment request flow to explore sample visit selection. It does not book a real appointment." }, { question: "Are these doctors real?", answer: "No. Every doctor in this template is fictional sample data." }]} /></div></Section>
    <Section><SectionHeading eyebrow="Explore more" title="Related departments" /><div className="department-grid department-grid-3">{related.map((item) => <DepartmentCard key={item.slug} department={item} />)}</div></Section><FinalCTA />
  </>;
}

export function DoctorsPage() {
  const [params] = useSearchParams();
  const [search, setSearch] = useState(params.get("search") || "");
  const [department, setDepartment] = useState("All departments");
  const [specialty, setSpecialty] = useState("All specialties");
  const [experience, setExperience] = useState("Any experience");
  const [sort, setSort] = useState("Recommended");
  const [page, setPage] = useState(1);
  const perPage = 8;

  useEffect(() => { setSearch(params.get("search") || ""); }, [params]);
  const filtered = useMemo(() => {
    let result = doctors.filter((doctor) => {
      const matchesSearch = `${doctor.name} ${doctor.specialty} ${doctor.department}`.toLowerCase().includes(search.toLowerCase());
      const matchesDepartment = department === "All departments" || doctor.department === department;
      const matchesSpecialty = specialty === "All specialties" || doctor.specialty === specialty;
      const matchesExperience = experience === "Any experience" || (experience === "10+ years" ? doctor.experience >= 10 : doctor.experience < 10);
      return matchesSearch && matchesDepartment && matchesSpecialty && matchesExperience;
    });
    if (sort === "Most experienced") result = [...result].sort((a, b) => b.experience - a.experience);
    if (sort === "Lowest sample fee") result = [...result].sort((a, b) => a.fee - b.fee);
    if (sort === "Name A-Z") result = [...result].sort((a, b) => a.name.localeCompare(b.name));
    return result;
  }, [search, department, specialty, experience, sort]);
  const pages = Math.max(1, Math.ceil(filtered.length / perPage));
  const visible = filtered.slice((page - 1) * perPage, page * perPage);
  const updateSearch = (value: string) => { setSearch(value); setPage(1); };

  return <>
    <PageHero eyebrow="Doctor directory" title="Find a doctor who fits your needs." description="Search sample profiles by name, specialty and department. Every doctor and availability label is fictional demonstration content." image={unsplash("photo-1582750433449-648ed127bb54", 1300)} />
    <Section className="doctor-directory-section"><div className="directory-header"><div><span className="eyebrow">Fictional sample directory</span><h2>{filtered.length} specialists to explore</h2><p>Use the filters to narrow your search and find a profile to learn more about.</p></div><label className="search-field doctor-search"><Search size={19} /><input type="search" value={search} onChange={(e) => updateSearch(e.target.value)} placeholder="Search doctor, specialty..." aria-label="Search doctors" /></label></div>
      <div className="filter-toolbar"><label>Department<select value={department} onChange={(e) => { setDepartment(e.target.value); setPage(1); }}><option>All departments</option>{departments.map((item) => <option key={item.slug}>{item.name}</option>)}</select></label><label>Specialty<select value={specialty} onChange={(e) => { setSpecialty(e.target.value); setPage(1); }}><option>All specialties</option>{[...new Set(doctors.map((item) => item.specialty))].map((item) => <option key={item}>{item}</option>)}</select></label><label>Experience<select value={experience} onChange={(e) => { setExperience(e.target.value); setPage(1); }}><option>Any experience</option><option>Under 10 years</option><option>10+ years</option></select></label><label>Sort by<select value={sort} onChange={(e) => setSort(e.target.value)}><option>Recommended</option><option>Most experienced</option><option>Lowest sample fee</option><option>Name A-Z</option></select></label><button className="filter-reset" type="button" onClick={() => { setDepartment("All departments"); setSpecialty("All specialties"); setExperience("Any experience"); setSort("Recommended"); updateSearch(""); }}>Reset filters</button></div>
      {visible.length ? <div className="doctor-grid">{visible.map((doctor) => <DoctorCard key={doctor.id} doctor={doctor} />)}</div> : <EmptyState title="No doctors match your search" description="Try changing the search term or clearing one of the filters." action={<button className="button button-secondary" onClick={() => { setDepartment("All departments"); setSpecialty("All specialties"); setExperience("Any experience"); updateSearch(""); }}>Clear filters <X size={16} /></button>} />}
      {filtered.length > perPage && <Pagination page={page} pages={pages} setPage={setPage} />}
      <DemoNotice />
    </Section>
  </>;
}

function Pagination({ page, pages, setPage }: { page: number; pages: number; setPage: (page: number) => void }) {
  return <div className="pagination"><button type="button" aria-label="Previous page" disabled={page === 1} onClick={() => setPage(page - 1)}><ChevronLeft size={17} /></button>{Array.from({ length: pages }, (_, index) => index + 1).map((number) => <button className={page === number ? "page-active" : ""} type="button" key={number} onClick={() => setPage(number)} aria-current={page === number ? "page" : undefined}>{number}</button>)}<button type="button" aria-label="Next page" disabled={page === pages} onClick={() => setPage(page + 1)}><ChevronRight size={17} /></button></div>;
}

export function DoctorProfilePage() {
  const { slug = "" } = useParams();
  const doctor = doctors.find((item) => item.slug === slug);
  const { addRecentlyViewed } = useApp();
  useEffect(() => { if (doctor) addRecentlyViewed(doctor.id); }, [doctor, addRecentlyViewed]);
  if (!doctor) return <NotFoundPage />;
  const related = doctors.filter((item) => item.department === doctor.department && item.id !== doctor.id).slice(0, 3);
  return <>
    <section className="doctor-profile-hero"><div className="container doctor-profile-layout"><div className="doctor-profile-image"><img src={doctor.image} alt={`Fictional sample portrait of ${doctor.name}`} /><span className="availability"><i /> {doctor.availability}</span></div><div className="doctor-profile-copy"><span className="eyebrow">Fictional doctor profile / {doctor.department}</span><h1>{doctor.name}</h1><p className="doctor-profile-specialty">{doctorSpecialty(doctor.department)} <span>·</span> {doctor.department}</p><div className="profile-rating"><strong>★ {doctor.rating}</strong><span>Example rating for demonstration</span></div><p>{doctor.bio}</p><div className="doctor-profile-facts"><div><small>Experience</small><strong>{doctor.experience} years</strong></div><div><small>Qualifications</small><strong>{doctor.qualification}</strong></div><div><small>Sample consultation fee</small><strong>${doctor.fee}</strong></div></div><div className="hero-actions"><ButtonLink to={`/appointment?department=${doctor.departmentSlug}&doctor=${doctor.id}`}>Request a demo visit</ButtonLink><ButtonLink to="/doctors" secondary>Back to directory</ButtonLink></div></div></div></section>
    <Section><div className="doctor-details-grid"><div><span className="eyebrow">About the doctor</span><h2>A personal approach to specialist care.</h2><p className="large-copy">{doctor.bio}</p><p>This sample biography is intentionally fictional. Replace it with reviewed, approved information before using the template for a real organization.</p><div className="expertise-list"><h3>Areas of expertise</h3><div>{doctor.expertise.map((item) => <span key={item}><Check size={15} />{item}</span>)}</div></div><div className="expertise-list"><h3>Languages</h3><div>{doctor.languages.map((item) => <span key={item}>{item}</span>)}</div></div></div><aside className="profile-schedule"><span className="eyebrow">Example availability</span><h3>Plan a preferred time</h3><p>Choose from the sample demo schedule in the appointment flow.</p><div className="schedule-days">{["MON", "TUE", "WED", "THU", "FRI"].map((day, index) => <div key={day}><small>{day}</small><strong>{["09:00", "10:30", "13:00", "14:30", "16:00"][index]}</strong></div>)}</div><p className="schedule-note"><Clock3 size={16} /> Availability shown is fictional sample content.</p><ButtonLink to={`/appointment?department=${doctor.departmentSlug}&doctor=${doctor.id}`}>Request a demo appointment</ButtonLink></aside></div><DemoNotice /></Section>
    <Section className="tinted-section"><SectionHeading eyebrow="More from this team" title="Related specialists" action={<SectionLink to="/doctors">All doctors</SectionLink>} /><div className="doctor-grid">{related.map((item) => <DoctorCard key={item.id} doctor={item} />)}</div></Section><FinalCTA />
  </>;
}

export function ServicesPage() {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState("All services");
  const filtered = services.filter((service) => (`${service.name} ${service.description}`).toLowerCase().includes(query.toLowerCase()) && (group === "All services" || service.name.toLowerCase().includes(group.toLowerCase())));
  return <>
    <PageHero eyebrow="Medical services" title="Helpful care, clearly explained." description="A sample directory of consultations, preventive care, diagnostics and more. Learn what to expect before taking your next step." image={unsplash("photo-1584515933487-779824d29309", 1300)} />
    <Section><div className="directory-toolbar"><div><span className="eyebrow">Care and support</span><h2>Explore our services</h2></div><label className="search-field"><Search size={19} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search services" aria-label="Search services" /></label></div><div className="service-filter-tabs">{["All services", "Consultations", "Preventive", "Diagnostic", "Care"].map((tab) => <button key={tab} className={group === tab ? "tab-active" : ""} onClick={() => setGroup(tab)}>{tab}</button>)}</div><div className="service-grid">{filtered.map((service) => <ServiceCard key={service.slug} service={service} />)}</div>{filtered.length === 0 && <EmptyState title="No services found" description="Try a different word or explore all services." action={<button className="button button-secondary" onClick={() => { setGroup("All services"); setQuery(""); }}>Show all services <ArrowRight size={16} /></button>} />}<DemoNotice>Service information is general, fictional demonstration content and is not medical advice.</DemoNotice></Section>
    <Section className="service-process-section tinted-section"><SectionHeading eyebrow="What to expect" title="A little clarity before you visit." description="A sample process to help visitors understand how a care conversation may flow." /><div className="steps-grid"><div><span>01</span><Search size={25} /><h3>Explore information</h3><p>Review the service summary and questions you may want to ask.</p></div><div><span>02</span><CalendarDays size={25} /><h3>Choose a preferred time</h3><p>Use the demo request flow to choose a department and sample time.</p></div><div><span>03</span><UsersRound size={25} /><h3>Speak with your care team</h3><p>For real care, contact your local provider using verified details.</p></div></div></Section><FinalCTA />
  </>;
}

export function ServiceDetailsPage() {
  const { slug = "" } = useParams();
  const service = services.find((item) => item.slug === slug);
  if (!service) return <NotFoundPage />;
  const related = services.filter((item) => item.slug !== slug).slice(0, 3);
  const relatedDoctors = doctors.slice(0, 3);
  return <>
    <PageHero eyebrow={`Service / ${service.name}`} title={`${service.name}, with people in mind.`} description={service.description} image={unsplash(service.image, 1400)} actions={<ButtonLink to="/appointment">Request a demo visit</ButtonLink>} />
    <Section><div className="service-detail-layout"><div><span className="eyebrow">About this service</span><h2>Information to help you feel prepared.</h2><p className="large-copy">{service.description}</p><p>This overview describes a fictional example of how a healthcare service page can explain the experience in clear, general language. It does not provide diagnosis or individualized treatment recommendations.</p><h3 className="detail-subhead">What people may value</h3><ul className="check-list">{service.benefits.map((benefit) => <li key={benefit}><Check size={17} />{benefit}</li>)}</ul></div><aside className="service-process-box"><span className="service-icon-large"><Icon name={service.icon} size={32} /></span><h3>A general visit overview</h3><ol><li><span>1</span><p><strong>Before your visit</strong><small>Review the information and prepare any questions you may have.</small></p></li><li><span>2</span><p><strong>During your visit</strong><small>A qualified professional can discuss the service and your circumstances.</small></p></li><li><span>3</span><p><strong>After your visit</strong><small>Follow any guidance given directly by your own care team.</small></p></li></ol><DemoNotice>Every service path varies. Contact your local provider for current details.</DemoNotice></aside></div></Section>
    <Section className="tinted-section"><SectionHeading eyebrow="Related specialists" title="Explore sample care teams" action={<SectionLink to="/doctors">Meet the doctors</SectionLink>} /><div className="doctor-grid doctor-grid-3">{relatedDoctors.map((doctor) => <DoctorCard key={doctor.id} doctor={doctor} />)}</div></Section>
    <Section><SectionHeading eyebrow="Explore further" title="Related services" /><div className="service-grid">{related.map((item) => <ServiceCard key={item.slug} service={item} />)}</div></Section>
    <Section className="faq-detail-section tinted-section"><div className="split-heading"><div><span className="eyebrow">Service FAQs</span><h2>Before you get started.</h2><p>Questions about a real medical service should be discussed with a qualified provider.</p></div><FAQAccordion items={[{ question: "Is this service available at a real hospital?", answer: "This page is a template demonstration and does not describe a specific healthcare organization." }, { question: "How can I request more information?", answer: "Use the contact page form to explore a frontend-only demo. No message is delivered." }, { question: "Is this personal medical advice?", answer: "No. This page contains general information only and is not a substitute for medical advice." }]} /></div></Section><FinalCTA />
  </>;
}

const wizardSteps = ["Department", "Doctor", "Date", "Time", "Your details", "Review"];
const timeOptions = ["09:00 AM", "10:30 AM", "11:45 AM", "01:00 PM", "02:30 PM", "04:00 PM"];

export function AppointmentPage() {
  const [params] = useSearchParams();
  const { addAppointment } = useApp();
  const initialDepartment = departments.find((item) => item.slug === params.get("department"))?.name || "";
  const initialDoctor = params.get("doctor") || "";
  const [step, setStep] = useState(0);
  const [request, setRequest] = useState({ department: initialDepartment, doctor: initialDoctor, date: "", time: "", name: "", email: "" });
  const [error, setError] = useState("");
  const filteredDoctors = doctors.filter((doctor) => !request.department || doctor.department === request.department);
  const update = (key: keyof typeof request, value: string) => { setRequest((current) => ({ ...current, [key]: value, ...(key === "department" ? { doctor: "" } : {}) })); setError(""); };
  const minDate = new Date(Date.now() + 86400000).toISOString().slice(0, 10);

  const next = () => {
    let message = "";
    if (step === 0 && !request.department) message = "Choose a department to continue.";
    if (step === 1 && !request.doctor) message = "Choose a sample doctor to continue.";
    if (step === 2 && !request.date) message = "Choose a preferred date to continue.";
    if (step === 3 && !request.time) message = "Choose a demonstration time to continue.";
    if (step === 4 && (!request.name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(request.email))) message = "Add your name and a valid email address to continue.";
    if (message) { setError(message); return; }
    setError("");
    if (step === 5) {
      const doctor = doctors.find((item) => item.id === request.doctor);
      addAppointment({ ...request, doctor: doctor?.name || request.doctor });
      setStep(6);
      return;
    }
    setStep((current) => Math.min(current + 1, 6));
  };
  const reset = () => { setStep(0); setRequest({ department: "", doctor: "", date: "", time: "", name: "", email: "" }); setError(""); };
  const doctor = doctors.find((item) => item.id === request.doctor);

  return <>
    <PageHero eyebrow="Appointment request" title="A preferred visit, one step at a time." description="Choose a department, select a fictional specialist and send a frontend-only demo request. No real appointment is created." />
    <Section className="appointment-section"><div className="appointment-heading"><div><span className="eyebrow">Request a visit</span><h2>{step === 6 ? "Your request is ready." : "Let's make a plan."}</h2><p>Only contact details are requested. Please do not enter medical history or sensitive health information.</p></div><DemoNotice>No real appointment is booked. This demo stores data in this browser only.</DemoNotice></div>
      <div className="appointment-layout">
        <div className="wizard-panel">
          {step < 6 && <><div className="wizard-topline"><span className="eyebrow">Demo request / step {step + 1} of 6</span>{step > 0 && <button className="wizard-cancel" type="button" onClick={reset}>Cancel and reset <X size={14} /></button>}</div><div className="wizard-progress" aria-label={`Step ${step + 1} of 6`}>{wizardSteps.map((item, index) => <div className={index <= step ? "progress-active" : ""} key={item}><span>{index < step ? <Check size={14} /> : index + 1}</span><small>{item}</small></div>)}</div></>}
          <AnimatePresence mode="wait">
            {step === 0 && <motion.div key="department" className="wizard-step" initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -14 }}><span className="step-count">STEP 01</span><h3>What kind of care are you looking for?</h3><p>Start with the department that feels closest to your needs.</p><div className="choice-grid">{departments.map((item) => <button type="button" key={item.slug} className={`choice-button ${request.department === item.name ? "choice-selected" : ""}`} onClick={() => update("department", item.name)}><span style={{ background: item.color }}><Icon name={item.icon} size={19} /></span><strong>{item.name}</strong>{request.department === item.name && <Check size={16} />}</button>)}</div></motion.div>}
            {step === 1 && <motion.div key="doctor" className="wizard-step" initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -14 }}><span className="step-count">STEP 02</span><h3>Choose a sample specialist.</h3><p>These doctor profiles are fictional examples for the template.</p><div className="doctor-choice-grid">{filteredDoctors.map((item) => <button type="button" className={`doctor-choice ${request.doctor === item.id ? "choice-selected" : ""}`} key={item.id} onClick={() => update("doctor", item.id)}><img src={item.image} alt="" /><span><strong>{item.name}</strong><small>{doctorSpecialty(item.department)} · {item.experience} years</small><small className="doctor-choice-fee">Sample fee ${item.fee}</small></span>{request.doctor === item.id && <Check size={17} />}</button>)}</div></motion.div>}
            {step === 2 && <motion.div key="date" className="wizard-step" initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -14 }}><span className="step-count">STEP 03</span><h3>Choose a preferred date.</h3><p>Dates are placeholders and don't reflect a real clinic schedule.</p><label className="date-picker-label">Preferred date<CalendarDays size={18} /><input type="date" min={minDate} value={request.date} onChange={(e) => update("date", e.target.value)} /></label><div className="date-note"><Clock3 size={16} /> Available demo dates are shown from tomorrow onwards.</div></motion.div>}
            {step === 3 && <motion.div key="time" className="wizard-step" initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -14 }}><span className="step-count">STEP 04</span><h3>Pick a demonstration time.</h3><p>Choose one preferred time to include with your sample request.</p><div className="time-slot-grid">{timeOptions.map((time) => <button key={time} type="button" className={request.time === time ? "time-selected" : ""} onClick={() => update("time", time)}><Clock3 size={15} />{time}</button>)}</div><TimeBadge>Times are demonstration content only</TimeBadge></motion.div>}
            {step === 4 && <motion.div key="contact" className="wizard-step" initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -14 }}><span className="step-count">STEP 05</span><h3>Where can a sample confirmation be shown?</h3><p>Contact details stay in your browser and are not sent anywhere.</p><div className="form-grid contact-grid"><label>Full name<input autoComplete="name" value={request.name} onChange={(e) => update("name", e.target.value)} placeholder="Your name" required /></label><label>Email address<input autoComplete="email" type="email" value={request.email} onChange={(e) => update("email", e.target.value)} placeholder="you@example.com" required /></label></div><p className="privacy-hint"><ShieldCheck size={16} /> Do not enter medical records, health history or other sensitive information.</p></motion.div>}
            {step === 5 && <motion.div key="review" className="wizard-step" initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -14 }}><span className="step-count">STEP 06</span><h3>Review your demo request.</h3><p>Nothing is booked until you choose to save this demonstration request.</p><div className="review-list"><div><span>Department</span><strong>{request.department}</strong></div><div><span>Sample doctor</span><strong>{doctor?.name || "Not selected"}</strong></div><div><span>Preferred date</span><strong>{request.date || "Not selected"}</strong></div><div><span>Preferred time</span><strong>{request.time || "Not selected"}</strong></div><div><span>Contact</span><strong>{request.name} / {request.email}</strong></div></div><DemoNotice>This confirmation is local only. No request is sent to a healthcare provider.</DemoNotice></motion.div>}
            {step === 6 && <motion.div key="confirmed" className="wizard-confirmed" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}><span className="confirmed-icon"><Check size={30} /></span><span className="eyebrow">Frontend confirmation</span><h3>Demo request saved.</h3><p>Your sample request for <strong>{doctor?.name || "your selected doctor"}</strong> has been saved in this browser. It is not a real appointment and no one has been notified.</p><div className="confirmed-summary"><span>{request.department}</span><span>{request.date} at {request.time}</span><span>{request.name}</span></div><div className="hero-actions"><Link className="button" to="/dashboard">View demo dashboard <ArrowRight size={17} /></Link><button className="button button-secondary" type="button" onClick={reset}>Start another request</button></div></motion.div>}
          </AnimatePresence>
          {error && <p className="form-error" role="alert">{error}</p>}
          {step < 6 && <div className="wizard-actions">{step > 0 ? <button type="button" className="button button-quiet" onClick={() => { setError(""); setStep((current) => current - 1); }}><ArrowLeft size={17} /> Previous</button> : <button type="button" className="button button-quiet" onClick={reset}>Cancel / reset</button>}<button type="button" className="button" onClick={next}>{step === 5 ? "Save demo request" : "Continue"}<ArrowRight size={17} /></button></div>}
        </div>
        {step < 6 && <aside className="appointment-summary"><span className="eyebrow">Your summary</span><h3>Request overview</h3><p>A quick review of your selected sample details.</p><div className="summary-illustration"><CalendarDays size={31} /></div><dl><div><dt>Department</dt><dd>{request.department || "Choose a department"}</dd></div><div><dt>Sample doctor</dt><dd>{doctor?.name || "Not selected"}</dd></div><div><dt>Date & time</dt><dd>{request.date ? `${request.date}${request.time ? ` / ${request.time}` : ""}` : "Choose a preferred time"}</dd></div><div><dt>Contact</dt><dd>{request.name || "Not provided"}</dd></div></dl><div className="summary-foot"><ShieldCheck size={16} /> Demo request only. No medical data is collected.</div></aside>}
      </div>
    </Section>
  </>;
}

const activityData = [{ day: "Mon", value: 2 }, { day: "Tue", value: 4 }, { day: "Wed", value: 3 }, { day: "Thu", value: 5 }, { day: "Fri", value: 3 }, { day: "Sat", value: 6 }, { day: "Sun", value: 4 }];
const dashboardLinks = [["Overview", "/dashboard"], ["My appointments", "/dashboard/appointments"], ["Saved doctors", "/dashboard/saved"], ["Medical services", "/dashboard/services"], ["Profile", "/dashboard/profile"], ["Settings", "/dashboard/settings"]];

export function DashboardPage() {
  const { tab = "overview" } = useParams();
  const { appointments, favorites, patientName, setPatientName, recentlyViewed, notify } = useApp();
  const [profileName, setProfileName] = useState(patientName);
  const [email, setEmail] = useState("alex.morgan@example.com");
  const currentTitle = tab === "overview" ? "Overview" : dashboardLinks.find(([, path]) => path.endsWith(`/${tab}`))?.[0] || "Overview";
  const savedDoctors = doctors.filter((doctor) => favorites.includes(doctor.id));
  const recentDoctors = recentlyViewed.map((id) => doctors.find((doctor) => doctor.id === id)).filter((doctor): doctor is (typeof doctors)[number] => !!doctor);
  const todayDate = new Date();
  const todayKey = new Date(todayDate.getTime() - todayDate.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  const upcomingRequests = appointments.filter((item) => item.date >= todayKey);
  const pastRequests = appointments.filter((item) => item.date < todayKey);

  const overviewContent = <>
    <div className="dashboard-stats">
      <div><span>Saved doctors</span><strong>{favorites.length.toString().padStart(2, "0")}</strong><small>Personalized favorites</small></div>
      <div><span>Demo requests</span><strong>{appointments.length.toString().padStart(2, "0")}</strong><small>Saved in this browser</small></div>
      <div><span>Recently viewed</span><strong>{recentlyViewed.length.toString().padStart(2, "0")}</strong><small>Sample doctor profiles</small></div>
    </div>
    <div className="dashboard-overview-grid">
      <section className="dashboard-panel activity-panel">
        <div className="panel-heading"><div><span className="eyebrow">Your activity</span><h2>Demo interactions</h2></div><span className="sample-tag">Illustrative</span></div>
        <p className="panel-description">An illustrative activity view for the dashboard layout. It is not health data.</p>
        <div className="chart-wrap"><ResponsiveContainer width="100%" height="100%"><AreaChart data={activityData} margin={{ top: 10, right: 12, left: -22, bottom: 0 }}><defs><linearGradient id="activityGradient" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#2476c7" stopOpacity={0.22} /><stop offset="100%" stopColor="#2476c7" stopOpacity={0.01} /></linearGradient></defs><CartesianGrid strokeDasharray="3 5" vertical={false} stroke="var(--line)" /><XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: "var(--muted)", fontSize: 11 }} /><YAxis hide /><Tooltip contentStyle={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: 10, color: "var(--text)" }} /><Area type="monotone" dataKey="value" name="Demo clicks" stroke="#2476c7" strokeWidth={2.5} fill="url(#activityGradient)" /></AreaChart></ResponsiveContainer></div>
      </section>
      <section className="dashboard-panel appointment-panel">
        <div className="panel-heading"><div><span className="eyebrow">Your appointments</span><h2>Upcoming demo requests</h2></div><Link to="/dashboard/appointments">See all <ArrowRight size={15} /></Link></div>
        {upcomingRequests.length ? upcomingRequests.slice(0, 2).map((item) => <div className="appointment-row" key={item.id}><span className="appointment-row-icon"><CalendarDays size={19} /></span><span><strong>{item.department}</strong><small>{item.doctor} / {item.date} / {item.time}</small></span><span className="pending-label">Demo</span></div>) : <EmptyState title="No upcoming demo requests" description="Your local appointment request examples will appear here." action={<Link className="text-link" to="/appointment">Start a request <ArrowRight size={15} /></Link>} />}
      </section>
    </div>
    <section className="dashboard-panel dashboard-lower-panel past-appointments-panel"><div className="panel-heading"><div><span className="eyebrow">Your history</span><h2>Past demo requests</h2></div><span className="sample-tag">Not medical records</span></div>{pastRequests.length ? pastRequests.slice(0, 3).map((item) => <div className="appointment-row" key={item.id}><span className="appointment-row-icon"><CalendarDays size={19} /></span><span><strong>{item.department}</strong><small>{item.doctor} / {item.date} / {item.time}</small></span><span className="pending-label">Demo</span></div>) : <p className="muted-copy">Past sample requests will appear here when a selected demonstration date has passed.</p>}</section>
    <section className="dashboard-panel dashboard-lower-panel"><div className="panel-heading"><div><span className="eyebrow">Recently viewed</span><h2>Pick up where you left off</h2></div><Link to="/doctors">Browse doctors <ArrowRight size={15} /></Link></div>{recentDoctors.length ? <div className="recent-doctor-row">{recentDoctors.slice(0, 3).map((doctor) => <Link to={`/doctors/${doctor.slug}`} key={doctor.id}><img src={doctor.image} alt="" /><span><strong>{doctor.name}</strong><small>{doctor.specialty}</small></span><ArrowUpRight size={16} /></Link>)}</div> : <p className="muted-copy">Doctor profiles you visit will appear here. <Link to="/doctors">Browse sample doctors</Link>.</p>}</section>
  </>;

  let pageContent: ReactNode = overviewContent;
  if (tab === "appointments") pageContent = <section className="dashboard-panel dashboard-page-panel"><div className="panel-heading"><div><span className="eyebrow">Your saved requests</span><h2>My appointments</h2></div><Link className="button" to="/appointment">New request <ArrowRight size={16} /></Link></div>{appointments.length ? <div className="dashboard-list">{appointments.map((item) => <div className="appointment-row" key={item.id}><span className="appointment-row-icon"><CalendarDays size={19} /></span><span><strong>{item.doctor}</strong><small>{item.department} / {item.date} at {item.time}</small><small>Contact: {item.name} / {item.email}</small></span><span className="pending-label">Demo request</span></div>)}</div> : <EmptyState title="No demo appointments" description="When you complete the request wizard, it will show up here." action={<ButtonLink to="/appointment">Request a demo visit</ButtonLink>} />}</section>;
  if (tab === "saved") pageContent = <section className="dashboard-page-panel"><div className="panel-heading"><div><span className="eyebrow">Saved for later</span><h2>Your doctors</h2></div><Link to="/doctors" className="text-link">Find a doctor <ArrowRight size={15} /></Link></div>{savedDoctors.length ? <div className="doctor-grid doctor-grid-3">{savedDoctors.map((doctor) => <DoctorCard doctor={doctor} key={doctor.id} />)}</div> : <EmptyState title="No saved doctors yet" description="Save a sample doctor from the directory and their profile will be kept here." action={<ButtonLink to="/doctors">Explore doctors</ButtonLink>} />}</section>;
  if (tab === "services") pageContent = <section className="dashboard-page-panel"><div className="panel-heading"><div><span className="eyebrow">Explore care</span><h2>Medical services</h2></div><Link to="/services" className="text-link">Full directory <ArrowRight size={15} /></Link></div><div className="service-grid service-grid-dashboard">{services.slice(0, 3).map((service) => <ServiceCard key={service.slug} service={service} />)}</div></section>;
  if (tab === "profile") pageContent = <section className="dashboard-panel dashboard-page-panel profile-edit-panel"><span className="eyebrow">Editable sample profile</span><h2>Patient information</h2><p>Update this demo profile. Changes are stored locally in this browser and do not create an account.</p><form className="form-grid" onSubmit={(event) => { event.preventDefault(); setPatientName(profileName.trim() || "Alex Morgan"); notify("Demo profile updated in this browser."); }}><label>Full name<input value={profileName} onChange={(e) => setProfileName(e.target.value)} required /></label><label>Email address<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></label><label>Account type<input value="Sample patient" readOnly /></label><label>Profile note<input value="No medical records are stored" readOnly /></label><button className="button" type="submit">Save profile <Check size={16} /></button></form></section>;
  if (tab === "settings") pageContent = <section className="dashboard-panel dashboard-page-panel settings-panel"><span className="eyebrow">Your preferences</span><h2>Dashboard settings</h2><p>Preferences are stored locally in this browser.</p><div className="setting-row"><span><strong>Display theme</strong><small>Switch between the light and dark Medix palette.</small></span><ThemePreference /></div><div className="setting-row"><span><strong>Demo data</strong><small>Saved doctors, requests and profile details live in local storage only.</small></span><button className="button button-secondary" onClick={() => { localStorage.removeItem("mcp-appointments"); localStorage.removeItem("mcp-favorites"); localStorage.removeItem("mcp-recent-doctors"); window.location.reload(); }}>Reset demo data <X size={16} /></button></div></section>;

  return <div className="dashboard-page">
    <div className="container dashboard-shell">
      <aside className="dashboard-sidebar">
        <Link to="/dashboard" className="dashboard-brand"><span className="brand-symbol"><HeartPulse size={22} /></span><strong>Patient space</strong></Link>
        <span className="dashboard-label">YOUR DEMO ACCOUNT</span>
        <nav aria-label="Patient dashboard navigation">{dashboardLinks.map(([label, path], index) => <NavLink end={path === "/dashboard"} className={({ isActive }) => isActive ? "dashboard-nav-active" : ""} to={path} key={path}><span className="dashboard-nav-index">0{index + 1}</span>{label}</NavLink>)}</nav>
        <div className="dashboard-sidebar-foot"><span className="sidebar-avatar">{patientName.charAt(0)}</span><span><strong>{patientName}</strong><small>Sample patient profile</small></span><Link to="/login" aria-label="Edit demo profile"><ArrowUpRight size={16} /></Link></div>
      </aside>
      <div className="dashboard-content">
        <div className="dashboard-topline"><div><span className="eyebrow">Patient dashboard / {currentTitle}</span><h1>{tab === "overview" ? `Welcome back, ${patientName.split(" ")[0]}.` : currentTitle}</h1></div><Link to="/appointment" className="button"><CalendarDays size={17} /> New demo request</Link></div>
        <DemoNotice>Sample patient information and interactions only. This dashboard does not contain real medical records.</DemoNotice>
        {pageContent}
      </div>
    </div>
  </div>;
}

function ThemePreference() { const { theme, toggleTheme } = useApp(); return <button className="button button-secondary" onClick={toggleTheme}>{theme === "light" ? "Light" : "Dark"} theme <ArrowRight size={16} /></button>; }

export function FacilitiesPage() {
  const [selected, setSelected] = useState<number | null>(null);
  useEffect(() => {
    if (selected === null) return;
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setSelected(null); };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [selected]);
  return <>
    <PageHero eyebrow="Facilities & equipment" title="Thoughtful spaces for every part of care." description="Explore illustrative photography of patient rooms, diagnostics, clinical spaces and welcoming shared areas." image={unsplash("photo-1519494026892-80bbd2d6fd0d", 1300)} />
    <Section><div className="directory-toolbar"><div><span className="eyebrow">A look around</span><h2>Our spaces</h2></div><DemoNotice>Facility images are licensed illustrative photography and do not represent a specific hospital.</DemoNotice></div><div className="facility-grid">{facilities.map((facility, index) => <div className="facility-gallery-item" key={facility.name}><FacilityCard facility={facility} /><button type="button" className="facility-view-button" onClick={() => setSelected(index)}>View details <ArrowUpRight size={16} /></button></div>)}</div></Section>
    <AnimatePresence>{selected !== null && <motion.div className="modal-backdrop" role="presentation" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) setSelected(null); }}><motion.div className="facility-modal" role="dialog" aria-modal="true" aria-labelledby="facility-modal-title" initial={{ y: 16, scale: 0.98 }} animate={{ y: 0, scale: 1 }} exit={{ y: 12, scale: 0.98 }}><button className="modal-close" type="button" onClick={() => setSelected(null)} aria-label="Close facility details"><X size={20} /></button><img src={unsplash(facilities[selected].image, 1400)} alt={facilities[selected].name} /><div><span className="eyebrow">Facility / Medix</span><h2 id="facility-modal-title">{facilities[selected].name}</h2><p>{facilities[selected].description} This is an illustrative facility example for customization.</p></div></motion.div></motion.div>}</AnimatePresence>
    <Section className="tinted-section"><div className="split-heading"><div><span className="eyebrow">Plan your visit</span><h2>Make the first visit feel easier.</h2><p>Replace these sample facility notes with accessibility information, wayfinding guidance and verified visitor details.</p></div><ButtonLink to="/contact">Ask about a visit</ButtonLink></div></Section>
  </>;
}

export function PackagesPage() {
  return <>
    <PageHero eyebrow="Pricing & health packages" title="Clear choices for different needs." description="Explore three customizable package examples. All services, prices and inclusions are demonstration content only." image={unsplash("photo-1505751172876-fa1923c5c528", 1300)} />
    <Section><div className="package-intro"><div><span className="eyebrow">Sample packages</span><h2>Choose a starting point.</h2></div><DemoNotice>Prices are illustrative and do not represent a purchase or actual healthcare service.</DemoNotice></div><div className="package-grid">{packages.map((plan, index) => <PackageCard plan={plan} index={index} key={plan.name} />)}</div></Section>
    <Section className="tinted-section"><SectionHeading eyebrow="At a glance" title="Compare sample package features" description="An editable comparison layout for your own service and pricing details." /><div className="comparison-table-wrap"><table className="comparison-table"><thead><tr><th scope="col">Included example</th>{packages.map((plan) => <th scope="col" key={plan.name}>{plan.name}<small>{plan.price} demo price</small></th>)}</tr></thead><tbody>{["General consultation information", "Basic checkup overview", "Specialist consultation information", "Diagnostic package examples", "Preventive care overview", "Wellness coordination information"].map((feature, index) => <tr key={feature}><th scope="row">{feature}</th>{packages.map((plan, planIndex) => <td key={plan.name}>{planIndex >= (index < 2 ? 0 : index < 4 ? 1 : 2) ? <Check size={18} /> : <span className="not-included">-</span>}</td>)}</tr>)}</tbody></table></div></Section>
    <Section><div className="split-heading"><div><span className="eyebrow">Need a custom option?</span><h2>Let's talk about your goals.</h2><p>Package names, sample pricing and inclusions can be adapted for a real organization's reviewed service information.</p></div><ButtonLink to="/contact">Send an inquiry</ButtonLink></div><FAQAccordion items={[{ question: "Are these prices real?", answer: "No. All prices are placeholders for demonstration only and do not indicate the cost of a real service." }, { question: "Does selecting a package purchase anything?", answer: "No. This template has no payment system, backend or real service fulfillment." }, { question: "Can the package details be changed?", answer: "Yes. Edit the package data in src/data/packages.ts and customize the section content for your organization." }]} /></Section>
    <FinalCTA />
  </>;
}

export function JournalPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All topics");
  const [page, setPage] = useState(1);
  const categories = ["All topics", ...new Set(articles.map((article) => article.category))];
  const filtered = articles.filter((article) => (`${article.title} ${article.excerpt} ${article.category}`).toLowerCase().includes(query.toLowerCase()) && (category === "All topics" || article.category === category));
  const perPage = 6;
  const pageCount = Math.max(1, Math.ceil(filtered.length / perPage));
  const visible = filtered.slice((page - 1) * perPage, page * perPage);
  return <>
    <PageHero eyebrow="Health journal" title="Good information can be a great starting point." description="General educational articles to help you explore everyday wellbeing. This journal does not provide personal medical advice." image={unsplash("photo-1506126613408-eca07ce68773", 1300)} />
    <Section><article className="featured-article"><Link className="featured-article-image" to={`/journal/${articles[0].slug}`}><img src={articles[0].image} alt="" /></Link><div className="featured-article-copy"><span className="eyebrow">Editor's pick / {articles[0].category}</span><h2><Link to={`/journal/${articles[0].slug}`}>{articles[0].title}</Link></h2><p>{articles[0].excerpt}</p><div className="article-byline"><span className="author-mark">M</span><span>{articles[0].author}<small>{articles[0].date} / {articles[0].readTime}</small></span></div><Link to={`/journal/${articles[0].slug}`} className="button button-secondary">Read the feature <ArrowRight size={16} /></Link></div></article></Section>
    <Section className="tinted-section"><div className="directory-toolbar"><div><span className="eyebrow">The journal</span><h2>Ideas for everyday wellbeing</h2></div><label className="search-field"><Search size={18} /><input type="search" value={query} onChange={(e) => { setQuery(e.target.value); setPage(1); }} placeholder="Search articles" aria-label="Search articles" /></label></div><div className="category-pills">{categories.map((item) => <button type="button" key={item} className={category === item ? "category-active" : ""} onClick={() => { setCategory(item); setPage(1); }}>{item}</button>)}</div><div className="blog-grid">{visible.map((article) => <BlogCard key={article.slug} article={article} />)}</div>{visible.length === 0 && <EmptyState title="No articles found" description="Try a different search term or choose all topics." action={<button className="button button-secondary" onClick={() => { setQuery(""); setCategory("All topics"); }}>Reset search <X size={16} /></button>} />}{filtered.length > perPage && <Pagination page={page} pages={pageCount} setPage={setPage} />}<DemoNotice>Articles are general educational content, not personalized medical advice or a diagnosis.</DemoNotice></Section>
    <NewsletterSection />
  </>;
}

function NewsletterSection() {
  return <Section className="newsletter-section"><div className="newsletter-box"><div><span className="eyebrow eyebrow-light">From the journal</span><h2>Keep learning, at your own pace.</h2><p>Sign up for the sample newsletter interaction. No email is collected or sent.</p></div><NewsletterForm /></div></Section>;
}

export function ArticlePage() {
  const { slug = "" } = useParams();
  const { notify } = useApp();
  const article = articles.find((item) => item.slug === slug);
  if (!article) return <NotFoundPage />;
  const related = articles.filter((item) => item.slug !== article.slug && item.category === article.category).slice(0, 3);
  const share = async () => {
    try { await navigator.clipboard.writeText(window.location.href); notify("Article link copied.", "info"); }
    catch { notify("Copy this page URL to share the article.", "info"); }
  };
  return <>
    <section className="article-hero"><div className="container article-hero-copy"><Link to="/journal" className="back-link"><ArrowLeft size={16} /> Health journal</Link><span className="eyebrow">{article.category} / {article.readTime}</span><h1>{article.title}</h1><p>{article.excerpt}</p><div className="article-byline"><span className="author-mark">M</span><span>{article.author}<small>{article.date} / General information</small></span><button type="button" className="share-button" onClick={share}>Share <ArrowUpRight size={16} /></button></div></div><div className="article-hero-image"><img src={article.image} alt="" /></div></section>
    <Section className="article-content-section"><div className="article-layout"><aside className="article-toc"><span className="eyebrow">On this page</span><a href="#overview">Overview</a><a href="#small-steps">Small steps</a><a href="#next-conversation">Your next conversation</a><button type="button" onClick={share}>Share article <ArrowUpRight size={15} /></button></aside><article className="article-body"><p className="article-lead">{article.excerpt}</p><p id="overview">{article.content[0]}</p><h2 id="small-steps">Start with small, useful steps.</h2><p>{article.content[1]}</p><blockquote>“Clear information can help you feel more prepared to ask questions and make informed choices with your care team.”</blockquote><p>Try choosing one idea that feels practical today. Write down any questions you want to remember and bring them to a professional you trust.</p><h2 id="next-conversation">Continue the conversation.</h2><p>{article.content[2]}</p><div className="medical-disclaimer"><ShieldCheck size={20} /><span><strong>Health information disclaimer</strong><small>This article is general educational material only. It is not medical advice, diagnosis or treatment. For advice about your own health, speak with a qualified healthcare professional.</small></span></div><button className="button button-secondary" type="button" onClick={share}>Share this article <ArrowUpRight size={16} /></button></article></div></Section>
    <Section className="tinted-section"><SectionHeading eyebrow="Keep exploring" title="Related reading" action={<SectionLink to="/journal">All articles</SectionLink>} /><div className="blog-grid">{(related.length ? related : articles.filter((item) => item.slug !== article.slug).slice(0, 3)).map((item) => <BlogCard article={item} key={item.slug} />)}</div></Section>
  </>;
}

export function TestimonialsPage() {
  const [page, setPage] = useState(1);
  const perPage = 6;
  const visible = testimonials.slice((page - 1) * perPage, page * perPage);
  return <>
    <PageHero eyebrow="Patient stories" title="A caring experience begins with listening." description="Explore fictional sample reviews and patient stories. Replace these examples with real, permissioned testimonials before launch." image={unsplash("photo-1576091160550-2173dba999ef", 1300)} />
    <Section><div className="testimonial-page-intro"><div><span className="eyebrow">Sample reviews</span><h2>Stories that speak to care.</h2><p>These fictional examples demonstrate how your organization can present patient feedback with context.</p></div><div className="testimonial-rating-summary"><strong>5.0</strong><span className="stars">★★★★★</span><small>Demonstration rating only</small></div></div><div className="testimonial-grid testimonial-grid-page">{visible.map((testimonial) => <TestimonialCard testimonial={testimonial} key={testimonial.name} />)}</div><Pagination page={page} pages={Math.ceil(testimonials.length / perPage)} setPage={setPage} /><DemoNotice>All reviews, names, portraits and ratings are fictional examples, not actual patient endorsements.</DemoNotice></Section>
    <FinalCTA />
  </>;
}

export function ContactPage() {
  const { notify } = useApp();
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const update = (field: keyof typeof form, value: string) => setForm((current) => ({ ...current, [field]: value }));
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) || form.subject.length < 3 || form.message.trim().length < 10) { notify("Please complete each field. Messages need at least 10 characters.", "info"); return; }
    setSubmitted(true);
    setForm({ name: "", email: "", subject: "", message: "" });
    notify("Demo form validated. No message was delivered.", "info");
  };
  return <>
    <PageHero eyebrow="Contact & location" title="We're here to help you find your way." description="Reach out with a general question or use the sample contact information below as a guide for your own hospital website." image={unsplash("photo-1519494080410-f9aa8f52fddd", 1300)} />
    <Section><div className="contact-layout"><div className="contact-copy"><span className="eyebrow">Get in touch</span><h2>Start a conversation.</h2><p>Use this example contact page to share verified location details, opening hours and the best way to reach your team.</p><div className="contact-detail-list"><div><span><MapPin size={19} /></span><p><small>Visit us</small><strong>Hospital address placeholder</strong><small>Replace with your verified address</small></p></div><div><span><Phone size={19} /></span><p><small>Call us</small><strong>+1 (000) 000-0000</strong><small>Editable demo telephone placeholder</small></p></div><div><span><Mail size={19} /></span><p><small>Email</small><strong>hello@yourhospital.com</strong><small>Editable demo contact email</small></p></div><div><span><Clock3 size={19} /></span><p><small>Hours</small><strong>Monday-Friday, 8:00 AM-6:00 PM</strong><small>Replace with accurate local hours</small></p></div></div><div className="map-placeholder"><div className="map-lines" /><span><MapPin size={24} /><strong>Map illustration placeholder</strong><small>Add an approved map or wayfinding component.</small></span></div><div className="contact-social"><span>Connect with us</span><a href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={14} /></a><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14} /></a><a href="https://www.facebook.com/" target="_blank" rel="noreferrer">Facebook <ArrowUpRight size={14} /></a></div></div>
      <div className="contact-form-wrap"><span className="eyebrow">Contact form</span><h2>How can we help?</h2><p>Messages are not sent. This local form demonstrates validation and confirmation states.</p>{submitted ? <div className="contact-success"><span><Check size={24} /></span><h3>Thank you for reaching out.</h3><p>Your message passed the demo validation and was not delivered. Configure an approved form provider before launch.</p><button type="button" className="text-link" onClick={() => setSubmitted(false)}>Send another demo message <ArrowRight size={15} /></button></div> : <form className="contact-form" onSubmit={submit}><label>Full name<input autoComplete="name" value={form.name} onChange={(e) => update("name", e.target.value)} placeholder="Your full name" required /></label><label>Email address<input type="email" autoComplete="email" value={form.email} onChange={(e) => update("email", e.target.value)} placeholder="you@example.com" required /></label><label>Subject<input value={form.subject} onChange={(e) => update("subject", e.target.value)} placeholder="What is this about?" required minLength={3} /></label><label>Message<textarea value={form.message} onChange={(e) => update("message", e.target.value)} placeholder="Write a general message. Do not include sensitive medical information." rows={5} required minLength={10} /></label><button className="button" type="submit">Submit demo message <ArrowRight size={16} /></button><small className="form-disclaimer"><ShieldCheck size={14} /> Do not share medical records, health history or urgent requests here.</small></form>}</div></div></Section>
    <Section className="tinted-section"><SectionHeading eyebrow="Department contacts" title="The right team for your question." description="Replace these placeholders with verified department contact details." /><div className="department-contact-grid">{departments.slice(0, 4).map((department) => <div key={department.slug}><span><Icon name={department.icon} /></span><h3>{department.name}</h3><p>Sample contact details to be customized</p><a href="mailto:hello@yourhospital.com">hello@yourhospital.com <ArrowUpRight size={14} /></a></div>)}</div><DemoNotice>Phone numbers, email and opening hours shown are placeholders and should be replaced before launch.</DemoNotice></Section>
  </>;
}

export function FAQPage() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All questions");
  const categories = ["All questions", ...new Set(faqs.map((faq) => faq.category))];
  const filtered = faqs.filter((faq) => (`${faq.question} ${faq.answer}`).toLowerCase().includes(query.toLowerCase()) && (activeCategory === "All questions" || faq.category === activeCategory));
  const groups = categories.slice(1).map((category) => ({ category, items: filtered.filter((faq) => faq.category === category) })).filter((group) => group.items.length);
  return <>
    <PageHero eyebrow="FAQs & emergency information" title="Helpful answers, clearly organized." description="Search common questions about appointments, sample services, facilities, packages and contact details." />
    <Section><div className="faq-search-header"><div><span className="eyebrow">How can we help?</span><h2>Frequently asked questions</h2><p>Search the sample help centre or browse a category below.</p></div><label className="search-field"><Search size={19} /><input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search a question" aria-label="Search frequently asked questions" /></label></div><div className="category-pills faq-categories">{categories.map((category) => <button type="button" key={category} className={activeCategory === category ? "category-active" : ""} onClick={() => setActiveCategory(category)}>{category}</button>)}</div>{groups.length ? <div className="faq-groups">{groups.map((group) => <section className="faq-group" key={group.category}><div><span className="eyebrow">Help centre</span><h3>{group.category}</h3></div><FAQAccordion items={group.items} /></section>)}</div> : <EmptyState title="No matching questions" description="Try another term or select a different category." action={<button className="button button-secondary" onClick={() => { setQuery(""); setActiveCategory("All questions"); }}>Reset filters <X size={15} /></button>} />}</Section>
    <section className="emergency-section"><div className="container emergency-inner"><div className="emergency-symbol"><HeartPulse size={31} /></div><div><span className="eyebrow eyebrow-light">Emergency information</span><h2>In an emergency, contact your local emergency service.</h2><p>Emergency numbers and urgent-care instructions vary by location. No local number is invented in this template. Replace this section with verified guidance for your area before launch.</p></div><div className="emergency-placeholder"><small>Emergency contact</small><strong>[Add local emergency number]</strong><span>Placeholder - edit before publishing</span></div></div></section>
    <Section><div className="emergency-note"><ShieldCheck size={21} /><p><strong>For immediate danger</strong><br />Use the correct emergency service for your location. Do not use this demo website to request urgent or emergency care.</p></div></Section>
  </>;
}

export function LoginPage() {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { setPatientName, notify } = useApp();
  const navigate = useNavigate();
  const enterDemo = (event?: FormEvent<HTMLFormElement>) => {
    event?.preventDefault();
    if (mode === "register" && !name.trim()) { notify("Enter a name for your local demo profile.", "info"); return; }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { notify("Please enter a valid email address.", "info"); return; }
    if (password && password.length < 6) { notify("Use at least 6 characters for this demo field.", "info"); return; }
    if (mode === "register" && name.trim()) setPatientName(name.trim());
    notify("Demo patient space opened. No authentication took place.", "info");
    navigate("/dashboard");
  };
  return <section className="auth-page"><div className="auth-decoration auth-decoration-one" /><div className="auth-decoration auth-decoration-two" /><div className="container auth-container"><Link className="back-link" to="/"><ArrowLeft size={16} /> Back to Medix</Link><div className="auth-layout"><div className="auth-story"><span className="brand-symbol"><HeartPulse size={27} /></span><span className="eyebrow">Medix patient space</span><h1>A clearer view of your care journey.</h1><p>Explore a frontend-only patient dashboard with sample requests, saved doctors and a customizable demo profile.</p><ul><li><Check size={16} /> No real accounts are created</li><li><Check size={16} /> No medical records are stored</li><li><Check size={16} /> Preferences stay in your browser</li></ul><img src={unsplash("photo-1576091160399-112ba8d25d1d", 900)} alt="Healthcare team in a bright consultation space" /></div><div className="auth-form-panel"><div className="auth-tabs"><button type="button" className={mode === "login" ? "auth-tab-active" : ""} onClick={() => setMode("login")}>Demo sign in</button><button type="button" className={mode === "register" ? "auth-tab-active" : ""} onClick={() => setMode("register")}>Registration demo</button></div><span className="eyebrow">{mode === "login" ? "Welcome back" : "Create a sample profile"}</span><h2>{mode === "login" ? "Sign in to your patient space." : "Set up your demo profile."}</h2><p>{mode === "login" ? "Use the demo access button or enter sample details below." : "This creates no account and sends no information."}</p><form className="auth-form" onSubmit={enterDemo}>{mode === "register" && <label>Full name<input autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" required /></label>}<label>Email address<input type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="alex@example.com" /></label><label>Password <span className="optional-label">optional for demo</span><input type="password" autoComplete={mode === "login" ? "current-password" : "new-password"} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Minimum 6 characters" minLength={password ? 6 : undefined} /></label><button type="submit" className="button">{mode === "login" ? "Continue to demo" : "Save demo profile"} <ArrowRight size={17} /></button></form><div className="auth-divider"><span>or</span></div><button className="demo-access-button" type="button" onClick={() => enterDemo()}><span className="demo-access-icon"><UsersRound size={19} /></span><span><strong>Open demo patient dashboard</strong><small>Continue without an account</small></span><ArrowUpRight size={17} /></button><p className="auth-disclaimer"><ShieldCheck size={15} /> Frontend demonstration only. No authentication, account creation or server-side storage.</p><div className="auth-theme-row"><span>Display preference</span><ThemePreference /></div></div></div></div></section>;
}

export function SearchPage() {
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState(params.get("q") || "");
  useEffect(() => { setQuery(params.get("q") || ""); }, [params]);
  const term = query.trim().toLowerCase();
  const matchingDoctors = term ? doctors.filter((item) => `${item.name} ${item.specialty} ${item.department}`.toLowerCase().includes(term)).slice(0, 5) : [];
  const matchingDepartments = term ? departments.filter((item) => `${item.name} ${item.description}`.toLowerCase().includes(term)).slice(0, 5) : [];
  const matchingServices = term ? services.filter((item) => `${item.name} ${item.description}`.toLowerCase().includes(term)).slice(0, 5) : [];
  const matchingArticles = term ? articles.filter((item) => `${item.title} ${item.category} ${item.excerpt}`.toLowerCase().includes(term)).slice(0, 4) : [];
  const total = matchingDoctors.length + matchingDepartments.length + matchingServices.length + matchingArticles.length;
  const submit = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); setParams(query.trim() ? { q: query.trim() } : {}); };

  return <>
    <PageHero eyebrow="Search Medix" title={term ? `Results for "${query.trim()}".` : "What are you looking for?"} description="Search sample doctors, medical departments, services and general educational articles." />
    <Section><form className="global-search-form" onSubmit={submit}><label className="search-field"><Search size={19} /><input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Try cardiology, a doctor name or a service" aria-label="Search all Medix content" /></label><button className="button" type="submit">Search <ArrowRight size={16} /></button></form>
      {term && <div className="search-result-count"><span className="eyebrow">Search results</span><h2>{total} matching results</h2><p>Results are drawn from fictional sample content.</p></div>}
      {!term && <div className="search-suggestions"><span className="eyebrow">Browse popular areas</span><div><Link to="/departments">Departments <ArrowRight size={15} /></Link><Link to="/doctors">Doctors <ArrowRight size={15} /></Link><Link to="/services">Services <ArrowRight size={15} /></Link><Link to="/journal">Health journal <ArrowRight size={15} /></Link></div></div>}
      {total > 0 && <div className="search-results-groups">
        {!!matchingDoctors.length && <section><div className="search-results-heading"><h3>Doctors</h3><Link to={`/doctors?search=${encodeURIComponent(query)}`}>View directory <ArrowRight size={14} /></Link></div>{matchingDoctors.map((doctor) => <Link className="search-result-row" to={`/doctors/${doctor.slug}`} key={doctor.id}><img src={doctor.image} alt="" /><span><strong>{doctor.name}</strong><small>{doctor.specialty} / {doctor.department} / Fictional sample profile</small></span><ArrowUpRight size={17} /></Link>)}</section>}
        {!!matchingDepartments.length && <section><div className="search-results-heading"><h3>Departments</h3><Link to="/departments">View all <ArrowRight size={14} /></Link></div>{matchingDepartments.map((department) => <Link className="search-result-row" to={`/departments/${department.slug}`} key={department.slug}><span className="search-result-icon"><Icon name={department.icon} /></span><span><strong>{department.name}</strong><small>{department.description}</small></span><ArrowUpRight size={17} /></Link>)}</section>}
        {!!matchingServices.length && <section><div className="search-results-heading"><h3>Services</h3><Link to="/services">View all <ArrowRight size={14} /></Link></div>{matchingServices.map((service) => <Link className="search-result-row" to={`/services/${service.slug}`} key={service.slug}><span className="search-result-icon"><Icon name={service.icon} /></span><span><strong>{service.name}</strong><small>{service.description}</small></span><ArrowUpRight size={17} /></Link>)}</section>}
        {!!matchingArticles.length && <section><div className="search-results-heading"><h3>Health journal</h3><Link to="/journal">Visit journal <ArrowRight size={14} /></Link></div>{matchingArticles.map((article) => <Link className="search-result-row" to={`/journal/${article.slug}`} key={article.slug}><img src={article.image} alt="" /><span><strong>{article.title}</strong><small>{article.category} / {article.readTime}</small></span><ArrowUpRight size={17} /></Link>)}</section>}
      </div>}
      {term && !total && <EmptyState title="No results found" description="Try a different name, department, service or topic." action={<Link className="button button-secondary" to="/departments">Explore departments <ArrowRight size={16} /></Link>} />}
      <DemoNotice>Search results reflect only predefined fictional template data.</DemoNotice>
    </Section>
  </>;
}

export function NotFoundPage() {
  return <section className="not-found-page"><div className="container not-found-inner"><span className="not-found-mark"><HeartPulse size={30} /></span><span className="eyebrow">404 / Page not found</span><h1>This page isn't in our care plan.</h1><p>The link may be incorrect or the page may have moved. Use one of the paths below to find your way.</p><div className="hero-actions"><ButtonLink to="/">Back to home</ButtonLink><ButtonLink to="/departments" secondary>Explore departments</ButtonLink></div><div className="not-found-links"><Link to="/doctors">Find a doctor <ArrowRight size={15} /></Link><Link to="/services">View services <ArrowRight size={15} /></Link><Link to="/contact">Contact us <ArrowRight size={15} /></Link></div></div></section>;
}