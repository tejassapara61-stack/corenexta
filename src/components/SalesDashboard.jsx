import { useState } from 'react';
import DashboardLayout from './DashboardLayout';
import './SalesDashboard.css';

/* ── Mock data ── */
const closingStats = [
    {
        label: 'Total Deals Closed (This Month)',
        value: '₹1,24,500',
        change: '+18% vs last month',
        positive: true,
        color: '#4F46E5',
        icon: (
            <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
    },
    {
        label: 'Meetings Booked by AI',
        value: '42',
        change: '+9 this week',
        positive: true,
        color: '#8B5CF6',
        icon: (
            <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
        ),
    },
    {
        label: 'AI Win Rate',
        value: '18.4%',
        change: '+2.1% improvement',
        positive: true,
        color: '#22C55E',
        icon: (
            <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
    },
    {
        label: 'Active Proposals / Contracts',
        value: '12',
        change: 'Pending Signatures',
        positive: null,
        color: '#F59E0B',
        icon: (
            <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
        ),
    },
];

const crmLeads = [
    'Emily Zhang — DataFlow Inc.',
    'Raj Patel — CloudBase AI',
    'Sofia Martinez — GrowthLabs',
    'John Doe — TechCorp',
    'Anna Lee — FinEdge',
];

const agents = [
    {
        name: 'WhatsApp Closer Bot',
        color: '#22C55E',
        bgColor: 'rgba(34,197,94,0.1)',
        icon: (
            <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
        ),
        objections: 134,
        meetings: 28,
        winRate: 22,
        barWidth: 88,
    },
    {
        name: 'Telegram Outreach Bot',
        color: '#0EA5E9',
        bgColor: 'rgba(14,165,233,0.1)',
        icon: (
            <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
        ),
        objections: 98,
        meetings: 19,
        winRate: 17,
        barWidth: 64,
    },
    {
        name: 'Email Follow-up Bot',
        color: '#F59E0B',
        bgColor: 'rgba(245,158,11,0.1)',
        icon: (
            <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
        ),
        objections: 72,
        meetings: 13,
        winRate: 14,
        barWidth: 46,
    },
    {
        name: 'LinkedIn SDR Bot',
        color: '#8B5CF6',
        bgColor: 'rgba(139,92,246,0.1)',
        icon: (
            <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
        ),
        objections: 55,
        meetings: 9,
        winRate: 11,
        barWidth: 35,
    },
];

const recentClosings = [
    {
        client: 'Emily Zhang',
        company: 'DataFlow Inc.',
        initials: 'DF',
        color: '#4F46E5',
        amount: '₹18,000',
        closedBy: 'AI Agent',
        agent: 'WhatsApp Closer Bot',
        time: '2h ago',
    },
    {
        client: 'Marcus Chen',
        company: 'NovaTech Solutions',
        initials: 'NT',
        color: '#22C55E',
        amount: '₹34,500',
        closedBy: 'Human',
        agent: 'James R.',
        time: '5h ago',
    },
    {
        client: 'Sara Mitchell',
        company: 'GrowthAxis',
        initials: 'GA',
        color: '#8B5CF6',
        amount: '₹9,750',
        closedBy: 'AI Agent',
        agent: 'Email Follow-up Bot',
        time: '1d ago',
    },
    {
        client: 'Dani Park',
        company: 'Zenith Ventures',
        initials: 'ZV',
        color: '#F59E0B',
        amount: '₹22,000',
        closedBy: 'Human',
        agent: 'Maria G.',
        time: '1d ago',
    },
    {
        client: 'Raj Patel',
        company: 'CloudBase AI',
        initials: 'CB',
        color: '#0EA5E9',
        amount: '₹40,250',
        closedBy: 'AI Agent',
        agent: 'Telegram Outreach Bot',
        time: '2d ago',
    },
];

/* ── Helpers ── */
const maxBar = 100;

export default function SalesDashboard() {
    const [selectedLead, setSelectedLead] = useState('');
    const [generating, setGenerating] = useState(false);
    const [contractReady, setContractReady] = useState(false);
    const [sending, setSending] = useState(false);
    const [sent, setSent] = useState(false);

    function handleDraftContract() {
        if (!selectedLead) return;
        setGenerating(true);
        setContractReady(false);
        setSent(false);
        setTimeout(() => {
            setGenerating(false);
            setContractReady(true);
        }, 1800);
    }

    function handleSend() {
        setSending(true);
        setTimeout(() => {
            setSending(false);
            setSent(true);
        }, 1200);
    }

    return (
        <DashboardLayout breadcrumb="Dashboard > Sales &amp; Contracts">
            <div className="sales">

                {/* ── Closing Metrics ── */}
                <div className="sales__stats">
                    {closingStats.map((stat) => (
                        <div className="sales__stat-card" key={stat.label}>
                            <div
                                className="sales__stat-icon"
                                style={{ background: `${stat.color}18`, color: stat.color }}
                            >
                                {stat.icon}
                            </div>
                            <div className="sales__stat-body">
                                <div className="sales__stat-label">{stat.label}</div>
                                <div className="sales__stat-value">{stat.value}</div>
                                {stat.positive !== null ? (
                                    <span className={`sales__stat-badge ${stat.positive ? 'positive' : 'neutral'}`}>
                                        {stat.positive && (
                                            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 10l7-7m0 0l7 7m-7-7v18" />
                                            </svg>
                                        )}
                                        {stat.change}
                                    </span>
                                ) : (
                                    <span className="sales__stat-badge pending">
                                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                            <circle cx="12" cy="12" r="10" /><path strokeLinecap="round" d="M12 6v6l4 2" />
                                        </svg>
                                        {stat.change}
                                    </span>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                {/* ── Middle Row: Contract Generator + Agent Performance ── */}
                <div className="sales__mid-row">

                    {/* AI Contract Generator */}
                    <div className="sales__card sales__contract-card">
                        <div className="sales__card-header">
                            <div>
                                <h2 className="sales__card-title">
                                    <span className="sales__ai-badge">
                                        <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" />
                                        </svg>
                                        Claude AI
                                    </span>
                                    Generate Proposal
                                </h2>
                                <p className="sales__card-sub">Draft AI-powered contracts in seconds</p>
                            </div>
                        </div>

                        <div className="sales__generator-body">
                            {/* Lead selector */}
                            <div className="sales__form-group">
                                <label className="sales__form-label">Select Lead from CRM</label>
                                <div className="sales__select-wrap">
                                    <select
                                        className="sales__select"
                                        value={selectedLead}
                                        onChange={(e) => {
                                            setSelectedLead(e.target.value);
                                            setContractReady(false);
                                            setSent(false);
                                        }}
                                    >
                                        <option value="">— Choose a lead —</option>
                                        {crmLeads.map((l) => (
                                            <option key={l} value={l}>{l}</option>
                                        ))}
                                    </select>
                                    <svg className="sales__select-arrow" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                                    </svg>
                                </div>
                            </div>

                            <button
                                className={`sales__draft-btn ${generating ? 'sales__draft-btn--loading' : ''}`}
                                onClick={handleDraftContract}
                                disabled={!selectedLead || generating}
                            >
                                {generating ? (
                                    <>
                                        <span className="sales__spinner" />
                                        Drafting via Claude…
                                    </>
                                ) : (
                                    <>
                                        <svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                                        </svg>
                                        Draft Contract via Claude
                                    </>
                                )}
                            </button>

                            {/* PDF Preview */}
                            {contractReady && (
                                <div className="sales__pdf-preview">
                                    <div className="sales__pdf-doc">
                                        <div className="sales__pdf-header-row">
                                            <div className="sales__pdf-logo-placeholder">⬡ CoreNexa</div>
                                            <span className="sales__pdf-badge-draft">DRAFT</span>
                                        </div>
                                        <div className="sales__pdf-title">Service Agreement</div>
                                        <div className="sales__pdf-lead">Prepared for: <strong>{selectedLead}</strong></div>
                                        <div className="sales__pdf-divider" />
                                        <div className="sales__pdf-lines">
                                            {[70, 90, 60, 80, 55, 75].map((w, i) => (
                                                <div key={i} className="sales__pdf-line" style={{ width: `${w}%` }} />
                                            ))}
                                        </div>
                                        <div className="sales__pdf-section-label">Scope of Services</div>
                                        <div className="sales__pdf-lines">
                                            {[85, 65, 90, 50].map((w, i) => (
                                                <div key={i} className="sales__pdf-line" style={{ width: `${w}%` }} />
                                            ))}
                                        </div>
                                        <div className="sales__pdf-section-label">Payment Terms</div>
                                        <div className="sales__pdf-lines">
                                            {[60, 80, 70].map((w, i) => (
                                                <div key={i} className="sales__pdf-line" style={{ width: `${w}%` }} />
                                            ))}
                                        </div>
                                        <div className="sales__pdf-sig-row">
                                            <div className="sales__pdf-sig">
                                                <div className="sales__pdf-sig-line" />
                                                <span>Client Signature</span>
                                            </div>
                                            <div className="sales__pdf-sig">
                                                <div className="sales__pdf-sig-line" />
                                                <span>CoreNexa</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="sales__pdf-actions">
                                        <button
                                            className={`sales__send-btn ${sent ? 'sales__send-btn--sent' : ''}`}
                                            onClick={handleSend}
                                            disabled={sending || sent}
                                        >
                                            {sent ? (
                                                <>
                                                    <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                                    </svg>
                                                    Sent via n8n!
                                                </>
                                            ) : sending ? (
                                                <>
                                                    <span className="sales__spinner sales__spinner--white" />
                                                    Sending…
                                                </>
                                            ) : (
                                                <>
                                                    <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                                                    </svg>
                                                    Send via n8n
                                                </>
                                            )}
                                        </button>
                                        <button className="sales__download-btn">
                                            <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3M3 17V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                                            </svg>
                                            Download PDF
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* AI Sales Agent Performance */}
                    <div className="sales__card sales__agents-card">
                        <div className="sales__card-header">
                            <div>
                                <h2 className="sales__card-title">AI Agent Performance</h2>
                                <p className="sales__card-sub">Call &amp; chat analytics — this month</p>
                            </div>
                            <span className="sales__live-dot">
                                <span className="sales__live-pulse" />
                                Live
                            </span>
                        </div>

                        <div className="sales__agents-list">
                            {agents.map((agent, i) => (
                                <div className="sales__agent-row" key={agent.name}>
                                    <div className="sales__agent-rank">#{i + 1}</div>
                                    <div
                                        className="sales__agent-icon"
                                        style={{ background: agent.bgColor, color: agent.color }}
                                    >
                                        {agent.icon}
                                    </div>
                                    <div className="sales__agent-main">
                                        <div className="sales__agent-name-row">
                                            <span className="sales__agent-name">{agent.name}</span>
                                            <span className="sales__agent-winrate" style={{ color: agent.color }}>
                                                {agent.winRate}% win
                                            </span>
                                        </div>
                                        <div className="sales__agent-bar-track">
                                            <div
                                                className="sales__agent-bar-fill"
                                                style={{
                                                    width: `${(agent.barWidth / maxBar) * 100}%`,
                                                    background: agent.color,
                                                }}
                                            />
                                        </div>
                                        <div className="sales__agent-metrics">
                                            <span>
                                                <svg width="11" height="11" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
                                                </svg>
                                                {agent.objections} objections handled
                                            </span>
                                            <span>
                                                <svg width="11" height="11" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                                </svg>
                                                {agent.meetings} meetings
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Summary mini-stats */}
                        <div className="sales__agent-summary">
                            <div className="sales__agent-summary-item">
                                <span className="sales__agent-summary-val">359</span>
                                <span className="sales__agent-summary-label">Total Objections Handled</span>
                            </div>
                            <div className="sales__agent-summary-divider" />
                            <div className="sales__agent-summary-item">
                                <span className="sales__agent-summary-val">69</span>
                                <span className="sales__agent-summary-label">Meetings Scheduled</span>
                            </div>
                            <div className="sales__agent-summary-divider" />
                            <div className="sales__agent-summary-item">
                                <span className="sales__agent-summary-val" style={{ color: '#22C55E' }}>18.4%</span>
                                <span className="sales__agent-summary-label">Avg Win Rate</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* ── Victory Board ── */}
                <div className="sales__card sales__victory-card">
                    <div className="sales__card-header">
                        <div>
                            <h2 className="sales__card-title">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ display: 'inline', verticalAlign: 'middle', marginRight: '0.4rem', color: '#F59E0B' }}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                                </svg>
                                Victory Board
                            </h2>
                            <p className="sales__card-sub">Recently won deals — real-time feed</p>
                        </div>
                        <button className="sales__view-all-btn">
                            View All
                            <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                            </svg>
                        </button>
                    </div>

                    <div className="sales__victory-table-wrap">
                        <table className="sales__victory-table">
                            <thead>
                                <tr>
                                    <th>Client</th>
                                    <th>Deal Size</th>
                                    <th>Closed By</th>
                                    <th>Agent / Rep</th>
                                    <th>Time</th>
                                </tr>
                            </thead>
                            <tbody>
                                {recentClosings.map((deal, i) => (
                                    <tr key={i} className={i === 0 ? 'sales__victory-row--latest' : ''}>
                                        <td>
                                            <div className="sales__client-cell">
                                                <div
                                                    className="sales__client-avatar"
                                                    style={{ background: `${deal.color}20`, color: deal.color }}
                                                >
                                                    {deal.initials}
                                                </div>
                                                <div>
                                                    <div className="sales__client-name">{deal.client}</div>
                                                    <div className="sales__client-company">{deal.company}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td>
                                            <span className="sales__deal-amount">{deal.amount}</span>
                                        </td>
                                        <td>
                                            <span className={`sales__closed-by-badge ${deal.closedBy === 'AI Agent' ? 'ai' : 'human'}`}>
                                                {deal.closedBy === 'AI Agent' ? (
                                                    <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" style={{ flexShrink: 0 }}>
                                                        <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" />
                                                    </svg>
                                                ) : (
                                                    <svg width="11" height="11" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" style={{ flexShrink: 0 }}>
                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                                    </svg>
                                                )}
                                                {deal.closedBy}
                                            </span>
                                        </td>
                                        <td>
                                            <span className="sales__agent-label">{deal.agent}</span>
                                        </td>
                                        <td>
                                            <span className="sales__time-label">{deal.time}</span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

            </div>
        </DashboardLayout>
    );
}
