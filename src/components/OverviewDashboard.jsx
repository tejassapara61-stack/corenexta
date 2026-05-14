import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import DashboardLayout from './DashboardLayout';
import CreateJD from './CreateJD';
import './OverviewDashboard.css';

/* ── Mock Data ── */
const masterMetrics = [
    {
        label: 'Gross Revenue',
        value: '₹2,84,520',
        subtext: 'Last 30 days',
        change: '+12.4%',
        positive: true,
        color: '#22C55E',
        gradient: ['#22C55E', '#16A34A'],
        dept: 'Finance',
        icon: (
            <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
    },
    {
        label: 'Total Leads Scraped',
        value: '12,847',
        subtext: 'Apify + CRM pipeline',
        change: '+1,204 today',
        positive: true,
        color: '#A855F7',
        gradient: ['#A855F7', '#7C3AED'],
        dept: 'CRM',
        icon: (
            <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
        ),
    },
    {
        label: 'Active AI Agents',
        value: '8',
        subtext: 'Agents Running',
        change: 'All operational',
        positive: true,
        color: '#4F46E5',
        gradient: ['#4F46E5', '#4338CA'],
        dept: 'System',
        icon: (
            <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
        ),
    },
    {
        label: 'System Health',
        value: '100%',
        subtext: 'Uptime — n8n Workflows Active',
        change: '14 workflows running',
        positive: true,
        color: '#0EA5E9',
        gradient: ['#0EA5E9', '#0284C7'],
        dept: 'Infra',
        icon: (
            <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
        ),
    },
];

const activityFeed = [
    { time: '4:12 PM', dept: 'Finance', color: '#22C55E', icon: '💰', text: 'Finance Agent logged Invoice #402 — ₹12,450 from AWS Cloud Services' },
    { time: '4:10 PM', dept: 'CRM', color: '#A855F7', icon: '📱', text: 'WhatsApp Bot booked a meeting with Sarah Kim at ScaleUp Inc.' },
    { time: '4:08 PM', dept: 'HR', color: '#4F46E5', icon: '🧠', text: 'HR Bot answered 5 employee queries about remote work policy' },
    { time: '4:05 PM', dept: 'Marketing', color: '#EC4899', icon: '📣', text: 'Telegram Agent sent promo blast to 2,400 subscribers — 18% open rate' },
    { time: '4:02 PM', dept: 'CRM', color: '#A855F7', icon: '🕷️', text: 'Apify finished scraping LinkedIn — 142 new leads added to pipeline' },
    { time: '3:58 PM', dept: 'Finance', color: '#22C55E', icon: '📊', text: 'AI Qualifier flagged 3 invoices for manual review — ₹34K total' },
    { time: '3:55 PM', dept: 'HR', color: '#4F46E5', icon: '👤', text: 'Onboarding workflow triggered for new hire — Priya Sharma (HR Specialist)' },
    { time: '3:52 PM', dept: 'CRM', color: '#A855F7', icon: '🤝', text: 'HubSpot synced — Michael Torres deal moved to Closed Won (₹24K)' },
    { time: '3:48 PM', dept: 'System', color: '#0EA5E9', icon: '⚡', text: 'n8n workflow "Daily Finance Reconciliation" completed — 0 errors' },
    { time: '3:45 PM', dept: 'Marketing', color: '#EC4899', icon: '✍️', text: 'AI Content Studio generated 3 campaign variants for Q1 launch' },
];

const efficiencyData = {
    hoursSaved: 142,
    weekLabel: 'This Week',
    comparison: [
        { label: 'Mon', manual: 8, ai: 2.1 },
        { label: 'Tue', manual: 7.5, ai: 1.8 },
        { label: 'Wed', manual: 9, ai: 2.4 },
        { label: 'Thu', manual: 8.2, ai: 1.9 },
        { label: 'Fri', manual: 6.5, ai: 1.5 },
    ],
};

const agentList = [
    { name: 'HR Policy Bot', status: 'active', queries: 89 },
    { name: 'Finance Extractor', status: 'active', queries: 342 },
    { name: 'WhatsApp Outreach', status: 'active', queries: 45 },
    { name: 'Telegram Broadcaster', status: 'active', queries: 128 },
    { name: 'Apify Lead Scraper', status: 'active', queries: 1204 },
    { name: 'HubSpot Sync Agent', status: 'active', queries: 56 },
    { name: 'Invoice Classifier', status: 'active', queries: 78 },
    { name: 'Onboarding Workflow', status: 'active', queries: 12 },
];

function buildBarChart() {
    const { comparison } = efficiencyData;
    const max = Math.max(...comparison.map((d) => d.manual));
    const barW = 28;
    const gap = 48;
    const chartH = 140;
    const chartW = comparison.length * (barW * 2 + gap);

    return (
        <svg viewBox={`0 0 ${chartW} ${chartH + 24}`} className="ov__chart-svg">
            {comparison.map((d, i) => {
                const x = i * (barW * 2 + gap);
                const manualH = (d.manual / max) * chartH;
                const aiH = (d.ai / max) * chartH;
                return (
                    <g key={i}>
                        {/* Manual bar */}
                        <rect x={x} y={chartH - manualH} width={barW} height={manualH} rx="4" fill="#CBD5E1" opacity="0.6" />
                        <text x={x + barW / 2} y={chartH - manualH - 4} textAnchor="middle" fill="#94A3B8" fontSize="8" fontFamily="Inter" fontWeight="600">{d.manual}h</text>
                        {/* AI bar */}
                        <rect x={x + barW + 4} y={chartH - aiH} width={barW} height={aiH} rx="4" fill="#4F46E5" />
                        <text x={x + barW + 4 + barW / 2} y={chartH - aiH - 4} textAnchor="middle" fill="#4F46E5" fontSize="8" fontFamily="Inter" fontWeight="700">{d.ai}h</text>
                        {/* Label */}
                        <text x={x + barW + 2} y={chartH + 16} textAnchor="middle" fill="rgba(255,255,255,0.6)" fontSize="10" fontFamily="Inter">{d.label}</text>
                    </g>
                );
            })}
        </svg>
    );
}

export default function OverviewDashboard() {
    const [dateRange, setDateRange] = useState('Last 30 Days');
    const { profile } = useAuth();
    const [dismissedMfa, setDismissedMfa] = useState(false);
    const showMfaBanner = profile && !profile.mfaEnabled && !dismissedMfa;

    return (
        <DashboardLayout
            breadcrumb={
                <>
                    Dashboard <span style={{ color: 'var(--color-muted)', margin: '0 0.35rem' }}>/</span> <span>Management Overview</span>
                </>
            }
        >
            <div className="ov">
                {/* Date picker row */}
                <div className="ov__toolbar">
                    <h2 className="ov__page-title">Management Overview</h2>
                    <div className="ov__date-picker">
                        <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <select value={dateRange} onChange={(e) => setDateRange(e.target.value)}>
                            <option>Last 7 Days</option>
                            <option>Last 30 Days</option>
                            <option>Last 90 Days</option>
                            <option>This Year</option>
                        </select>
                    </div>
                </div>

                {/* ── MFA Enrollment Banner ── */}
                {showMfaBanner && (
                    <div className="ov__mfa-banner">
                        <div className="ov__mfa-banner-content">
                            <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                            <span><strong>Secure your account:</strong> Enable Multi-Factor Authentication (MFA) in Settings for enhanced security.</span>
                        </div>
                        <button className="ov__mfa-banner-close" onClick={() => setDismissedMfa(true)} aria-label="Dismiss">
                            <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                        </button>
                    </div>
                )}

                {/* ── Master Metrics ── */}
                <div className="ov__metrics">
                    {masterMetrics.map((m, i) => (
                        <div key={i} className="ov__metric-card">
                            <div className="ov__metric-icon-wrap" style={{ background: `linear-gradient(135deg, ${m.gradient[0]}, ${m.gradient[1]})` }}>
                                {m.icon}
                            </div>
                            <div className="ov__metric-body">
                                <div className="ov__metric-dept">{m.dept}</div>
                                <div className="ov__metric-label">{m.label}</div>
                                <div className="ov__metric-value">{m.value}</div>
                                <div className="ov__metric-sub">{m.subtext}</div>
                            </div>
                            <div className="ov__metric-change positive">
                                <svg width="11" height="11" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 10l7-7m0 0l7 7m-7-7v18" />
                                </svg>
                                {m.change}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="ov__body">
                    {/* ── Activity Feed ── */}
                    <div className="ov__feed-card">
                        <div className="ov__card-header">
                            <div className="ov__card-header-left">
                                <div className="ov__feed-pulse" />
                                <div>
                                    <h3 className="ov__card-title">Cross-Department Activity</h3>
                                    <p className="ov__card-subtitle">Real-time AI agent actions across all departments</p>
                                </div>
                            </div>
                            <span className="ov__feed-count">{activityFeed.length} events</span>
                        </div>
                        <div className="ov__feed-list">
                            {activityFeed.map((a, i) => (
                                <div key={i} className="ov__feed-row">
                                    <span className="ov__feed-time">{a.time}</span>
                                    <span className="ov__feed-icon">{a.icon}</span>
                                    <span className="ov__feed-text">{a.text}</span>
                                    <span className="ov__feed-dept" style={{ background: `${a.color}14`, color: a.color, borderColor: `${a.color}30` }}>
                                        {a.dept}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right Column */}
                    <div className="ov__right-col">
                        {/* ── Efficiency Card ── */}
                        <div className="ov__efficiency-card">
                            <div className="ov__efficiency-header">
                                <div>
                                    <div className="ov__efficiency-eyebrow">Efficiency Savings</div>
                                    <div className="ov__efficiency-title">Hours Saved by AI</div>
                                    <div className="ov__efficiency-period">{efficiencyData.weekLabel}</div>
                                </div>
                                <div className="ov__efficiency-big">
                                    <span className="ov__efficiency-number">{efficiencyData.hoursSaved}</span>
                                    <span className="ov__efficiency-unit">Hours</span>
                                </div>
                            </div>

                            <div className="ov__efficiency-legend">
                                <span className="ov__efficiency-leg-item"><span className="ov__leg-dot" style={{ background: '#CBD5E1' }} /> Manual Time</span>
                                <span className="ov__efficiency-leg-item"><span className="ov__leg-dot" style={{ background: '#4F46E5' }} /> AI Execution</span>
                            </div>

                            <div className="ov__efficiency-chart">
                                {buildBarChart()}
                            </div>

                            <div className="ov__efficiency-footer">
                                <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                                </svg>
                                AI reduces task time by <strong>74%</strong> on average
                            </div>
                        </div>

                        {/* ── Agent Status ── */}
                        <div className="ov__agents-card">
                            <div className="ov__card-header">
                                <div>
                                    <h3 className="ov__card-title">Active AI Agents</h3>
                                    <p className="ov__card-subtitle">{agentList.length} agents operational</p>
                                </div>
                            </div>
                            <div className="ov__agents-list">
                                {agentList.map((agent, i) => (
                                    <div key={i} className="ov__agent-row">
                                        <div className="ov__agent-dot" />
                                        <span className="ov__agent-name">{agent.name}</span>
                                        <span className="ov__agent-count">{agent.queries.toLocaleString()} actions</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-8">
                    <CreateJD />
                </div>
            </div>
        </DashboardLayout>
    );
}
