import { useState } from 'react';
import DashboardLayout from './DashboardLayout';
import './HRFAQBot.css';

/* ─── Mock Data ─── */
const mockQueries = [
    {
        id: 1,
        employee: 'Rahul Mehta',
        dept: 'Engineering',
        query: 'What is the policy for carry-forward leaves?',
        status: 'resolved',
        time: '10:22 AM',
        aiResponse: 'As per CoreNexa Employee Handbook (Section 7.4), up to 5 unused casual leaves can be carried forward to the next fiscal year. Earned leaves can carry forward up to a maximum of 30 days.',
    },
    {
        id: 2,
        employee: 'Ananya Gupta',
        dept: 'Marketing',
        query: 'How do I apply for a work-from-home arrangement for next month?',
        status: 'resolved',
        time: '09:58 AM',
        aiResponse: 'Remote work requests can be submitted via the HR portal under "My Requests → Remote Work." Submit at least 48 hours in advance. You can WFH up to 3 days/week after probation.',
    },
    {
        id: 3,
        employee: 'Deepak Verma',
        dept: 'Finance',
        query: 'I have a conflict with my team lead about project assignments. Who should I talk to?',
        status: 'escalated',
        time: '09:30 AM',
        aiResponse: null,
    },
    {
        id: 4,
        employee: 'Sneha Patil',
        dept: 'Sales',
        query: 'Can I get a summary of my pending reimbursements?',
        status: 'resolved',
        time: '09:15 AM',
        aiResponse: 'You have 2 pending reimbursements totaling ₹4,500: Travel allowance (₹3,200) submitted on Feb 20 and Meal expenses (₹1,300) submitted on Feb 24. Both are awaiting finance approval.',
    },
    {
        id: 5,
        employee: 'Kiran Rao',
        dept: 'Operations',
        query: 'I need to update my emergency contact details and bank account information.',
        status: 'escalated',
        time: '08:45 AM',
        aiResponse: null,
    },
    {
        id: 6,
        employee: 'Pooja Sharma',
        dept: 'HR',
        query: 'What are the maternity leave benefits available at CoreNexa?',
        status: 'resolved',
        time: '08:30 AM',
        aiResponse: 'CoreNexa offers 26 weeks of paid maternity leave as per the Maternity Benefit Act. Additionally, you can avail 4 weeks of work-from-home after returning. Speak to HR for detailed planning.',
    },
    {
        id: 7,
        employee: 'Amit Jain',
        dept: 'Engineering',
        query: 'Is there a grievance mechanism if I feel I was unfairly passed for promotion?',
        status: 'escalated',
        time: '08:10 AM',
        aiResponse: null,
    },
];

const stats = [
    {
        label: 'Total Queries This Week',
        value: '142',
        icon: (
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8"><path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
        ),
        color: '#4F46E5',
    },
    {
        label: 'AI Resolution Rate',
        value: '85%',
        icon: (
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
        ),
        color: '#22C55E',
    },
    {
        label: 'Escalated to Human',
        value: '12',
        icon: (
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8"><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
        ),
        color: '#F59E0B',
    },
];

export default function HRFAQBot() {
    const [queries] = useState(mockQueries);
    const [expandedChat, setExpandedChat] = useState(null);

    const resolved = queries.filter((q) => q.status === 'resolved').length;
    const escalated = queries.filter((q) => q.status === 'escalated').length;

    return (
        <DashboardLayout
            breadcrumb={
                <>Dashboard <span style={{ color: 'var(--color-muted)', margin: '0 0.35rem' }}>/</span> HR <span style={{ color: 'var(--color-muted)', margin: '0 0.35rem' }}>/</span> <span>FAQ Bot</span></>
            }
        >
            <div className="faq">
                {/* ── Header ── */}
                <div className="faq__head">
                    <div>
                        <h2 className="faq__title">AI Employee Helpdesk</h2>
                        <p className="faq__subtitle">Monitor automated query resolutions and handle human escalations.</p>
                    </div>
                    <div className="faq__head-badge">
                        <span className="faq__live-dot" />
                        RAG Bot Online
                    </div>
                </div>

                {/* ── Stats ── */}
                <div className="faq__stats">
                    {stats.map((s, i) => (
                        <div key={i} className="faq__stat">
                            <div className="faq__stat-icon" style={{ background: `${s.color}12`, color: s.color }}>
                                {s.icon}
                            </div>
                            <div>
                                <div className="faq__stat-val">{s.value}</div>
                                <div className="faq__stat-label">{s.label}</div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* ── Query Log ── */}
                <div className="faq__table-card">
                    <div className="faq__table-head">
                        <div className="faq__table-head-left">
                            <div className="faq__table-icon">
                                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>
                            </div>
                            <div>
                                <h3 className="faq__table-title">Query Log</h3>
                                <p className="faq__table-sub">{resolved} resolved · {escalated} escalated</p>
                            </div>
                        </div>
                    </div>

                    <div className="faq__table-wrap">
                        <table className="faq__table">
                            <thead>
                                <tr>
                                    <th>Time</th>
                                    <th>Employee</th>
                                    <th>Query</th>
                                    <th>Status</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {queries.map((q) => (
                                    <tr key={q.id} className={expandedChat === q.id ? 'faq__row--active' : ''}>
                                        <td><span className="faq__time">{q.time}</span></td>
                                        <td>
                                            <div className="faq__emp">
                                                <span className="faq__emp-name">{q.employee}</span>
                                                <span className="faq__emp-dept">{q.dept}</span>
                                            </div>
                                        </td>
                                        <td><span className="faq__query">{q.query}</span></td>
                                        <td>
                                            <span className={`faq__badge faq__badge--${q.status}`}>
                                                {q.status === 'resolved' ? (
                                                    <><svg width="10" height="10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>Resolved by AI</>
                                                ) : (
                                                    <><svg width="10" height="10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01" /></svg>Human Needed</>
                                                )}
                                            </span>
                                        </td>
                                        <td>
                                            {q.status === 'escalated' ? (
                                                <button className="faq__action-btn faq__action-btn--primary">
                                                    <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" /></svg>
                                                    Reply Manually
                                                </button>
                                            ) : (
                                                <button className="faq__action-btn faq__action-btn--ghost" onClick={() => setExpandedChat(expandedChat === q.id ? null : q.id)}>
                                                    <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                                                    {expandedChat === q.id ? 'Hide Chat' : 'View Chat'}
                                                </button>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* ── Expanded Chat Preview ── */}
                {expandedChat && (() => {
                    const q = queries.find((x) => x.id === expandedChat);
                    if (!q || !q.aiResponse) return null;
                    return (
                        <div className="faq__chat-preview">
                            <div className="faq__chat-preview-head">
                                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                                <span>AI Response to {q.employee}</span>
                                <button className="faq__chat-close" onClick={() => setExpandedChat(null)}>
                                    <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                                </button>
                            </div>
                            <div className="faq__chat-preview-body">
                                <div className="faq__chat-msg faq__chat-msg--user">
                                    <span className="faq__chat-speaker">👤 {q.employee}</span>
                                    <p>{q.query}</p>
                                </div>
                                <div className="faq__chat-msg faq__chat-msg--ai">
                                    <span className="faq__chat-speaker">🤖 HR Bot</span>
                                    <p>{q.aiResponse}</p>
                                </div>
                            </div>
                        </div>
                    );
                })()}
            </div>
        </DashboardLayout>
    );
}
