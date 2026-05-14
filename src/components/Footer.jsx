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

function ContactFooterSection() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
  };

  return (
    <>
      <Section className="cnx-contact" id="contact">
        <div className="cnx-contact__inner">
          <div className="cnx-contact__info">
            <span className="cnx-pill">Get in Touch</span>
            <h2 className="cnx-section-title" style={{ textAlign: 'left' }}>
              Ready to transform your <span className="cnx-hero__gradient-text">HR operations?</span>
            </h2>
            <p className="cnx-section-subtitle" style={{ textAlign: 'left', margin: '1rem 0 2rem' }}>
              Our team responds within 2 hours. Let's discuss how CoreNexa fits your unique needs.
            </p>
            <div className="cnx-contact__details">
              <div className="cnx-contact__detail">
                <Mail size={18} />
                <span>hello@corenexa.io</span>
              </div>
              <div className="cnx-contact__detail">
                <Phone size={18} />
                <span>+91 98765 43210</span>
              </div>
              <div className="cnx-contact__detail">
                <MapPin size={18} />
                <span>Mumbai, India · San Francisco, USA</span>
              </div>
            </div>
          </div>
          <form className="cnx-contact__form" onSubmit={(e) => e.preventDefault()}>
            <div className="cnx-contact__field">
              <label>Full Name</label>
              <input type="text" placeholder="John Doe" value={formData.name} onChange={handleChange('name')} />
            </div>
            <div className="cnx-contact__field">
              <label>Work Email</label>
              <input type="email" placeholder="john@company.com" value={formData.email} onChange={handleChange('email')} />
            </div>
            <div className="cnx-contact__field">
              <label>Message</label>
              <textarea rows={4} placeholder="Tell us about your HR challenges..." value={formData.message} onChange={handleChange('message')} />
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
            <a href="#"><AtSign size={18} /></a>
            <a href="#"><Hash size={18} /></a>
            <a href="#"><Globe size={18} /></a>
            <a href="#"><Video size={18} /></a>
            <a href="#"><Code size={18} /></a>
          </div>
        </div>
      </footer>
    </>
  );
}



export default ContactFooterSection;
