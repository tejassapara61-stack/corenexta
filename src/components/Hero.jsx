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

function HeroSection() {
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
          <button className="cnx-btn cnx-btn--primary cnx-btn--glow">
            <Zap size={18} />
            Deploy CoreNexa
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



export default HeroSection;
