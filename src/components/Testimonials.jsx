import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Search, Mic, Calculator, ArrowRight, Play, Star, ChevronLeft, ChevronRight, Send, Bot, Database, MessageSquare, Zap, Shield, BarChart3, Users, Clock, CheckCircle2, Mail, Phone, MapPin, Globe, AtSign, Hash, Video, Layout, PenTool, Code } from 'lucide-react';
import './CoreNexaLanding.css';

export function Section({ children, className = '', id = '' }) {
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

const testimonials = [
  {
    name: 'Priya Sharma',
    role: 'VP of HR @ TechVista',
    avatar: 'PS',
    text: 'CoreNexa replaced our entire hiring pipeline. We went from 45-day hiring cycles to under 5 days. The AI interviews are indistinguishable from human ones.',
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
];

function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const visibleCount = 3;
  const maxIdx = testimonials.length - visibleCount;

  return (
    <Section className="cnx-testimonials" id="testimonials">
      <div className="cnx-testimonials__header">
        <span className="cnx-pill">Testimonials</span>
        <h2 className="cnx-section-title">
          Trusted by HR leaders at <span className="cnx-hero__gradient-text">500+ companies.</span>
        </h2>
        <p className="cnx-section-subtitle">
          See why fast-growing teams choose CoreNexa to transform their HR operations.
        </p>
      </div>
      <div className="cnx-testimonials__carousel">
        <button
          className="cnx-testimonials__nav cnx-testimonials__nav--prev"
          onClick={() => setActive((p) => Math.max(0, p - 1))}
          disabled={active === 0}
        >
          <ChevronLeft size={20} />
        </button>
        <div className="cnx-testimonials__track-wrapper">
          <motion.div
            className="cnx-testimonials__track"
            animate={{ x: `${-active * (100 / visibleCount)}%` }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          >
            {testimonials.map((t, i) => (
              <div key={i} className="cnx-testimonials__card">
                <div className="cnx-testimonials__stars">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} size={16} fill="#FBBF24" color="#FBBF24" />
                  ))}
                </div>
                <p className="cnx-testimonials__quote">&ldquo;{t.text}&rdquo;</p>
                <div className="cnx-testimonials__author">
                  <div className="cnx-testimonials__avatar">{t.avatar}</div>
                  <div>
                    <div className="cnx-testimonials__name">{t.name}</div>
                    <div className="cnx-testimonials__role">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
        <button
          className="cnx-testimonials__nav cnx-testimonials__nav--next"
          onClick={() => setActive((p) => Math.min(maxIdx, p + 1))}
          disabled={active >= maxIdx}
        >
          <ChevronRight size={20} />
        </button>
      </div>
      <div className="cnx-testimonials__dots">
        {Array.from({ length: maxIdx + 1 }).map((_, i) => (
          <button
            key={i}
            className={`cnx-testimonials__dot ${i === active ? 'active' : ''}`}
            onClick={() => setActive(i)}
          />
        ))}
      </div>
    </Section>
  );
}



export default TestimonialsSection;
