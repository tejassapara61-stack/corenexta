const fs = require('fs');
const content = fs.readFileSync('src/components/CoreNexaLanding.jsx', 'utf8');

const imports = `import { useState, useRef } from 'react';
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
      className={\`cnx-section \${className}\`}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.section>
  );
}`;

const extract = (regex, replacementName, exportName) => {
    let match = content.match(regex);
    if (!match) { console.log('Failed:', replacementName); return; }
    let code = match[0];
    fs.writeFileSync('src/components/' + replacementName, imports + '\n\n' + code + '\n\nexport default ' + exportName + ';\n');
}

extract(/function HeroSection\(\) \{[\s\S]*?(?=\/\* ───────────────|$)/, 'Hero.jsx', 'HeroSection');
extract(/const techLogos[\s\S]*?function TechStackSection\(\) \{[\s\S]*?(?=\/\* ───────────────|$)/, 'IntegrationWall.jsx', 'TechStackSection');
extract(/const features[\s\S]*?function FeaturesSection\(\) \{[\s\S]*?(?=\/\* ───────────────|$)/, 'FeatureGrid.jsx', 'FeaturesSection');
extract(/const testimonials[\s\S]*?function TestimonialsSection\(\) \{[\s\S]*?(?=\/\* ───────────────|$)/, 'Testimonials.jsx', 'TestimonialsSection');
extract(/const timeSlots[\s\S]*?function DemoSchedulerSection\(\) \{[\s\S]*?(?=\/\* ───────────────|$)/, 'FinalCTA.jsx', 'DemoSchedulerSection');
extract(/function ContactFooterSection\(\) \{[\s\S]*?(?=\/\* ───────────────|$)/, 'Footer.jsx', 'ContactFooterSection');
extract(/function Navbar\(\) \{[\s\S]*?(?=\/\* ───────────────|$)/, 'Navbar.jsx', 'Navbar');

console.log('Extraction complete');
