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

function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  if (typeof window !== 'undefined') {
    window.addEventListener('scroll', () => {
      setScrolled(window.scrollY > 40);
    }, { passive: true });
  }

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
          <button className="cnx-btn cnx-btn--primary cnx-btn--sm">
            Get Started <ArrowRight size={15} />
          </button>
        </div>
      </div>
    </nav>
  );
}



export default Navbar;
