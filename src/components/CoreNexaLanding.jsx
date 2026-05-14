import { useState, useRef, useEffect } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import {
  Search, Mic, Calculator, ArrowRight, Play,
  ChevronLeft, ChevronRight, Send, Code, Bot, Database,
  Layout, PenTool, MessageSquare, Zap, Shield, BarChart3,
  Users, Clock, CheckCircle2, Mail, Phone, MapPin,
  Globe, Terminal
} from 'lucide-react';
import DemoModal from './DemoModal';
import ThemeSettingsBox from './ThemeSettingsBox';
import { useTheme } from '../context/ThemeContext';
import './CoreNexaLanding.css';

/* ─────────────── Animated Section Wrapper ─────────────── */
function Section({ children, className = '', id = '' }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.section
      ref={ref}
      id={id}
      className={`cnx-section ${className}`}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.section>
  );
}


/* ─────────────── HERO ─────────────── */
function HeroSection({ onOpenDemo }) {
  return (
    <section className="cnx-hero">
      {/* Background effects */}
      <div className="cnx-hero__glow cnx-hero__glow--1" />
      <div className="cnx-hero__glow cnx-hero__glow--2" />
      <div className="cnx-hero__grid-overlay" />

      <div className="cnx-hero__content">
        <motion.div
          className="cnx-hero__badge"
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <span className="cnx-hero__badge-pulse" />
          <Zap size={14} />
          Now Powered by Advanced AI Agents
        </motion.div>

        <motion.h1
          className="cnx-hero__title"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          Automate Your HR.{' '}
          <br />
          Elevate Your <span className="cnx-hero__gradient-text">Human Potential.</span>
        </motion.h1>

        <motion.p
          className="cnx-hero__subtitle"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.7 }}
        >
          The ultimate AI co-pilot that interviews, scores, and hires while you sleep.
          From resume screening to offer letters — completely hands-free.
        </motion.p>

        <motion.div
          className="cnx-hero__ctas"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.7 }}
        >
          <button className="cnx-btn cnx-btn--primary cnx-btn--glow" onClick={onOpenDemo}>
            <Zap size={18} />
            Book a Live Demo
            <ArrowRight size={18} />
          </button>
          <button className="cnx-btn cnx-btn--ghost">
            <Play size={18} />
            Watch Demo
          </button>
        </motion.div>

        {/* Floating Dashboard Mockup */}
        <motion.div
          className="cnx-hero__mockup"
          initial={{ opacity: 0, y: 60, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 1.0, duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.div
            className="cnx-hero__mockup-float"
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          >
            <div className="cnx-hero__mockup-glass">
              <div className="cnx-hero__mockup-topbar">
                <div className="cnx-hero__mockup-dots">
                  <span style={{ background: '#EF4444' }} />
                  <span style={{ background: '#F59E0B' }} />
                  <span style={{ background: '#22C55E' }} />
                </div>
                <div className="cnx-hero__mockup-url">app.corenexa.io/dashboard</div>
              </div>
              <div className="cnx-hero__mockup-body">
                <div className="cnx-hero__mockup-sidebar">
                  {['Dashboard', 'Candidates', 'Interviews', 'Payroll', 'Reports'].map((item, i) => (
                    <div key={item} className={`cnx-hero__mockup-nav-item ${i === 0 ? 'active' : ''}`}>
                      <div className="cnx-hero__mockup-nav-dot" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
                <div className="cnx-hero__mockup-main">
                  <div className="cnx-hero__mockup-kpis">
                    {[
                      { label: 'Hired Today', value: '12', color: '#22C55E' },
                      { label: 'Interviews', value: '48', color: '#4F46E5' },
                      { label: 'Avg Score', value: '87%', color: '#06B6D4' },
                    ].map((kpi) => (
                      <div key={kpi.label} className="cnx-hero__mockup-kpi">
                        <div className="cnx-hero__mockup-kpi-value" style={{ color: kpi.color }}>{kpi.value}</div>
                        <div className="cnx-hero__mockup-kpi-label">{kpi.label}</div>
                      </div>
                    ))}
                  </div>
                  <div className="cnx-hero__mockup-chart">
                    <svg viewBox="0 0 300 60" preserveAspectRatio="none" className="cnx-hero__mockup-chart-svg">
                      <defs>
                        <linearGradient id="heroChartGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#4F46E5" stopOpacity="0.3" />
                          <stop offset="100%" stopColor="#4F46E5" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <path d="M0,50 C30,45 50,30 80,28 C110,26 130,35 160,20 C190,5 220,15 250,10 C280,5 300,8 300,5 L300,60 L0,60Z" fill="url(#heroChartGrad)" />
                      <path d="M0,50 C30,45 50,30 80,28 C110,26 130,35 160,20 C190,5 220,15 250,10 C280,5 300,8 300,5" stroke="#4F46E5" strokeWidth="2" fill="none" />
                    </svg>
                  </div>
                  <div className="cnx-hero__mockup-rows">
                    {[0.85, 0.72, 0.65].map((w, i) => (
                      <div key={i} className="cnx-hero__mockup-row">
                        <div className="cnx-hero__mockup-row-avatar" />
                        <div className="cnx-hero__mockup-row-bar" style={{ width: `${w * 100}%` }} />
                        <div className="cnx-hero__mockup-row-score">{Math.round(w * 100)}%</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─────────────── TECH STACK MARQUEE ─────────────── */
const techLogos = [
  { icon: MessageSquare, name: 'Slack' },
  { icon: Code, name: 'GitHub' },
  { icon: Layout, name: 'Trello' },
  { icon: PenTool, name: 'Figma' },
  { icon: Database, name: 'Airtable' },
  { icon: Bot, name: 'OpenAI' },
  { icon: Shield, name: 'Firebase' },
  { icon: BarChart3, name: 'Analytics' },
  { icon: Zap, name: 'Zapier' },
  { icon: Users, name: 'Teams' },
];

function TechStackSection() {
  const doubled = [...techLogos, ...techLogos];
  return (
    <Section className="cnx-tech" id="integrations">
      <p className="cnx-tech__label">Seamlessly connects with your entire tech stack.</p>
      <div className="cnx-tech__marquee-wrapper">
        <div className="cnx-tech__marquee-fade cnx-tech__marquee-fade--left" />
        <div className="cnx-tech__marquee-fade cnx-tech__marquee-fade--right" />
        <motion.div
          className="cnx-tech__marquee-track"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        >
          {doubled.map((logo, i) => {
            const Icon = logo.icon;
            return (
              <div key={`${logo.name}-${i}`} className="cnx-tech__logo-card group cursor-pointer">
                {/* 
                  Theme UI Magic:
                  Muted text-themeAccent/60 by default.
                  Blooms to full capacity and shadow on hover using var(--accent-glow) 
                */}
                <Icon 
                  size={28} 
                  strokeWidth={1.5} 
                  className="text-themeAccent/60 transition-all duration-300 group-hover:text-themeAccent group-hover:drop-shadow-[0_0_8px_var(--accent-glow)]" 
                />
                <span className="text-themeSecondary transition-colors duration-300 group-hover:text-themeText">
                  {logo.name}
                </span>
              </div>
            );
          })}
        </motion.div>
      </div>
    </Section>
  );
}

/* ─────────────── FEATURES BENTO GRID ─────────────── */
const features = [
  {
    icon: Search,
    title: 'AI Recruitment Scraper',
    desc: 'Intelligent agents scan LinkedIn, Naukri, and Indeed to source the top 1% candidates matching your exact requirements — automatically.',
    color: '#4F46E5',
  },
  {
    icon: Mic,
    title: 'Live Voice Interviewer',
    desc: 'Deploy Aisha, our AI voice agent, to conduct real-time technical interviews over phone calls. She scores, evaluates, and sends PDF reports.',
    color: '#06B6D4',
  },
  {
    icon: Calculator,
    title: 'Zero-Touch Payroll',
    desc: 'Automated salary calculations, tax deductions, and bank transfers. Process payroll for 10,000+ employees in under 60 seconds.',
    color: '#A855F7',
  },
  {
    icon: Shield,
    title: 'Compliance Autopilot',
    desc: 'Stay ahead of labor laws and HR regulations. Our AI monitors policy changes and auto-updates your compliance frameworks in real-time.',
    color: '#22C55E',
  },
  {
    icon: BarChart3,
    title: 'People Analytics',
    desc: 'Track attrition risk, employee sentiment, and performance metrics with AI-powered dashboards that predict before problems arise.',
    color: '#F59E0B',
  },
  {
    icon: Zap,
    title: 'Workflow Automations',
    desc: 'Build custom HR workflows with our drag-and-drop builder. Connect 200+ apps and automate repetitive tasks without writing code.',
    color: '#EF4444',
  },
];

function FeaturesSection() {
  return (
    <Section className="cnx-features" id="features">
      <div className="cnx-features__header">
        <span className="cnx-pill">Features</span>
        <h2 className="cnx-section-title">
          Everything you need to run HR on <span className="cnx-hero__gradient-text">autopilot.</span>
        </h2>
        <p className="cnx-section-subtitle">
          Six powerful AI modules working together to eliminate manual HR work. Each one replaces an entire team.
        </p>
      </div>
      <div className="cnx-features__grid">
        {features.map((feat, i) => {
          const Icon = feat.icon;
          return (
            <motion.div
              key={feat.title}
              className="cnx-features__card"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
            >
              <div className="cnx-features__card-glow" style={{ background: feat.color }} />
              <div className="cnx-features__icon" style={{ color: feat.color, background: `${feat.color}15` }}>
                <Icon size={24} strokeWidth={1.8} />
              </div>
              <h3 className="cnx-features__card-title">{feat.title}</h3>
              <p className="cnx-features__card-desc">{feat.desc}</p>
              <div className="cnx-features__card-link" style={{ color: feat.color }}>
                Learn more <ArrowRight size={14} />
              </div>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}

/* ─────────────── TESTIMONIALS — Infinite Marquee ─────────────── */
const testimonials = [
  {
    name: 'Priya Sharma',
    role: 'VP of HR @ TechVista',
    avatar: 'PS',
    text: 'CoreNexa reduced our hiring time by 90%. We went from 45-day hiring cycles to under 5 days. The AI interviews are indistinguishable from human ones.',
    rating: 5,
  },
  {
    name: 'Arjun Mehta',
    role: 'CHRO @ ScaleForce Inc.',
    avatar: 'AM',
    text: 'The payroll automation alone saved us 200+ man-hours per month. Zero errors in 6 months of deployment. This is the future of HR tech.',
    rating: 5,
  },
  {
    name: 'Sarah Chen',
    role: 'Head of Talent @ NexGen',
    avatar: 'SC',
    text: 'We screened 12,000 resumes in 3 hours with CoreNexa. Our recruitment team now focuses on strategic hiring instead of manual filtering.',
    rating: 5,
  },
  {
    name: 'Rahul Verma',
    role: 'CEO @ StartupGrid',
    avatar: 'RV',
    text: 'As a 30-person startup, we couldn\'t afford an HR team. CoreNexa became our entire HR department at a fraction of the cost. Mind-blowing product.',
    rating: 5,
  },
  {
    name: 'Emily Torres',
    role: 'Director of People Ops @ CloudSync',
    avatar: 'ET',
    text: 'The compliance autopilot feature is a game-changer. We went from being constantly worried about regulations to being fully automated and audit-ready.',
    rating: 5,
  },
  {
    name: 'David Kim',
    role: 'CTO @ InnovateTech',
    avatar: 'DK',
    text: 'CoreNexa\'s AI voice interviewer is phenomenal. It conducts technical screening calls that our engineering leads couldn\'t distinguish from human interviews.',
    rating: 5,
  },
];

function TestimonialCard({ t }) {
  return (
    <div className="cnx-testi__card">
      <div className="cnx-testi__card-inner">
        <MessageSquare size={28} className="cnx-testi__quote-icon" strokeWidth={1.5} />
        <div className="cnx-testi__stars">
          {Array.from({ length: t.rating }).map((_, j) => (
            <svg key={j} width="16" height="16" viewBox="0 0 24 24" fill="#FBBF24" stroke="#FBBF24" strokeWidth="1">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
          ))}
        </div>
        <p className="cnx-testi__text">&ldquo;{t.text}&rdquo;</p>
        <div className="cnx-testi__author">
          <div className="cnx-testi__avatar">{t.avatar}</div>
          <div>
            <div className="cnx-testi__name">{t.name}</div>
            <div className="cnx-testi__role">{t.role}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TestimonialsSection() {
  // Double for infinite loop
  const row1 = [...testimonials, ...testimonials];
  const row2 = [...testimonials.slice(3), ...testimonials.slice(0, 3), ...testimonials.slice(3), ...testimonials.slice(0, 3)];

  return (
    <Section className="cnx-testi" id="testimonials">
      <div className="cnx-testi__header">
        <span className="cnx-pill">Testimonials</span>
        <h2 className="cnx-section-title">
          Trusted by HR leaders at <span className="cnx-hero__gradient-text">500+ companies.</span>
        </h2>
        <p className="cnx-section-subtitle">
          See why fast-growing teams choose CoreNexa to transform their HR operations.
        </p>
      </div>

      {/* Row 1 — moves left */}
      <div className="cnx-testi__marquee-wrapper">
        <div className="cnx-testi__marquee-fade cnx-testi__marquee-fade--left" />
        <div className="cnx-testi__marquee-fade cnx-testi__marquee-fade--right" />
        <motion.div
          className="cnx-testi__marquee-track"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
        >
          {row1.map((t, i) => (
            <TestimonialCard key={`r1-${i}`} t={t} />
          ))}
        </motion.div>
      </div>

      {/* Row 2 — moves right */}
      <div className="cnx-testi__marquee-wrapper cnx-testi__marquee-wrapper--reverse">
        <div className="cnx-testi__marquee-fade cnx-testi__marquee-fade--left" />
        <div className="cnx-testi__marquee-fade cnx-testi__marquee-fade--right" />
        <motion.div
          className="cnx-testi__marquee-track"
          animate={{ x: ['-50%', '0%'] }}
          transition={{ duration: 50, repeat: Infinity, ease: 'linear' }}
        >
          {row2.map((t, i) => (
            <TestimonialCard key={`r2-${i}`} t={t} />
          ))}
        </motion.div>
      </div>
    </Section>
  );
}

/* ─────────────── DEMO SCHEDULER — Calendly-style ─────────────── */
const timeSlots = ['9:00 AM', '10:00 AM', '11:30 AM', '1:00 PM', '2:30 PM', '4:00 PM'];

function DemoSchedulerSection({ onOpenDemo }) {
  const [selectedDay, setSelectedDay] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const today = new Date();
  const monthName = today.toLocaleString('default', { month: 'long' });
  const year = today.getFullYear();
  const todayDate = today.getDate();

  // Initialize selectedDay to today on mount
  useEffect(() => {
    setSelectedDay(todayDate);
  }, [todayDate]);

  const daysInMonth = new Date(year, today.getMonth() + 1, 0).getDate();
  const firstDow = new Date(year, today.getMonth(), 1).getDay();
  const calDays = [];
  for (let i = 0; i < firstDow; i++) calDays.push(null);
  for (let d = 1; d <= daysInMonth; d++) calDays.push(d);

  const isConfirmActive = selectedDay && selectedTime;

  return (
    <Section className="cnx-demo" id="demo">
      <div className="cnx-demo__header">
        <span className="cnx-pill">Book a Demo</span>
        <h2 className="cnx-section-title">
          See CoreNexa in <span className="cnx-hero__gradient-text">action.</span>
        </h2>
        <p className="cnx-section-subtitle">
          Schedule a 30-minute personalized walkthrough with our solutions team.
        </p>
      </div>

      <motion.div
        className="cnx-demo__glass-container"
        initial={{ opacity: 0, y: 40, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Decorative glow orbs */}
        <div className="cnx-demo__orb cnx-demo__orb--1" />
        <div className="cnx-demo__orb cnx-demo__orb--2" />

        <div className="cnx-demo__container">
          {/* Calendar */}
          <div className="cnx-demo__calendar">
            <div className="cnx-demo__cal-label">Select a Date</div>
            <div className="cnx-demo__cal-header">
              <button className="cnx-demo__cal-nav-btn" aria-label="Previous month">
                <ChevronLeft size={18} />
              </button>
              <span className="cnx-demo__cal-month">{monthName} {year}</span>
              <button className="cnx-demo__cal-nav-btn" aria-label="Next month">
                <ChevronRight size={18} />
              </button>
            </div>
            <div className="cnx-demo__cal-weekdays">
              {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => (
                <span key={d}>{d}</span>
              ))}
            </div>
            <div className="cnx-demo__cal-grid">
              {calDays.map((day, i) => {
                const isToday = day === todayDate;
                const isSelected = day === selectedDay;
                const isPast = day && day < todayDate;
                return (
                  <button
                    key={i}
                    className={`cnx-demo__cal-day${isSelected ? ' selected' : ''}${!day ? ' empty' : ''}${isPast ? ' past' : ''}${isToday && !isSelected ? ' today' : ''}`}
                    onClick={() => day && !isPast && setSelectedDay(day)}
                    disabled={!day || isPast}
                  >
                    {day}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Divider */}
          <div className="cnx-demo__divider" />

          {/* Time Slots */}
          <div className="cnx-demo__times">
            <div className="cnx-demo__times-header">
              <Clock size={18} className="cnx-demo__times-icon" />
              <div>
                <div className="cnx-demo__times-title">Available Times</div>
                <div className="cnx-demo__times-date">
                  {selectedDay ? `${monthName} ${selectedDay}, ${year}` : 'Select a date first'}
                </div>
              </div>
            </div>
            <div className="cnx-demo__time-grid">
              {timeSlots.map((slot) => (
                <motion.button
                  key={slot}
                  className={`cnx-demo__time-slot${slot === selectedTime ? ' selected' : ''}`}
                  onClick={() => setSelectedTime(slot)}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                >
                  <Clock size={14} />
                  {slot}
                </motion.button>
              ))}
            </div>
            <div className="cnx-demo__selected-info">
              <CheckCircle2 size={16} />
              <span>30 min · Google Meet · Free consultation</span>
            </div>
            <motion.button
              className={`cnx-btn cnx-btn--primary cnx-btn--glow cnx-btn--full cnx-demo__confirm-btn${!isConfirmActive ? ' disabled' : ''}`}
              whileHover={isConfirmActive ? { scale: 1.02 } : {}}
              whileTap={isConfirmActive ? { scale: 0.98 } : {}}
              disabled={!isConfirmActive}
              onClick={onOpenDemo}
            >
              Confirm Booking
              <ArrowRight size={18} />
            </motion.button>
          </div>
        </div>
      </motion.div>
    </Section>
  );
}

/* ─────────────── CONTACT & FOOTER ─────────────── */
function ContactFooterSection() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
  };

  return (
    <>
      <Section className="cnx-contact" id="contact">
        <div className="cnx-contact__inner">
          {/* Left — Info */}
          <div className="cnx-contact__info">
            <span className="cnx-pill">Get in Touch</span>
            <h2 className="cnx-section-title cnx-contact__title">
              Have questions?{' '}
              <span className="cnx-hero__gradient-text">Reach out.</span>
            </h2>
            <p className="cnx-contact__subtitle">
              Our team responds within 2 hours. Let's discuss how CoreNexa fits your unique needs.
            </p>
            <div className="cnx-contact__details">
              <a href="mailto:hello@corenexa.io" className="cnx-contact__detail">
                <div className="cnx-contact__detail-icon">
                  <Mail size={18} />
                </div>
                <div>
                  <div className="cnx-contact__detail-label">Email us</div>
                  <div className="cnx-contact__detail-value">hello@corenexa.io</div>
                </div>
              </a>
              <div className="cnx-contact__detail">
                <div className="cnx-contact__detail-icon">
                  <Phone size={18} />
                </div>
                <div>
                  <div className="cnx-contact__detail-label">Call us</div>
                  <div className="cnx-contact__detail-value">+91 98765 43210</div>
                </div>
              </div>
              <div className="cnx-contact__detail">
                <div className="cnx-contact__detail-icon">
                  <MapPin size={18} />
                </div>
                <div>
                  <div className="cnx-contact__detail-label">Visit us</div>
                  <div className="cnx-contact__detail-value">Mumbai, India · San Francisco, USA</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right — Form */}
          <form className="cnx-contact__form" onSubmit={(e) => e.preventDefault()}>
            <div className="cnx-contact__form-header">
              <Send size={20} />
              <span>Send us a message</span>
            </div>
            <div className="cnx-contact__field">
              <label htmlFor="contact-name">Name</label>
              <input
                id="contact-name"
                type="text"
                placeholder="John Doe"
                value={formData.name}
                onChange={handleChange('name')}
              />
            </div>
            <div className="cnx-contact__field">
              <label htmlFor="contact-email">Work Email</label>
              <input
                id="contact-email"
                type="email"
                placeholder="john@company.com"
                value={formData.email}
                onChange={handleChange('email')}
              />
            </div>
            <div className="cnx-contact__field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                rows={4}
                placeholder="Tell us about your HR challenges..."
                value={formData.message}
                onChange={handleChange('message')}
              />
            </div>
            <button type="submit" className="cnx-btn cnx-btn--primary cnx-btn--glow cnx-btn--full">
              <Send size={18} />
              Send Message
            </button>
          </form>
        </div>
      </Section>

      {/* Footer */}
      <footer className="cnx-footer">
        <div className="cnx-footer__inner">
          <div className="cnx-footer__brand">
            <div className="cnx-footer__logo">
              <Zap size={22} />
              <span>CoreNexa</span>
            </div>
            <p className="cnx-footer__tagline">AI-Powered HR Automation for the modern enterprise.</p>
          </div>
          <div className="cnx-footer__links">
            <div className="cnx-footer__col">
              <h4>Product</h4>
              <a href="#features">Features</a>
              <a href="#integrations">Integrations</a>
              <a href="#demo">Pricing</a>
              <a href="#demo">Changelog</a>
            </div>
            <div className="cnx-footer__col">
              <h4>Company</h4>
              <a href="#contact">About</a>
              <a href="#contact">Careers</a>
              <a href="#contact">Blog</a>
              <a href="#contact">Contact</a>
            </div>
            <div className="cnx-footer__col">
              <h4>Legal</h4>
              <a href="#contact">Privacy</a>
              <a href="#contact">Terms</a>
              <a href="#contact">Security</a>
              <a href="#contact">GDPR</a>
            </div>
          </div>
        </div>
        <div className="cnx-footer__bottom">
          <span>&copy; 2026 CoreNexa. All rights reserved.</span>
          <div className="cnx-footer__socials">
            <a href="#" aria-label="Globe" className="cnx-footer__social-link">
              <Globe size={18} />
            </a>
            <a href="#" aria-label="Terminal" className="cnx-footer__social-link">
              <Terminal size={18} />
            </a>
            <a href="#" aria-label="GitHub" className="cnx-footer__social-link">
              <Code size={18} />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}

/* ─────────────── NAVBAR ─────────────── */
function Navbar({ isDark, onOpenDemo }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`cnx-nav ${scrolled ? 'cnx-nav--scrolled' : ''}`}>
      <div className="cnx-nav__inner">
        <div className="cnx-nav__brand">
          <Zap size={22} />
          <span>CoreNexa</span>
        </div>
        <div className="cnx-nav__links">
          <a href="#features">Features</a>
          <a href="#integrations">Integrations</a>
          <a href="#testimonials">Testimonials</a>
          <a href="#demo">Demo</a>
          <a href="#contact">Contact</a>
        </div>
        <div className="cnx-nav__actions">
          <a href="/login" className="cnx-nav__login">Sign In</a>
          <button className="cnx-btn cnx-btn--primary cnx-btn--sm" onClick={onOpenDemo}>
            Book a Demo <ArrowRight size={15} />
          </button>
        </div>
      </div>
    </nav>
  );
}

/* ─────────────── MAIN EXPORT ─────────────── */
export default function CoreNexaLanding() {
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);

  return (
    <div className="cnx-landing">
      <Navbar onOpenDemo={() => setIsDemoModalOpen(true)} />
      <HeroSection onOpenDemo={() => setIsDemoModalOpen(true)} />
      <TechStackSection />
      <FeaturesSection />
      <TestimonialsSection />
      <DemoSchedulerSection onOpenDemo={() => setIsDemoModalOpen(true)} />
      <ContactFooterSection />
      
      <ThemeSettingsBox />

      <DemoModal
        isOpen={isDemoModalOpen}
        onClose={() => setIsDemoModalOpen(false)}
      />
    </div>
  );
}

