import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X, Zap, ArrowRight, Calendar, CheckCircle2,
  Loader2, User, Mail, Building2, Clock, Sparkles
} from 'lucide-react';
import './DemoModal.css';

/* ═══════════════════════════════════════════════════════════
   EmailJS Integration Guide (Serverless Email)
   ═══════════════════════════════════════════════════════════
   
   To send automated welcome/confirmation emails without a backend:
   
   1. Sign up at https://www.emailjs.com/ (free tier: 200 emails/mo)
   2. Create an Email Service (connect Gmail / Outlook / custom SMTP)
   3. Create an Email Template with variables:
      - {{from_name}}  → user's full name
      - {{to_email}}   → user's work email
      - {{company}}    → company name  
      - {{demo_date}}  → selected date/time
   4. Install: npm install @emailjs/browser
   5. Initialize in your app:
      
      import emailjs from '@emailjs/browser';
      emailjs.init('YOUR_PUBLIC_KEY');
   
   6. In handleSubmit, replace the simulated delay with:
      
      await emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', {
        from_name: form.name,
        to_email: form.email,
        company: form.company,
        demo_date: new Date(form.datetime).toLocaleString(),
      });
   
   This sends a branded confirmation email to the user instantly.
   ═══════════════════════════════════════════════════════════ */

/**
 * Generates a Google Calendar "Add Event" URL.
 * Opens in a new tab so the user can add the demo to their calendar.
 */
function generateCalendarLink(name, dateString) {
  const startDate = new Date(dateString);
  const endDate = new Date(startDate.getTime() + 30 * 60 * 1000); // 30 min duration

  // Format: YYYYMMDDTHHMMSS (no dashes, no colons)
  const fmt = (d) =>
    d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `CoreNexa Demo — ${name}`,
    dates: `${fmt(startDate)}/${fmt(endDate)}`,
    details: `Personalized CoreNexa product walkthrough for ${name}.\n\nJoin via Google Meet: https://meet.google.com/corenexa-demo\n\nPrepare questions about your HR automation needs.`,
    location: 'Google Meet (link in description)',
    sf: 'true',
    output: 'xml',
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

/* ─── Overlay backdrop animation ─── */
const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
  exit: { opacity: 0 },
};

/* ─── Modal card animation ─── */
const modalVariants = {
  hidden: { opacity: 0, scale: 0.95, y: 20 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: 'spring', damping: 25, stiffness: 300 },
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    y: 10,
    transition: { duration: 0.2 },
  },
};

/* ─── Content swap animation ─── */
const contentVariants = {
  initial: { opacity: 0, y: 20, scale: 0.97 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: -20, scale: 0.97 },
};

export default function DemoModal({ isOpen, onClose }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    datetime: '',
  });
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [calendarUrl, setCalendarUrl] = useState('');
  const formRef = useRef(null);

  // Reset state when modal closes
  useEffect(() => {
    if (!isOpen) {
      const timeout = setTimeout(() => {
        setStatus('idle');
        setForm({ name: '', email: '', company: '', datetime: '' });
        setCalendarUrl('');
      }, 300);
      return () => clearTimeout(timeout);
    }
  }, [isOpen]);

  // Trap ESC key
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  // Set min datetime to now
  const getMinDateTime = () => {
    const now = new Date();
    now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
    return now.toISOString().slice(0, 16);
  };

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    try {
      /* ────────────────────────────────────────────────
         REPLACE this simulated delay with emailjs.send()
         See the guide at the top of this file.
         ──────────────────────────────────────────────── */
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Generate the calendar link for the success screen
      const url = generateCalendarLink(form.name, form.datetime);
      setCalendarUrl(url);
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="demo-overlay"
          variants={overlayVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={onClose}
        >
          <motion.div
            className="demo-modal"
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Book a demo"
          >
            {/* ─── Decorative glow orbs ─── */}
            <div className="demo-modal__orb demo-modal__orb--1" />
            <div className="demo-modal__orb demo-modal__orb--2" />

            {/* ─── Close button ─── */}
            <button className="demo-modal__close" onClick={onClose} aria-label="Close">
              <X size={18} strokeWidth={2.5} />
            </button>

            {/* ─── Content swap with AnimatePresence ─── */}
            <AnimatePresence mode="wait">
              {status === 'success' ? (
                /* ═══════════ SUCCESS STATE ═══════════ */
                <motion.div
                  key="success"
                  className="demo-modal__success"
                  variants={contentVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                  {/* Glowing checkmark */}
                  <motion.div
                    className="demo-modal__check"
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: 'spring', damping: 12, stiffness: 200, delay: 0.15 }}
                  >
                    <CheckCircle2 size={36} strokeWidth={2} />
                  </motion.div>

                  <motion.h3
                    className="demo-modal__success-title"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    Demo Requested Successfully!
                  </motion.h3>

                  <motion.p
                    className="demo-modal__success-desc"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    We've sent a calendar invite and a welcome email to your inbox.
                    Our team will reach out within 2 hours.
                  </motion.p>

                  <motion.div
                    className="demo-modal__success-actions"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                  >
                    <a
                      href={calendarUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="demo-modal__cal-btn"
                    >
                      <Calendar size={18} />
                      Add to Google Calendar
                      <ArrowRight size={16} />
                    </a>
                    <button className="demo-modal__done-btn" onClick={onClose}>
                      Done
                    </button>
                  </motion.div>
                </motion.div>
              ) : (
                /* ═══════════ FORM STATE ═══════════ */
                <motion.div
                  key="form"
                  variants={contentVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  transition={{ duration: 0.3 }}
                >
                  {/* Header */}
                  <div className="demo-modal__header">
                    <div className="demo-modal__header-icon">
                      <Sparkles size={20} />
                    </div>
                    <h3 className="demo-modal__title">Book a Live Demo</h3>
                    <p className="demo-modal__desc">
                      See how CoreNexa can automate your entire HR operations in a
                      personalized 30-minute walkthrough.
                    </p>
                  </div>

                  {/* Form */}
                  <form
                    ref={formRef}
                    className="demo-modal__form"
                    onSubmit={handleSubmit}
                  >
                    {/* Full Name */}
                    <div className="demo-modal__field">
                      <label htmlFor="demo-name">
                        <User size={14} />
                        Full Name
                      </label>
                      <input
                        id="demo-name"
                        name="name"
                        type="text"
                        placeholder="Jane Doe"
                        value={form.name}
                        onChange={handleChange}
                        required
                        autoComplete="name"
                      />
                    </div>

                    {/* Work Email */}
                    <div className="demo-modal__field">
                      <label htmlFor="demo-email">
                        <Mail size={14} />
                        Work Email
                      </label>
                      <input
                        id="demo-email"
                        name="email"
                        type="email"
                        placeholder="jane@company.com"
                        value={form.email}
                        onChange={handleChange}
                        required
                        autoComplete="email"
                      />
                    </div>

                    {/* Company Name */}
                    <div className="demo-modal__field">
                      <label htmlFor="demo-company">
                        <Building2 size={14} />
                        Company Name
                      </label>
                      <input
                        id="demo-company"
                        name="company"
                        type="text"
                        placeholder="Acme Corp."
                        value={form.company}
                        onChange={handleChange}
                        required
                        autoComplete="organization"
                      />
                    </div>

                    {/* Date & Time */}
                    <div className="demo-modal__field">
                      <label htmlFor="demo-datetime">
                        <Clock size={14} />
                        Select Preferred Date & Time
                      </label>
                      <input
                        id="demo-datetime"
                        name="datetime"
                        type="datetime-local"
                        min={getMinDateTime()}
                        value={form.datetime}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    {/* Error message */}
                    {status === 'error' && (
                      <motion.p
                        className="demo-modal__error"
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                      >
                        Something went wrong. Please try again.
                      </motion.p>
                    )}

                    {/* Submit button */}
                    <button
                      type="submit"
                      className="demo-modal__submit"
                      disabled={status === 'sending'}
                    >
                      {status === 'sending' ? (
                        <>
                          <Loader2 size={18} className="demo-modal__spinner" />
                          Confirming...
                        </>
                      ) : (
                        <>
                          <Zap size={18} />
                          Confirm Demo
                          <ArrowRight size={16} />
                        </>
                      )}
                    </button>

                    {/* Trust signal */}
                    <p className="demo-modal__trust">
                      <CheckCircle2 size={13} />
                      Free consultation · No credit card required
                    </p>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
