import { useState } from 'react';
import DashboardLayout from './DashboardLayout';
import './CRMDashboard.css';

/* ── Mock Data ── */
const stats = [
    {
        label: 'Leads Scraped Today (Apify)',
        value: '1,204',
        change: '+312 vs yesterday',
        positive: true,
        color: '#A855F7',
        icon: (
            <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
        ),
    },
    {
        label: 'Qualified by AI',
        value: '380',
        change: '31.6% qual rate',
        positive: true,
        color: '#4F46E5',
        icon: (
            <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
    },
    {
        label: 'Active WhatsApp Conversations',
        value: '45',
        change: '12 new today',
        positive: true,
        color: '#22C55E',
        icon: (
            <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
        ),
    },
    {
        label: 'Meetings Booked',
        value: '12',
        change: '+3 this week',
        positive: true,
        color: '#0EA5E9',
        icon: (
            <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
        ),
    },
];

const kanbanColumns = [
    {
        title: 'New Leads (Apify)',
        color: '#A855F7',
        count: 24,
        cards: [
            { name: 'Emily Zhang', company: 'DataFlow Inc.', agent: 'apify', score: 92, time: '2m ago' },
            { name: 'Raj Patel', company: 'CloudBase AI', agent: 'apify', score: 87, time: '8m ago' },
            { name: 'Sofia Martinez', company: 'GrowthLabs', agent: 'apify', score: 78, time: '12m ago' },
        ],
    },
    {
        title: 'AI Outreach (WhatsApp)',
        color: '#22C55E',
        count: 18,
        cards: [
            { name: 'John Doe', company: 'TechCorp', agent: 'whatsapp', score: 95, time: '1m ago', status: 'Replied' },
            { name: 'Anna Lee', company: 'FinEdge', agent: 'telegram', score: 88, time: '5m ago', status: 'Sent' },
            { name: 'Marcus Brown', company: 'SalesPro', agent: 'whatsapp', score: 82, time: '15m ago', status: 'Viewed' },
        ],
    },
    {
        title: 'Human Follow-up',
        color: '#F59E0B',
        count: 8,
        cards: [
            { name: 'David Chen', company: 'AutoScale', agent: 'human', score: 91, time: '30m ago', note: 'Wants custom demo' },
            { name: 'Lisa Park', company: 'NexaOps', agent: 'human', score: 85, time: '1h ago', note: 'Pricing question' },
        ],
    },
    {
        title: 'Closed Won (HubSpot)',
        color: '#4F46E5',
        count: 12,
        cards: [
            { name: 'Michael Torres', company: 'Acme Corp', agent: 'hubspot', deal: '₹24,000', time: '2h ago' },
            { name: 'Sarah Kim', company: 'ScaleUp Inc.', agent: 'hubspot', deal: '₹18,500', time: '1d ago' },
        ],
    },
];

const liveActions = [
    { time: '3:58 PM', agent: 'whatsapp', text: 'WhatsApp Agent messaged John Doe at TechCorp — sent pricing deck', type: 'outreach' },
    { time: '3:57 PM', agent: 'apify', text: 'Apify finished scraping LinkedIn Sales Nav — 142 new leads added', type: 'scrape' },
    { time: '3:55 PM', agent: 'telegram', text: 'Telegram Agent scheduled call with Anna Lee — Feb 27, 10:00 AM', type: 'schedule' },
    { time: '3:52 PM', agent: 'ai', text: 'AI Qualifier flagged 3 leads as high-priority (score > 90)', type: 'qualify' },
    { time: '3:50 PM', agent: 'hubspot', text: 'HubSpot synced — Michael Torres deal moved to "Closed Won" (₹24K)', type: 'sync' },
    { time: '3:48 PM', agent: 'whatsapp', text: 'WhatsApp Agent sent follow-up to Marcus Brown — awaiting reply', type: 'outreach' },
    { time: '3:45 PM', agent: 'apify', text: 'Apify started new scrape: "Series A Startups - Feb 2026"', type: 'scrape' },
    { time: '3:42 PM', agent: 'ai', text: 'AI disqualified 18 leads — reason: outside target geography', type: 'qualify' },
];

function getAgentIcon(agent) {
    const icons = {
        apify: '🕷️',
        whatsapp: '📱',
        telegram: '✈️',
        hubspot: '🟠',
        human: '👤',
        ai: '🧠',
    };
    return icons[agent] || '⚡';
}

function getAgentLabel(agent) {
    const labels = {
        apify: 'Apify',
        whatsapp: 'WhatsApp',
        telegram: 'Telegram',
        hubspot: 'HubSpot',
        human: 'Manual',
        ai: 'AI Engine',
    };
    return labels[agent] || agent;
}

export default function CRMDashboard() {
    const [draggedCard, setDraggedCard] = useState(null);

    return (
        <DashboardLayout
            breadcrumb={<>Dashboard <span style={{ color: 'var(--color-muted)', margin: '0 0.35rem' }}>/</span> <span>CRM &amp; Lead Generation</span></>}
        >
            <div className="crm">
                {/* ── Stats Row ── */}
                <div className="crm__stats">
                    {stats.map((s, i) => (
                        <div key={i} className="crm__stat-card">
                            <div className="crm__stat-icon" style={{ background: `${s.color}12`, color: s.color }}>
                                {s.icon}
                            </div>
                            <div className="crm__stat-content">
                                <div className="crm__stat-label">{s.label}</div>
                                <div className="crm__stat-value">{s.value}</div>
                                <div className="crm__stat-change positive">
                                    <svg width="11" height="11" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 10l7-7m0 0l7 7m-7-7v18" />
                                    </svg>
                                    {s.change}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* ── Kanban Board ── */}
                <div className="crm__kanban-section">
                    <div className="crm__section-header">
                        <div>
                            <h3 className="crm__section-title">Lead Pipeline</h3>
                            <p className="crm__section-subtitle">Drag cards to move leads between stages</p>
                        </div>
                        <div className="crm__kanban-actions">
                            <button className="btn btn-outline" style={{ padding: '0.45rem 0.9rem', fontSize: '0.78rem' }}>
                                <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" /></svg>
                                Filter
                            </button>
                            <button className="btn btn-primary" style={{ padding: '0.45rem 0.9rem', fontSize: '0.78rem' }}>
                                + Add Lead
                            </button>
                        </div>
                    </div>

                    <div className="crm__kanban">
                        {kanbanColumns.map((col, ci) => (
                            <div
                                key={ci}
                                className="crm__kanban-col"
                                onDragOver={(e) => e.preventDefault()}
                                onDrop={() => setDraggedCard(null)}
                            >
                                <div className="crm__col-header">
                                    <div className="crm__col-dot" style={{ background: col.color }} />
                                    <span className="crm__col-title">{col.title}</span>
                                    <span className="crm__col-count">{col.count}</span>
                                </div>

                                <div className="crm__col-cards">
                                    {col.cards.map((card, ki) => (
                                        <div
                                            key={ki}
                                            className={`crm__card ${draggedCard === `${ci}-${ki}` ? 'dragging' : ''}`}
                                            draggable
                                            onDragStart={() => setDraggedCard(`${ci}-${ki}`)}
                                            onDragEnd={() => setDraggedCard(null)}
                                        >
                                            <div className="crm__card-top">
                                                <div className="crm__card-avatar" style={{
                                                    background: `linear-gradient(135deg, ${col.color}, ${col.color}88)`
                                                }}>
                                                    {card.name.split(' ').map(n => n[0]).join('')}
                                                </div>
                                                <div>
                                                    <div className="crm__card-name">{card.name}</div>
                                                    <div className="crm__card-company">{card.company}</div>
                                                </div>
                                            </div>

                                            <div className="crm__card-meta">
                                                <span className="crm__card-agent" title={getAgentLabel(card.agent)}>
                                                    {getAgentIcon(card.agent)} {getAgentLabel(card.agent)}
                                                </span>
                                                {card.score && (
                                                    <span className="crm__card-score" style={{
                                                        color: card.score >= 90 ? '#22C55E' : card.score >= 80 ? '#0EA5E9' : '#F59E0B'
                                                    }}>
                                                        {card.score}%
                                                    </span>
                                                )}
                                                {card.deal && (
                                                    <span className="crm__card-deal">{card.deal}</span>
                                                )}
                                            </div>

                                            {card.status && (
                                                <span className={`crm__card-status crm__card-status--${card.status.toLowerCase()}`}>
                                                    {card.status}
                                                </span>
                                            )}
                                            {card.note && (
                                                <span className="crm__card-note">📝 {card.note}</span>
                                            )}

                                            <div className="crm__card-time">{card.time}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* ── Live Agent Feed ── */}
                <div className="crm__feed-card">
                    <div className="crm__feed-header">
                        <div className="crm__feed-header-left">
                            <div className="crm__feed-pulse" />
                            <h3 className="crm__section-title">Live Agent Outreach Feed</h3>
                        </div>
                        <span className="crm__feed-badge">{liveActions.length} events</span>
                    </div>
                    <div className="crm__feed-body">
                        {liveActions.map((action, i) => (
                            <div key={i} className={`crm__feed-row crm__feed-row--${action.type}`}>
                                <span className="crm__feed-time">{action.time}</span>
                                <span className="crm__feed-icon">{getAgentIcon(action.agent)}</span>
                                <span className="crm__feed-text">{action.text}</span>
                                <span className={`crm__feed-type crm__feed-type--${action.type}`}>{action.type}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
