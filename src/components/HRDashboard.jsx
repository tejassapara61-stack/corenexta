import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import DashboardLayout from './DashboardLayout';
import './HRDashboard.css';
import './ResumeScreening.css';

/* ─── Webhook ─── */
const WEBHOOK_URL = 'https://tejas97.me/webhook/AI%20Recruitment%20Engine';

/* ─── Professional Loading Messages - */
const LOADING_MESSAGES = [
    'Connecting to LinkedIn data pipeline...',
    'Scraping candidate profiles...',
    'Running NLP skill analysis...',
    'Calculating AI match scores...',
    'Ranking top candidates...',
    'Generating AI reasoning...',
    'Finalizing results...',
];

/* ─── Score Helpers ─── */
function getScoreColor(score) {
    if (score >= 85) return '#34d399';
    if (score >= 70) return '#fbbf24';
    return '#f87171';
}

function getVerdictStyle(verdict) {
    const v = (verdict || '').toLowerCase();
    if (v.includes('excellent')) return { bg: 'rgba(52,211,153,0.12)', color: '#34d399', border: 'rgba(52,211,153,0.25)' };
    if (v.includes('strong')) return { bg: 'rgba(34,211,238,0.12)', color: '#22d3ee', border: 'rgba(34,211,238,0.25)' };
    if (v.includes('potential')) return { bg: 'rgba(251,191,36,0.12)', color: '#fbbf24', border: 'rgba(251,191,36,0.25)' };
    return { bg: 'rgba(248,113,113,0.12)', color: '#f87171', border: 'rgba(248,113,113,0.25)' };
}

/* ─── Circular Progress ─── */
function CircularScore({ score }) {
    const radius = 22;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (score / 100) * circumference;
    const color = getScoreColor(score);

    return (
        <div className="relative w-14 h-14 flex-shrink-0">
            <svg viewBox="0 0 52 52" className="w-full h-full" style={{ transform: 'rotate(-90deg)' }}>
                <circle cx="26" cy="26" r={radius} fill="none" stroke="rgba(100,116,139,0.12)" strokeWidth="4.5" />
                <circle
                    cx="26" cy="26" r={radius} fill="none"
                    stroke={color} strokeWidth="4.5" strokeLinecap="round"
                    strokeDasharray={circumference} strokeDashoffset={offset}
                    style={{ transition: 'stroke-dashoffset 1s ease-out', filter: `drop-shadow(0 0 6px ${color}55)` }}
                />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center text-xs font-extrabold" style={{ color }}>{score}</span>
        </div>
    );
}

/* ─── SVG Icons ─── */
const SparkleIcon = () => (
    <svg className="w-4 h-4 flex-shrink-0 text-indigo-400 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456z" />
    </svg>
);

const CheckUserIcon = () => (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
    </svg>
);

const RejectIcon = () => (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
);

const LinkedInIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
);

/* ─── HR Module Navigation Cards ─── */
const hrModules = [
    {
        title: 'AI Recruitment Engine',
        sub: 'Automated LinkedIn profile scanning & AI scoring',
        path: '/dashboard/hr',
        color: '#4F46E5',
        icon: (
            <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
        ),
    },
    {
        title: 'Level 1 Interviews',
        sub: 'Review AI voice/chat pre-screening',
        path: '/dashboard/hr/interviews',
        color: '#0EA5E9',
        icon: (
            <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
        ),
    },
    {
        title: 'HR FAQ Bot',
        sub: 'Manage automated employee queries',
        path: '/dashboard/hr/faq',
        color: '#22C55E',
        icon: (
            <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
            </svg>
        ),
    },
    {
        title: 'Document Collection',
        sub: 'Track automated onboarding KYC',
        path: '/dashboard/hr/docs',
        color: '#F59E0B',
        icon: (
            <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4m-14 0v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
            </svg>
        ),
    },
    {
        title: 'Offer Letters',
        sub: 'Review, Approve & Send AI-drafted offers',
        path: '/dashboard/hr/offers',
        color: '#A855F7',
        icon: (
            <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
        ),
    },
    {
        title: 'Leave Approvals',
        sub: 'Manager-in-the-loop leave sanctions',
        path: '/dashboard/hr/leaves',
        color: '#EC4899',
        icon: (
            <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
        ),
    },
    {
        title: 'Payroll Processing',
        sub: 'Final human review of AI payroll calculations',
        path: '/dashboard/hr/payroll',
        color: '#14B8A6',
        icon: (
            <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
    },
];

/* ─── Ultra-Premium SaaS Candidate Card ─── */
function CandidateCard({ candidate, index, onMoveToInterview, onReject }) {
    const skills = (candidate['Skills'] || '').split(',').map(s => s.trim()).filter(Boolean);
    const score = Number(candidate['Match Score']) || 0;

    // Mapping Data securely
    const name = candidate['Candidate Name'] || candidate.name || 'Unknown Candidate';
    const role = candidate['Job Role'] || candidate.role || 'Not Specified';
    const verdict = candidate['Verdict'] || candidate.verdict || 'Scored';
    const reasoning = candidate['AI Reasoning'] || candidate.aiReasoning || 'AI analysis completed successfully.';
    const linkedinUrl = candidate['LinkedIn URL'] || candidate.linkedin || '#';

    return (
        <div className="saas-card">
            {/* Left Side: Details */}
            <div className="saas-content">
                <div className="saas-header">
                    <div>
                        <h3 className="saas-name">{name}</h3>
                        <div className="saas-role">{role}</div>
                        <div className="saas-status-wrap">
                            <span className="saas-pulse-dot"></span>
                            Status: {verdict}
                        </div>
                    </div>
                </div>

                {/* Skills Row */}
                {skills.length > 0 && (
                    <div className="saas-skills">
                        {skills.slice(0, 5).map((skill, i) => (
                            <span key={i} className="saas-skill-pill">{skill}</span>
                        ))}
                        {skills.length > 5 && <span className="saas-skill-pill">+{skills.length - 5}</span>}
                    </div>
                )}

                {/* AI Reasoning Block */}
                <div className="saas-ai-box">
                    <div className="saas-ai-title">
                        <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
                        </svg>
                        AI ANALYSIS
                    </div>
                    <p className="saas-ai-text">{reasoning}</p>
                </div>

                {/* Official LinkedIn Button */}
                <a href={linkedinUrl} target="_blank" rel="noopener noreferrer" className="saas-linkedin">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                    View Profile
                </a>
            </div>

            {/* Right Side: Score & Actions */}
            <div className="saas-actions">
                <div className="saas-score-wrap">
                    <div className="saas-score-badge" style={{ background: score >= 80 ? '#10b981' : score >= 60 ? '#f59e0b' : '#ef4444' }}>
                        {score >= 80 ? 'STRONG MATCH' : score >= 60 ? 'POTENTIAL' : 'WEAK MATCH'}
                    </div>
                    <div className="saas-score-num">{score}%</div>
                    <div className="saas-score-label">MATCH SCORE</div>
                </div>

                <button onClick={() => onMoveToInterview(index)} className="saas-btn-primary">
                    <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                    Move to Level 1
                </button>

                <button onClick={() => onReject(index)} className="saas-btn-reject">
                    <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    Reject
                </button>
            </div>
        </div>
    );
}

/* ═══════════════════════════════════════════════════
   MAIN COMPONENT
   ═══════════════════════════════════════════════════ */

export default function HRDashboard() {
    const navigate = useNavigate();
    /* ── State ── */
    // Data load karte waqt local storage check karo (Reload Fix)
    const [aiMatches, setAiMatches] = useState(() => {
        const savedData = localStorage.getItem('coreNexaMatches');
        return savedData ? JSON.parse(savedData) : [];
    });
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalPhase, setModalPhase] = useState('form'); // form | loading | error
    const [formData, setFormData] = useState({ jobRole: '', location: '', workMode: 'Remote' });
    const [loadingTextIndex, setLoadingTextIndex] = useState(0);
    const [error, setError] = useState(null);
    const timersRef = useRef([]);

    /* ── Cleanup timers on unmount ── */
    useEffect(() => {
        return () => timersRef.current.forEach(t => clearTimeout(t));
    }, []);

    /* ── Cycle loading text every 2.5s while loading ── */
    useEffect(() => {
        if (modalPhase !== 'loading') return;
        setLoadingTextIndex(0);
        const interval = setInterval(() => {
            setLoadingTextIndex(prev => (prev + 1) % LOADING_MESSAGES.length);
        }, 2500);
        return () => clearInterval(interval);
    }, [modalPhase]);

    /* ── Form Change ── */
    const handleChange = (e) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    /* ── Open / Close Modal ── */
    const openModal = () => {
        setModalPhase('form');
        setLoadingTextIndex(0);
        setError(null);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        timersRef.current.forEach(t => clearTimeout(t));
        timersRef.current = [];
        setIsModalOpen(false);
        setModalPhase('form');
        setLoadingTextIndex(0);
        setError(null);
    };

    // N8n Webhook function (Jab data aayega toh save karega)
    const fetchWebhookData = async (payload) => {
        const response = await fetch(WEBHOOK_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
        });

        if (!response.ok) {
            throw new Error(`Server responded with ${response.status}: ${response.statusText}`);
        }

        const data = await response.json();
        console.log('Raw API Response:', data);

        const arr = Array.isArray(data) ? data : (data.candidates || data.results || data.data || []);
        const formattedData = arr.map(item => item.fields || item);

        const newData = formattedData.map(f => ({
            'Candidate Name': f['Candidate Name'] || '',
            'Job Role': f['Job Role'] || '',
            'LinkedIn URL': f['LinkedIn URL'] || '',
            'companyName': f['companyName'] || '',
            'Match Score': Number(f['Match Score']) || 0,
            'Verdict': f['Verdict'] || '',
            'Skills': f['Skills'] || '',
            'AI Reasoning': f['AI Reasoning'] || '',
        }));

        setAiMatches(newData);
        localStorage.setItem('coreNexaMatches', JSON.stringify(newData));
        return newData;
    };

    /* ── Start Scan ── */
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.jobRole.trim() || !formData.location.trim()) return;

        setModalPhase('loading');
        setError(null);

        let fetchError = null;

        try {
            await fetchWebhookData({
                job_role: formData.jobRole.trim(),
                location: formData.location.trim(),
                work_mode: formData.workMode,
            });
        } catch (err) {
            console.error('AI Scan Error:', err);
            fetchError = err.message || 'Failed to connect to AI Engine. Please check n8n webhook.';
        } finally {
            // This ALWAYS runs — spinner never hangs infinitely
            if (fetchError) {
                setError(fetchError);
                setModalPhase('error');
            } else {
                closeModal();
            }
        }
    };

    /* ── Card Actions ── */
    const handleMoveToInterview = (index) => {
        const candidate = aiMatches[index];
        // Remove from current list
        setAiMatches((prev) => {
            const newArr = prev.filter((_, i) => i !== index);
            localStorage.setItem('coreNexaMatches', JSON.stringify(newArr));
            return newArr;
        });
        // Navigate to interviews page with candidate data
        navigate('/dashboard/hr/interviews', { state: { candidate } });
    };

    const handleReject = (index) => {
        setAiMatches((prev) => {
            const newArr = prev.filter((_, i) => i !== index);
            localStorage.setItem('coreNexaMatches', JSON.stringify(newArr));
            return newArr;
        });
    };

    return (
        <DashboardLayout
            breadcrumb={
                <>Dashboard <span style={{ color: 'var(--color-muted)', margin: '0 0.35rem' }}>/</span> <span>HR Master Hub</span></>
            }
        >
            <div className="hr">
                {/* ── Page Header ── */}
                <div className="hr__page-head">
                    <div>
                        <h2 className="hr__page-title">HR Master Hub</h2>
                        <p className="hr__page-desc">AI-powered recruitment, onboarding, and workforce management — all in one place.</p>
                    </div>
                    <div className="hr__page-badge">
                        <span className="hr__live-dot" />
                        n8n Agents Active
                    </div>
                </div>

                {/* ═══════════════════════════════════════════════
                    SECTION 1 — AI Recruitment Engine
                   ═══════════════════════════════════════════════ */}
                <div className="hr__section">
                    <div className="hr__section-head">
                        <div className="hr__section-icon hr__section-icon--primary">
                            <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                        </div>
                        <div className="flex-1">
                            <h3 className="hr__section-title">AI Recruitment Engine</h3>
                            <p className="hr__section-sub">Create a Job Description and let AI scan & shortlist candidates instantly.</p>
                        </div>
                        <button onClick={openModal} className="hr__jd-btn" id="create-jd-scan-btn">
                            <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                            Scan Candidates
                        </button>
                    </div>

                    {/* Top AI Matches */}
                    <div className="hr__matches-head">
                        <h4 className="hr__matches-title">
                            <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" /></svg>
                            Top AI Matches
                        </h4>
                        {aiMatches.length > 0 && (
                            <span className="hr__matches-count">{aiMatches.length} candidates found</span>
                        )}
                    </div>

                    <AnimatePresence mode="wait">
                        {aiMatches.length === 0 ? (
                            /* ── Empty State ── */
                            <motion.div
                                key="empty"
                                initial={{ opacity: 0, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.4 }}
                                className="flex flex-col items-center justify-center py-16 px-6 rounded-2xl border-2 border-dashed border-slate-200 bg-gradient-to-br from-slate-50/50 to-indigo-50/30"
                            >
                                <div className="w-16 h-16 rounded-2xl bg-indigo-100/80 flex items-center justify-center mb-5">
                                    <svg className="w-8 h-8 text-indigo-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                                    </svg>
                                </div>
                                <h4 className="text-base font-bold text-slate-800 mb-1.5">No recent scans</h4>
                                <p className="text-sm text-slate-500 text-center max-w-xs">Run the AI Recruitment Engine to find and rank top candidates for your open roles.</p>
                                <button onClick={openModal} className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-white bg-gradient-to-r from-indigo-600 to-violet-600 rounded-xl shadow-md shadow-indigo-200/50 hover:shadow-lg hover:shadow-indigo-300/50 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer">
                                    <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                                    Start AI Scan
                                </button>
                            </motion.div>
                        ) : (
                            /* ── Candidate Cards List ── */
                            <motion.div
                                key="results"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.4 }}
                                className="flex flex-col gap-6 w-full"
                            >
                                {aiMatches.map((candidate, i) => (
                                    <CandidateCard
                                        key={`${candidate['Candidate Name']}-${i}`}
                                        candidate={candidate}
                                        index={i}
                                        onMoveToInterview={handleMoveToInterview}
                                        onReject={handleReject}
                                    />
                                ))}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* ═══════════════════════════════════════════════
                    SECTION 3 — HR Module Navigation
                   ═══════════════════════════════════════════════ */}
                <div className="hr__section">
                    <div className="hr__section-head">
                        <div className="hr__section-icon hr__section-icon--secondary">
                            <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>
                        </div>
                        <div>
                            <h3 className="hr__section-title">HR Modules</h3>
                            <p className="hr__section-sub">Navigate to specialized HR workflows — powered by AI and human oversight.</p>
                        </div>
                    </div>

                    <div className="hr__modules">
                        {hrModules.map((mod, i) => (
                            <Link key={i} to={mod.path} className="hr__mod-card">
                                <div className="hr__mod-icon" style={{ background: `${mod.color}10`, color: mod.color }}>
                                    {mod.icon}
                                </div>
                                <div className="hr__mod-body">
                                    <h4 className="hr__mod-title">{mod.title}</h4>
                                    <p className="hr__mod-sub">{mod.sub}</p>
                                </div>
                                <svg className="hr__mod-arrow" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>

            {/* ═══════════════════════════════════════════════
                MODAL — Glassmorphism Overlay
               ═══════════════════════════════════════════════ */}
            <AnimatePresence>
                {isModalOpen && (
                    <motion.div
                        className="hr__modal-overlay"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        onClick={(e) => { if (e.target === e.currentTarget && modalPhase === 'form') closeModal(); }}
                    >
                        <motion.div
                            className="hr__modal-glass"
                            initial={{ opacity: 0, scale: 0.92, y: 30 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.92, y: 30 }}
                            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                        >
                            {/* Close button (form or error phase) */}
                            {(modalPhase === 'form' || modalPhase === 'error') && (
                                <button onClick={closeModal} className="hr__modal-close" aria-label="Close">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            )}

                            <AnimatePresence mode="wait">
                                {modalPhase === 'form' ? (
                                    /* ── Form Phase ── */
                                    <motion.div
                                        key="modal-form"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0, x: -30 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        <div className="hr__modal-header">
                                            <div className="hr__modal-badge">
                                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
                                                </svg>
                                                AI Recruitment Engine
                                            </div>
                                            <h2 className="hr__modal-title">Create Job Description & Scan</h2>
                                            <p className="hr__modal-desc">Configure your search parameters and let AI find the best candidates from LinkedIn.</p>
                                        </div>

                                        <form onSubmit={handleSubmit} className="hr__modal-form">
                                            <div className="hr__modal-field">
                                                <label className="hr__modal-label" htmlFor="modal-role">Job Role</label>
                                                <input className="hr__modal-input" type="text" id="modal-role" name="jobRole"
                                                    placeholder="e.g. Python Developer" value={formData.jobRole} onChange={handleChange} required />
                                            </div>
                                            <div className="hr__modal-field">
                                                <label className="hr__modal-label" htmlFor="modal-loc">Location</label>
                                                <input className="hr__modal-input" type="text" id="modal-loc" name="location"
                                                    placeholder="e.g. Ahmedabad" value={formData.location} onChange={handleChange} required />
                                            </div>
                                            <div className="hr__modal-field">
                                                <label className="hr__modal-label" htmlFor="modal-mode">Work Mode</label>
                                                <div className="hr__modal-select-wrap">
                                                    <select className="hr__modal-input hr__modal-select" id="modal-mode" name="workMode"
                                                        value={formData.workMode} onChange={handleChange}>
                                                        <option value="Remote">Remote</option>
                                                        <option value="Hybrid">Hybrid</option>
                                                        <option value="On-site">On-site</option>
                                                    </select>
                                                    <svg className="hr__modal-chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                                                    </svg>
                                                </div>
                                            </div>
                                            <button type="submit" className="hr__modal-submit">
                                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
                                                </svg>
                                                Initiate AI Scan
                                            </button>
                                        </form>
                                    </motion.div>
                                ) : modalPhase === 'loading' ? (
                                    /* ── Professional AI Loading Phase ── */
                                    <motion.div
                                        key="modal-loading"
                                        initial={{ opacity: 0, scale: 0.96 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.96 }}
                                        transition={{ duration: 0.4 }}
                                        className="flex flex-col items-center justify-center py-16 px-6"
                                    >
                                        {/* Glowing AI Spinner */}
                                        <div className="hr__ai-spinner-wrapper">
                                            <div className="hr__ai-spinner" />
                                            <div className="hr__ai-spinner-glow" />
                                            <svg className="w-7 h-7 text-indigo-400 absolute" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
                                            </svg>
                                        </div>

                                        <h3 className="text-lg font-bold text-slate-100 mt-8 mb-2">AI Engine Processing</h3>
                                        <p className="text-sm text-slate-400 mb-6">Analyzing candidates for <span className="text-indigo-400 font-semibold">{formData.jobRole}</span></p>

                                        {/* Cycling Status Text */}
                                        <AnimatePresence mode="wait">
                                            <motion.p
                                                key={loadingTextIndex}
                                                initial={{ opacity: 0, y: 8 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: -8 }}
                                                transition={{ duration: 0.35 }}
                                                className="text-sm text-indigo-300/80 font-medium tracking-wide"
                                            >
                                                {LOADING_MESSAGES[loadingTextIndex]}
                                            </motion.p>
                                        </AnimatePresence>

                                        {/* Subtle progress dots */}
                                        <div className="flex items-center gap-1.5 mt-8">
                                            {[0, 1, 2].map(i => (
                                                <div key={i} className="w-1.5 h-1.5 rounded-full bg-indigo-400/60" style={{ animation: `hr-dot-pulse 1.4s ease-in-out ${i * 0.2}s infinite` }} />
                                            ))}
                                        </div>
                                    </motion.div>
                                ) : (
                                    /* ── Error Phase ── */
                                    <motion.div
                                        key="modal-error"
                                        initial={{ opacity: 0, scale: 0.96 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.96 }}
                                        transition={{ duration: 0.35 }}
                                        className="flex flex-col items-center justify-center py-14 px-6 text-center"
                                    >
                                        {/* Error Icon */}
                                        <div className="w-16 h-16 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center mb-6">
                                            <svg className="w-8 h-8 text-red-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                                            </svg>
                                        </div>

                                        <h3 className="text-lg font-bold text-slate-100 mb-2">Connection Failed</h3>
                                        <p className="text-sm text-red-400/90 leading-relaxed max-w-xs mb-2">
                                            {error || 'Failed to connect to AI Engine. Please check n8n webhook.'}
                                        </p>
                                        <p className="text-xs text-slate-500 mb-8">Check your network connection or verify the n8n workflow is active.</p>

                                        <div className="flex items-center gap-3">
                                            <button
                                                onClick={() => { setModalPhase('form'); setError(null); }}
                                                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-white bg-gradient-to-r from-indigo-600 to-violet-600 rounded-xl shadow-md shadow-indigo-500/25 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
                                            >
                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182" />
                                                </svg>
                                                Try Again
                                            </button>
                                            <button
                                                onClick={closeModal}
                                                className="inline-flex items-center px-5 py-2.5 text-sm font-semibold text-slate-400 bg-slate-800/50 border border-slate-700/50 rounded-xl hover:text-slate-300 hover:border-slate-600 transition-all duration-200 cursor-pointer"
                                            >
                                                Dismiss
                                            </button>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </DashboardLayout>
    );
}
