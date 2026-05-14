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
              <div key={`${logo.name}-${i}`} className="cnx-tech__logo-card">
                <Icon size={28} strokeWidth={1.5} />
                <span>{logo.name}</span>
              </div>
            );
          })}
        </motion.div>
      </div>
    </Section>
  );
}



export default TechStackSection;
