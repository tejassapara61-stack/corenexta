import { useState } from 'react';
import DashboardLayout from './DashboardLayout';
import './MarketingDashboard.css';

/* ── Mock Data ── */
const metrics = [
    {
        label: 'Active Campaigns',
        value: '12',
        change: '+3 this week',
        positive: true,
        color: '#A855F7',
        icon: (
            <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
            </svg>
        ),
    },
    {
        label: 'Total Reach (WhatsApp & Telegram)',
        value: '45,200',
        change: '+8.4K today',
        positive: true,
        color: '#22C55E',
        icon: (
            <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
    },
    {
        label: 'AI Content Generated',
        value: '128',
        change: '42 posts today',
        positive: true,
        color: '#4F46E5',
        icon: (
            <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
        ),
    },
    {
        label: 'Engagement Rate',
        value: '14.2%',
        change: '+2.3% vs last week',
        positive: true,
        color: '#0EA5E9',
        icon: (
            <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
        ),
    },
];

const contentPreviews = [
    {
        platform: 'LinkedIn',
        icon: '💼',
        color: '#0A66C2',
        content: "🚀 Exciting news! CoreNexa's AI-powered workforce automation has helped 200+ companies reduce manual HR tasks by 73%.\n\nOur latest case study shows how TechCorp saved 120 hours/month by automating:\n✅ Employee onboarding\n✅ Leave management\n✅ Policy Q&A with AI\n\n#HRTech #AIAutomation #FutureOfWork",
    },
    {
        platform: 'WhatsApp',
        icon: '📱',
        color: '#25D366',
        content: "Hey! 👋\n\nWe just launched something exciting at CoreNexa — an AI HR assistant that answers employee policy questions instantly.\n\nWant to see how it works? I can schedule a quick 15-min demo this week. Just reply with your preferred time! 📅",
    },
    {
        platform: 'Telegram',
        icon: '✈️',
        color: '#0088CC',
        content: "📢 CoreNexa Product Update\n\n🤖 New: AI-powered invoice processing — auto-extract, categorize, and log invoices from email.\n\n⚡ 342 invoices processed this month with 99.2% accuracy.\n\nTry it free → corenexa.io/demo",
    },
];

const broadcasts = [
    { time: '10:00 AM', name: 'Promo Blast — Q1 Offer', agent: 'WhatsApp Agent', status: 'Scheduled', active: true, recipients: '2,400' },
    { time: '11:30 AM', name: 'Product Update Newsletter', agent: 'Telegram Agent', status: 'Scheduled', active: true, recipients: '8,100' },
    { time: '01:00 PM', name: 'Case Study — TechCorp', agent: 'WhatsApp Agent', status: 'Scheduled', active: true, recipients: '1,200' },
    { time: '02:30 PM', name: 'Webinar Reminder', agent: 'Telegram Agent', status: 'Paused', active: false, recipients: '5,600' },
    { time: '04:00 PM', name: 'Follow-up — Demo Attendees', agent: 'WhatsApp Agent', status: 'Scheduled', active: true, recipients: '340' },
    { time: '06:00 PM', name: 'Evening Digest', agent: 'Telegram Agent', status: 'Paused', active: false, recipients: '12,400' },
];

const poweredBy = [
    { name: 'Canva', color: '#00C4CC' },
    { name: 'Claude', color: '#D97757' },
    { name: 'Gemini', color: '#4285F4' },
];

export default function MarketingDashboard() {
    const [prompt, setPrompt] = useState('');
    const [showPreviews, setShowPreviews] = useState(true);
    const [broadcastState, setBroadcastState] = useState(broadcasts.map((b) => b.active));

    const toggleBroadcast = (index) => {
        setBroadcastState((prev) => prev.map((v, i) => (i === index ? !v : v)));
    };

    const handleGenerate = (e) => {
        e.preventDefault();
        if (!prompt.trim()) return;
        setShowPreviews(true);
        setPrompt('');
    };

    return (
        <DashboardLayout
            breadcrumb={<>Dashboard <span style={{ color: 'var(--color-muted)', margin: '0 0.35rem' }}>/</span> <span>Marketing Automation</span></>}
        >
            <div className="mkt">
                {/* ── Metrics Row ── */}
                <div className="mkt__metrics">
                    {metrics.map((m, i) => (
                        <div key={i} className="mkt__metric-card">
                            <div className="mkt__metric-icon" style={{ background: `${m.color}12`, color: m.color }}>
                                {m.icon}
                            </div>
                            <div className="mkt__metric-content">
                                <div className="mkt__metric-label">{m.label}</div>
                                <div className="mkt__metric-value">{m.value}</div>
                                <div className="mkt__metric-change positive">
                                    <svg width="11" height="11" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 10l7-7m0 0l7 7m-7-7v18" />
                                    </svg>
                                    {m.change}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mkt__body">
                    {/* ── AI Content Studio ── */}
                    <div className="mkt__studio-card">
                        <div className="mkt__card-header">
                            <div>
                                <h3 className="mkt__card-title">AI Content Studio</h3>
                                <p className="mkt__card-subtitle">Generate multi-platform content with AI</p>
                            </div>
                            <div className="mkt__powered">
                                {poweredBy.map((tool) => (
                                    <span key={tool.name} className="mkt__powered-badge" style={{ background: `${tool.color}14`, color: tool.color, borderColor: `${tool.color}30` }}>
                                        {tool.name}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <form className="mkt__studio-input" onSubmit={handleGenerate}>
                            <textarea
                                placeholder="Draft a new campaign... e.g., 'Write a product launch announcement for our new AI HR assistant, targeting SMB founders'"
                                value={prompt}
                                onChange={(e) => setPrompt(e.target.value)}
                                rows={3}
                            />
                            <div className="mkt__studio-actions">
                                <div className="mkt__studio-hint">
                                    <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                                    </svg>
                                    AI will generate for LinkedIn, WhatsApp &amp; Telegram
                                </div>
                                <button type="submit" className="btn btn-primary" style={{ padding: '0.55rem 1.2rem', fontSize: '0.82rem' }}>
                                    <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                                    </svg>
                                    Generate Content
                                </button>
                            </div>
                        </form>

                        {showPreviews && (
                            <div className="mkt__previews">
                                {contentPreviews.map((preview, i) => (
                                    <div key={i} className="mkt__preview-card">
                                        <div className="mkt__preview-header">
                                            <span className="mkt__preview-icon">{preview.icon}</span>
                                            <span className="mkt__preview-platform" style={{ color: preview.color }}>{preview.platform}</span>
                                            <div className="mkt__preview-actions">
                                                <button className="mkt__preview-btn" title="Copy">
                                                    <svg width="13" height="13" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                                                    </svg>
                                                </button>
                                                <button className="mkt__preview-btn" title="Edit">
                                                    <svg width="13" height="13" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                                    </svg>
                                                </button>
                                            </div>
                                        </div>
                                        <div className="mkt__preview-text">{preview.content}</div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* ── Broadcast Scheduler ── */}
                    <div className="mkt__broadcast-card">
                        <div className="mkt__card-header">
                            <div>
                                <h3 className="mkt__card-title">Broadcast Scheduler</h3>
                                <p className="mkt__card-subtitle">n8n automated message queue</p>
                            </div>
                            <button className="btn btn-primary" style={{ padding: '0.45rem 0.9rem', fontSize: '0.78rem' }}>
                                + New Broadcast
                            </button>
                        </div>

                        <div className="mkt__broadcast-list">
                            {broadcasts.map((b, i) => (
                                <div key={i} className={`mkt__broadcast-row ${broadcastState[i] ? '' : 'mkt__broadcast-row--paused'}`}>
                                    <div className="mkt__broadcast-time">
                                        <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                        {b.time}
                                    </div>

                                    <div className="mkt__broadcast-info">
                                        <div className="mkt__broadcast-name">{b.name}</div>
                                        <div className="mkt__broadcast-agent">{b.agent} · {b.recipients} recipients</div>
                                    </div>

                                    <span className={`mkt__broadcast-status mkt__broadcast-status--${broadcastState[i] ? 'scheduled' : 'paused'}`}>
                                        {broadcastState[i] ? 'Scheduled' : 'Paused'}
                                    </span>

                                    <label className="mkt__toggle">
                                        <input
                                            type="checkbox"
                                            checked={broadcastState[i]}
                                            onChange={() => toggleBroadcast(i)}
                                        />
                                        <span className="mkt__toggle-slider" />
                                    </label>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
