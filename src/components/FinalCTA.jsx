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

const timeSlots = ['9:00 AM', '10:00 AM', '11:30 AM', '1:00 PM', '2:30 PM', '4:00 PM'];

function DemoSchedulerSection() {
  const [selectedDay, setSelectedDay] = useState(12);
  const [selectedTime, setSelectedTime] = useState('10:00 AM');
  const today = new Date();
  const monthName = today.toLocaleString('default', { month: 'long' });
  const year = today.getFullYear();

  const daysInMonth = new Date(year, today.getMonth() + 1, 0).getDate();
  const firstDow = new Date(year, today.getMonth(), 1).getDay();
  const calDays = [];
  for (let i = 0; i < firstDow; i++) calDays.push(null);
  for (let d = 1; d <= daysInMonth; d++) calDays.push(d);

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
      <div className="cnx-demo__container">
        {/* Calendar */}
        <div className="cnx-demo__calendar">
          <div className="cnx-demo__cal-header">
            <ChevronLeft size={18} />
            <span>{monthName} {year}</span>
            <ChevronRight size={18} />
          </div>
          <div className="cnx-demo__cal-weekdays">
            {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => (
              <span key={d}>{d}</span>
            ))}
          </div>
          <div className="cnx-demo__cal-grid">
            {calDays.map((day, i) => (
              <button
                key={i}
                className={`cnx-demo__cal-day ${day === selectedDay ? 'selected' : ''} ${!day ? 'empty' : ''} ${day && day < today.getDate() ? 'past' : ''}`}
                onClick={() => day && day >= today.getDate() && setSelectedDay(day)}
                disabled={!day || day < today.getDate()}
              >
                {day}
              </button>
            ))}
          </div>
        </div>
        {/* Time Slots */}
        <div className="cnx-demo__times">
          <h3 className="cnx-demo__times-title">
            <Clock size={18} />
            Available Times — {monthName} {selectedDay}
          </h3>
          <div className="cnx-demo__time-grid">
            {timeSlots.map((slot) => (
              <button
                key={slot}
                className={`cnx-demo__time-slot ${slot === selectedTime ? 'selected' : ''}`}
                onClick={() => setSelectedTime(slot)}
              >
                {slot}
              </button>
            ))}
          </div>
          <div className="cnx-demo__selected-info">
            <CheckCircle2 size={16} />
            <span>30 min · Google Meet · Free consultation</span>
          </div>
          <button className="cnx-btn cnx-btn--primary cnx-btn--glow cnx-btn--full">
            Confirm Booking
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </Section>
  );
}



export default DemoSchedulerSection;
