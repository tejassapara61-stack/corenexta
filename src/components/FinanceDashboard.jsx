import { useState } from 'react';
import DashboardLayout from './DashboardLayout';
import './FinanceDashboard.css';

/* ── Mock Data ── */
const metrics = [
    {
        label: 'Total Revenue (30 Days)',
        value: '₹2,84,520',
        change: '+12.4%',
        positive: true,
        icon: (
            <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
        color: '#22C55E',
        sparkline: [30, 45, 38, 52, 48, 60, 55, 70, 65, 78, 72, 85],
    },
    {
        label: 'Invoices Processed via AI',
        value: '342',
        change: '+28 today',
        positive: true,
        icon: (
            <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
        ),
        color: '#4F46E5',
        sparkline: [12, 18, 15, 22, 20, 28, 25, 32, 30, 35, 33, 38],
    },
    {
        label: 'Pending Approvals',
        value: '7',
        change: '3 urgent',
        positive: false,
        icon: (
            <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
        color: '#F59E0B',
        sparkline: [5, 8, 6, 9, 7, 10, 8, 7, 9, 6, 8, 7],
    },
    {
        label: 'Current Burn Rate',
        value: '₹42.8K',
        change: '-3.1% MoM',
        positive: true,
        icon: (
            <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 13l-5 5m0 0l-5-5m5 5V6" />
            </svg>
        ),
        color: '#0EA5E9',
        sparkline: [60, 55, 58, 52, 50, 48, 46, 45, 43, 44, 42, 43],
    },
];

const chartData = {
    months: ['Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb'],
    income: [165, 180, 195, 210, 240, 285],
    expenses: [120, 135, 125, 145, 155, 168],
};

const invoices = [
    { vendor: 'AWS Cloud Services', amount: '₹12,450.00', date: 'Feb 24, 2026', status: 'Logged to Airtable', statusType: 'logged' },
    { vendor: 'Figma Enterprise', amount: '₹1,200.00', date: 'Feb 24, 2026', status: 'AI Extracted', statusType: 'extracted' },
    { vendor: 'HubSpot CRM Pro', amount: '₹3,600.00', date: 'Feb 23, 2026', status: 'Pending Sync', statusType: 'pending' },
    { vendor: 'Slack Business+', amount: '₹2,100.00', date: 'Feb 23, 2026', status: 'Logged to Airtable', statusType: 'logged' },
    { vendor: 'Google Workspace', amount: '₹890.00', date: 'Feb 22, 2026', status: 'AI Extracted', statusType: 'extracted' },
    { vendor: 'Vercel Pro Team', amount: '₹420.00', date: 'Feb 22, 2026', status: 'Pending Sync', statusType: 'pending' },
    { vendor: 'Linear App', amount: '₹640.00', date: 'Feb 21, 2026', status: 'Logged to Airtable', statusType: 'logged' },
];

const aiMessages = [
    { role: 'user', text: 'Summarize Q2 marketing expenses', time: '3:12 PM' },
    {
        role: 'assistant',
        text: 'Here\'s your Q2 Marketing Expense Summary:',
        time: '3:12 PM',
        table: {
            headers: ['Category', 'Amount', '% of Total'],
            rows: [
                ['Paid Ads (Google/Meta)', '₹34,200', '42%'],
                ['Content Production', '₹18,500', '23%'],
                ['Events & Webinars', '₹12,800', '16%'],
                ['Tools & Subscriptions', '₹8,400', '10%'],
                ['Influencer / PR', '₹7,100', '9%'],
            ],
            total: '₹81,000',
        },
        footer: 'Total Q2 marketing spend is **₹81,000**, a 14% increase from Q1. Paid ads remain the largest category. Want me to break down ROI per channel?',
    },
];

/* ── Helpers ── */
function buildSparkline(data, color) {
    const max = Math.max(...data);
    const min = Math.min(...data);
    const range = max - min || 1;
    const w = 80;
    const h = 28;
    const points = data.map((v, i) => {
        const x = (i / (data.length - 1)) * w;
        const y = h - ((v - min) / range) * h;
        return `${x},${y}`;
    });
    return (
        <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="fin__sparkline">
            <polyline points={points.join(' ')} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

function buildAreaChart() {
    const { months, income, expenses } = chartData;
    const allVals = [...income, ...expenses];
    const max = Math.max(...allVals);
    const pad = 40;
    const chartW = 600;
    const chartH = 260;
    const plotW = chartW - pad * 2;
    const plotH = chartH - pad * 2;

    const toX = (i) => pad + (i / (months.length - 1)) * plotW;
    const toY = (v) => pad + plotH - (v / max) * plotH;

    const incomePath = months.map((_, i) => `${i === 0 ? 'M' : 'L'}${toX(i)},${toY(income[i])}`).join(' ');
    const expensePath = months.map((_, i) => `${i === 0 ? 'M' : 'L'}${toX(i)},${toY(expenses[i])}`).join(' ');
    const incomeArea = `${incomePath} L${toX(months.length - 1)},${chartH - pad} L${toX(0)},${chartH - pad} Z`;

    const gridLines = [0, 0.25, 0.5, 0.75, 1].map((pct) => {
        const y = pad + plotH * (1 - pct);
        const val = Math.round(max * pct);
        return { y, label: `₹${val}K` };
    });

    return (
        <svg viewBox={`0 0 ${chartW} ${chartH}`} className="fin__chart-svg" preserveAspectRatio="xMidYMid meet">
            <defs>
                <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#4F46E5" stopOpacity="0.2" />
                    <stop offset="100%" stopColor="#4F46E5" stopOpacity="0" />
                </linearGradient>
            </defs>

            {/* Grid */}
            {gridLines.map(({ y, label }, i) => (
                <g key={i}>
                    <line x1={pad} y1={y} x2={chartW - pad} y2={y} stroke="#E2E8F0" strokeWidth="1" strokeDasharray={i === 0 ? '' : '4 4'} />
                    <text x={pad - 8} y={y + 4} textAnchor="end" fill="#94A3B8" fontSize="9" fontFamily="Inter">{label}</text>
                </g>
            ))}

            {/* X Labels */}
            {months.map((m, i) => (
                <text key={m} x={toX(i)} y={chartH - pad + 18} textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="Inter">{m}</text>
            ))}

            {/* Area fill */}
            <path d={incomeArea} fill="url(#incomeGrad)" />

            {/* Lines */}
            <path d={incomePath} fill="none" stroke="#4F46E5" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d={expensePath} fill="none" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="6 4" />

            {/* Dots */}
            {income.map((v, i) => (
                <circle key={`i${i}`} cx={toX(i)} cy={toY(v)} r="4" fill="#4F46E5" stroke="#fff" strokeWidth="2" />
            ))}
            {expenses.map((v, i) => (
                <circle key={`e${i}`} cx={toX(i)} cy={toY(v)} r="4" fill="#F59E0B" stroke="#fff" strokeWidth="2" />
            ))}
        </svg>
    );
}

/* ── Component ── */
export default function FinanceDashboard() {
    const [chatInput, setChatInput] = useState('');
    const [messages, setMessages] = useState(aiMessages);
    const [aiOpen, setAiOpen] = useState(true);

    const handleSend = (e) => {
        e.preventDefault();
        if (!chatInput.trim()) return;
        setMessages((prev) => [
            ...prev,
            { role: 'user', text: chatInput, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) },
            {
                role: 'assistant',
                text: "I'm analyzing your financial data through the Gemini pipeline. This will be connected to n8n for live Airtable queries. For now, please check the Finance reports portal.",
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            },
        ]);
        setChatInput('');
    };

    return (
        <DashboardLayout
            breadcrumb={<>Dashboard <span style={{ color: 'var(--color-muted)', margin: '0 0.35rem' }}>/</span> <span>Finance &amp; Operations</span></>}
        >
            <div className="fin">
                {/* ── Metrics Row ── */}
                <div className="fin__metrics">
                    {metrics.map((m, i) => (
                        <div key={i} className="fin__metric-card">
                            <div className="fin__metric-top">
                                <div className="fin__metric-icon" style={{ background: `${m.color}12`, color: m.color }}>
                                    {m.icon}
                                </div>
                                {buildSparkline(m.sparkline, m.color)}
                            </div>
                            <div className="fin__metric-label">{m.label}</div>
                            <div className="fin__metric-value">{m.value}</div>
                            <div className={`fin__metric-change ${m.positive ? 'positive' : 'warning'}`}>
                                {m.positive ? (
                                    <svg width="11" height="11" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M5 10l7-7m0 0l7 7m-7-7v18" /></svg>
                                ) : (
                                    <svg width="11" height="11" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4.5c-.77-.834-2.694-.834-3.464 0L3.34 16.5c-.77.833.192 2.5 1.732 2.5z" /></svg>
                                )}
                                {m.change}
                            </div>
                        </div>
                    ))}
                </div>

                {/* ── Chart + Invoice Table Row ── */}
                <div className="fin__body-row">
                    {/* Revenue Chart */}
                    <div className="fin__chart-card">
                        <div className="fin__card-header">
                            <div>
                                <h3 className="fin__card-title">Revenue Overview</h3>
                                <p className="fin__card-subtitle">Income vs Expenses — Last 6 months</p>
                            </div>
                            <div className="fin__legend">
                                <span className="fin__legend-item"><span className="fin__legend-dot" style={{ background: '#4F46E5' }} /> Income</span>
                                <span className="fin__legend-item"><span className="fin__legend-dot" style={{ border: '2px dashed #F59E0B', background: 'transparent' }} /> Expenses</span>
                            </div>
                        </div>
                        <div className="fin__chart-body">
                            {buildAreaChart()}
                        </div>
                    </div>

                    {/* Invoice Table */}
                    <div className="fin__invoice-card">
                        <div className="fin__card-header">
                            <div>
                                <h3 className="fin__card-title">AI Invoice Queue</h3>
                                <p className="fin__card-subtitle">Auto-processed via n8n pipeline</p>
                            </div>
                            <button className="btn btn-outline" style={{ padding: '0.4rem 0.85rem', fontSize: '0.75rem' }}>
                                View All
                            </button>
                        </div>
                        <div className="fin__table-wrap">
                            <table className="fin__table">
                                <thead>
                                    <tr>
                                        <th>Vendor</th>
                                        <th>Amount</th>
                                        <th>Date</th>
                                        <th>Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {invoices.map((inv, i) => (
                                        <tr key={i}>
                                            <td><span className="fin__vendor">{inv.vendor}</span></td>
                                            <td><span className="fin__amount">{inv.amount}</span></td>
                                            <td><span className="fin__date">{inv.date}</span></td>
                                            <td><span className={`fin__badge fin__badge--${inv.statusType}`}>{inv.status}</span></td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                {/* ── AI Finance Assistant (Floating Panel) ── */}
                <div className={`fin__ai-panel ${aiOpen ? '' : 'fin__ai-panel--collapsed'}`}>
                    <button className="fin__ai-toggle" onClick={() => setAiOpen(!aiOpen)}>
                        <div className="fin__ai-toggle-left">
                            <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                            <span>CoreNexa Finance Agent <em>(Gemini)</em></span>
                        </div>
                        <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" style={{ transform: aiOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
                        </svg>
                    </button>

                    {aiOpen && (
                        <div className="fin__ai-body">
                            <div className="fin__ai-messages">
                                {messages.map((msg, i) => (
                                    <div key={i} className={`fin__ai-msg fin__ai-msg--${msg.role}`}>
                                        {msg.role === 'assistant' && (
                                            <div className="fin__ai-avatar">
                                                <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                                </svg>
                                            </div>
                                        )}
                                        <div className="fin__ai-bubble">
                                            <div className="fin__ai-text">{msg.text}</div>
                                            {msg.table && (
                                                <div className="fin__ai-table-wrap">
                                                    <table className="fin__ai-table">
                                                        <thead>
                                                            <tr>{msg.table.headers.map((h) => <th key={h}>{h}</th>)}</tr>
                                                        </thead>
                                                        <tbody>
                                                            {msg.table.rows.map((row, ri) => (
                                                                <tr key={ri}>{row.map((cell, ci) => <td key={ci}>{cell}</td>)}</tr>
                                                            ))}
                                                        </tbody>
                                                        <tfoot>
                                                            <tr>
                                                                <td><strong>Total</strong></td>
                                                                <td><strong>{msg.table.total}</strong></td>
                                                                <td><strong>100%</strong></td>
                                                            </tr>
                                                        </tfoot>
                                                    </table>
                                                </div>
                                            )}
                                            {msg.footer && (
                                                <div className="fin__ai-footer" dangerouslySetInnerHTML={{
                                                    __html: msg.footer.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                                                }} />
                                            )}
                                            <div className="fin__ai-time">{msg.time}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <form className="fin__ai-input" onSubmit={handleSend}>
                                <input
                                    type="text"
                                    placeholder="Ask about expenses, revenue, forecasts..."
                                    value={chatInput}
                                    onChange={(e) => setChatInput(e.target.value)}
                                />
                                <button type="submit" className="fin__ai-send">
                                    <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                                    </svg>
                                </button>
                            </form>
                        </div>
                    )}
                </div>
            </div>
        </DashboardLayout>
    );
}
