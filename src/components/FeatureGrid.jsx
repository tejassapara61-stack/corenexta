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



export default FeaturesSection;
