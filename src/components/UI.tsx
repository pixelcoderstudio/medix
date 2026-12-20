import { motion } from "framer-motion";
import { ArrowRight, Heart, HeartPulse, Brain, Sparkles, Baby, Bone, Smile, Eye, Flower2, Ribbon, Stethoscope, Activity, ScanLine, ClipboardCheck, TestTube, ShieldCheck, UserRoundCheck, Sun, Moon, CalendarDays, Clock3, ChevronDown, Quote, Check, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { ReactNode } from "react";
import { useState } from "react";
import { useApp } from "../context/AppContext";
import type { Department } from "../data/departments";
import type { Service } from "../data/services";
import type { facilities } from "../data/facilities";
import { doctors } from "../data/doctors";
import type { articles } from "../data/articles";
import type { packages } from "../data/packages";
import type { testimonials } from "../data/testimonials";

const imageUrl = (id: string, width = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

export function Icon({ name, size = 21, className = "" }: { name: string; size?: number; className?: string }) {
  const icons: Record<string, typeof HeartPulse> = {
    HeartPulse, Brain, Sparkles, Baby, Bone, Smile, Eye, Flower2, Ribbon, Stethoscope, Activity, ScanLine,
    ClipboardCheck, TestTube, ShieldCheck, UserRoundCheck, Heart,
  };
  const Component = icons[name] || HeartPulse;
  return <Component size={size} className={className} strokeWidth={1.7} aria-hidden="true" />;
}

export function SectionHeading({ eyebrow, title, description, align = "left", action }: { eyebrow?: string; title: string; description?: string; align?: "left" | "center"; action?: ReactNode }) {
  return <div className={`section-heading ${align === "center" ? "section-heading-center" : ""}`}>
    <div>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
    {action && <div className="section-heading-action">{action}</div>}
  </div>;
}

export function PageHero({ eyebrow, title, description, image, actions }: { eyebrow: string; title: string; description: string; image?: string; actions?: ReactNode }) {
  return <section className="page-hero">
    <div className="page-hero-copy">
      <span className="eyebrow">{eyebrow}</span>
      <h1>{title}</h1>
      <p>{description}</p>
      {actions && <div className="hero-actions">{actions}</div>}
    </div>
    <div className="page-hero-art" aria-hidden="true">
      {image ? <img src={image} alt="" /> : <div className="hero-abstract"><span /><span /><HeartPulse size={84} strokeWidth={1} /></div>}
      <div className="page-hero-art-tint" />
    </div>
  </section>;
}

export function ButtonLink({ to, children, secondary = false, className = "" }: { to: string; children: ReactNode; secondary?: boolean; className?: string }) {
  return <Link to={to} className={`button ${secondary ? "button-secondary" : ""} ${className}`}>{children}<ArrowRight size={17} /></Link>;
}

export function DepartmentCard({ department }: { department: Department }) {
  const sampleDoctor = doctors.find((doctor) => doctor.department === department.name);
  return <motion.article className="department-card" whileHover={{ y: -5 }} transition={{ duration: 0.24 }}>
    <Link to={`/departments/${department.slug}`} className="department-card-image">
      <img src={imageUrl(department.image, 760)} alt={`${department.name} department`} loading="lazy" />
      <span className="department-icon" style={{ background: department.color }}><Icon name={department.icon} size={23} /></span>
    </Link>
    <div className="department-card-body">
      <span className="small-label">{department.focus}</span>
      <h3><Link to={`/departments/${department.slug}`}>{department.name}</Link></h3>
      <p>{department.description}</p>
      {sampleDoctor && <small className="department-specialist">Sample specialist: {sampleDoctor.name}</small>}
      <Link className="text-link" to={`/departments/${department.slug}`}>Explore department <ArrowUpRight size={16} /></Link>
    </div>
  </motion.article>;
}

export function DoctorCard({ doctor }: { doctor: (typeof doctors)[number] }) {
  const { isFavorite, toggleFavorite, notify } = useApp();
  const favorite = isFavorite(doctor.id);
  return <motion.article className="doctor-card" whileHover={{ y: -5 }} transition={{ duration: 0.22 }}>
    <div className="doctor-card-photo">
      <Link to={`/doctors/${doctor.slug}`} aria-label={`View ${doctor.name} profile`}><img src={doctor.image} alt={`Fictional sample portrait of ${doctor.name}`} loading="lazy" /></Link>
      <button className={`favorite-button ${favorite ? "is-favorite" : ""}`} type="button" onClick={() => { toggleFavorite(doctor.id); notify(favorite ? "Removed from saved doctors" : "Added to saved doctors", "info"); }} aria-label={favorite ? "Remove from saved doctors" : "Save doctor"}><Heart size={18} fill={favorite ? "currentColor" : "none"} /></button>
      <span className="availability"><i /> {doctor.availability}</span>
    </div>
    <div className="doctor-card-info">
      <div className="doctor-meta-line"><span>{doctor.department}</span><span className="rating">★ {doctor.rating}</span></div>
      <h3><Link to={`/doctors/${doctor.slug}`}>{doctor.name}</Link></h3>
      <p>{doctor.specialty} <span className="meta-dot">·</span> {doctor.experience} years' experience</p>
      <div className="doctor-card-bottom">
        <span>Sample fee <strong>${doctor.fee}</strong></span>
        <Link to={`/doctors/${doctor.slug}`} className="icon-link" aria-label={`View ${doctor.name}`}><ArrowRight size={18} /></Link>
      </div>
    </div>
  </motion.article>;
}

export function ServiceCard({ service }: { service: Service }) {
  return <motion.article className="service-card" whileHover={{ y: -4 }}>
    <div className="service-card-image"><img src={imageUrl(service.image, 720)} alt="" loading="lazy" /><span><Icon name={service.icon} size={23} /></span></div>
    <div className="service-card-body"><span className="small-label">Medix services</span><h3><Link to={`/services/${service.slug}`}>{service.name}</Link></h3><p>{service.description}</p><ul className="service-benefit-preview">{service.benefits.slice(0, 2).map((benefit) => <li key={benefit}><Check size={13} />{benefit}</li>)}</ul><Link className="text-link" to={`/services/${service.slug}`}>Learn more <ArrowRight size={16} /></Link></div>
  </motion.article>;
}

export function FacilityCard({ facility }: { facility: (typeof facilities)[number] }) {
  return <motion.article className="facility-card" whileHover={{ scale: 1.012 }} transition={{ duration: 0.25 }}>
    <img src={imageUrl(facility.image, 1000)} alt={facility.name} loading="lazy" />
    <div className="facility-caption"><span className="small-label">Our spaces</span><h3>{facility.name}</h3><p>{facility.description}</p></div>
  </motion.article>;
}

export function BlogCard({ article }: { article: (typeof articles)[number] }) {
  return <motion.article className="blog-card" whileHover={{ y: -4 }}>
    <Link to={`/journal/${article.slug}`} className="blog-card-image"><img src={article.image} alt="" loading="lazy" /></Link>
    <div className="blog-card-copy"><div className="blog-meta"><span>{article.category}</span><span>{article.readTime}</span></div><h3><Link to={`/journal/${article.slug}`}>{article.title}</Link></h3><p>{article.excerpt}</p><div className="blog-author"><span className="author-mark">M</span><span>{article.author}<small>{article.date}</small></span><Link to={`/journal/${article.slug}`} aria-label={`Read ${article.title}`}><ArrowUpRight size={17} /></Link></div></div>
  </motion.article>;
}

export function TestimonialCard({ testimonial }: { testimonial: (typeof testimonials)[number] }) {
  return <article className="testimonial-card"><div className="stars" aria-label={`${testimonial.rating} out of 5 stars`}>★★★★★</div><Quote size={24} className="testimonial-quote-mark" /><p>“{testimonial.quote}”</p><div className="testimonial-person"><img src={imageUrl(testimonial.image, 120)} alt={`Fictional sample portrait of ${testimonial.name}`} loading="lazy" /><span><strong>{testimonial.name}</strong><small>{testimonial.department} · Fictional demo review</small></span></div></article>;
}

export function PackageCard({ plan, index }: { plan: (typeof packages)[number]; index: number }) {
  return <article className={`package-card ${plan.featured ? "package-featured" : ""}`}>
    <div className="package-top"><span className="package-number">0{index + 1}</span>{plan.featured && <span className="package-recommended">Popular</span>}</div>
    <span className="small-label">{plan.subtitle}</span><h3>{plan.name}</h3><p>{plan.description}</p>
    <div className="package-price">{plan.price}<small> / sample package</small></div>
    <ul>{plan.features.map((feature) => <li key={feature}><Check size={16} />{feature}</li>)}</ul>
    <ButtonLink to="/contact" secondary={!plan.featured}>Ask about this package</ButtonLink>
  </article>;
}

export function FAQAccordion({ items }: { items: { question: string; answer: string }[] }) {
  const [active, setActive] = useState<number | null>(0);
  return <div className="faq-list">{items.map((item, index) => <div className={`faq-item ${active === index ? "faq-open" : ""}`} key={item.question}>
    <button type="button" onClick={() => setActive(active === index ? null : index)} aria-expanded={active === index}><span>{item.question}</span><ChevronDown size={19} /></button>
    <div className="faq-answer" aria-hidden={active !== index}><p>{item.answer}</p></div>
  </div>)}</div>;
}

export function ThemeToggle() {
  const { theme, toggleTheme } = useApp();
  return <button type="button" className="theme-toggle" onClick={toggleTheme} aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`} title="Toggle color theme">{theme === "light" ? <Moon size={18} /> : <Sun size={18} />}</button>;
}

export function ToastNotification() {
  const { toast } = useApp();
  if (!toast) return null;
  return <motion.div className={`toast toast-${toast.type}`} role="status" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }}><span className="toast-check"><Check size={15} /></span>{toast.message}</motion.div>;
}

export function EmptyState({ title, description, action }: { title: string; description: string; action?: ReactNode }) {
  return <div className="empty-state"><div className="empty-state-icon"><CalendarDays size={25} /></div><h3>{title}</h3><p>{description}</p>{action}</div>;
}

export function Stat({ value, label, detail }: { value: string; label: string; detail?: string }) {
  return <div className="stat-item"><strong>{value}</strong><span>{label}</span>{detail && <small>{detail}</small>}</div>;
}

export function DemoNotice({ children = "All profiles, reviews, availability and fees are fictional demonstration content." }: { children?: ReactNode }) {
  return <p className="demo-notice"><span aria-hidden="true">i</span>{children}</p>;
}

export function TimeBadge({ children }: { children: ReactNode }) { return <span className="time-badge"><Clock3 size={14} />{children}</span>; }