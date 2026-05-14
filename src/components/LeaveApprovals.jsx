import { useState } from 'react';
import DashboardLayout from './DashboardLayout';
import './LeaveApprovals.css';

/* ─── Mock Leave Requests ─── */
const mockLeaves = [
    {
        id: 1,
        name: 'Rahul Mehta',
        dept: 'Engineering',
        avatar: 'RM',
        gradient: ['#4F46E5', '#7C3AED'],
        type: 'Sick Leave',
        dates: 'Oct 12 – Oct 15, 2026',
        days: 4,
        reason: 'Medical emergency — scheduled minor surgery and recovery.',
        aiVerdict: 'Employee has 12 sick leaves remaining. No project conflicts detected. Safe to approve.',
        aiStatus: 'safe',
    },
    {
        id: 2,
        name: 'Ananya Gupta',
        dept: 'Marketing',
        avatar: 'AG',
        gradient: ['#EC4899', '#F472B6'],
        type: 'Casual Leave',
        dates: 'Oct 20 – Oct 21, 2026',
        days: 2,
        reason: 'Family function — sister\'s wedding.',
        aiVerdict: 'Employee has 8 casual leaves remaining. Minor overlap with Q4 campaign deadline (Oct 22). Manager awareness recommended.',
        aiStatus: 'caution',
    },
    {
        id: 3,
        name: 'Vikram Thakar',
        dept: 'Engineering',
        avatar: 'VT',
        gradient: ['#F59E0B', '#FBBF24'],
        type: 'Earned Leave',
        dates: 'Nov 1 – Nov 10, 2026',
        days: 10,
        reason: 'Annual vacation — international travel planned.',
        aiVerdict: 'Employee has 15 earned leaves remaining. Sprint 14 ends Oct 30, no major deliverables in period. Safe to approve.',
        aiStatus: 'safe',
    },
    {
        id: 4,
        name: 'Sneha Patil',
        dept: 'Sales',
        avatar: 'SP',
        gradient: ['#0EA5E9', '#06B6D4'],
        type: 'Sick Leave',
        dates: 'Oct 8 – Oct 9, 2026',
        days: 2,
        reason: 'Flu — not feeling well, need rest.',
        aiVerdict: 'Employee has 10 sick leaves remaining. Quarterly sales review on Oct 10 — no direct conflict. Safe to approve.',
        aiStatus: 'safe',
    },
];

export default function LeaveApprovals() {
    const [leaves, setLeaves] = useState(mockLeaves);

    const handleAction = (id, action) => {
        setLeaves((prev) => prev.filter((l) => l.id !== id));
    };

    return (
        <DashboardLayout
            breadcrumb={
                <>Dashboard <span style={{ color: 'var(--color-muted)', margin: '0 0.35rem' }}>/</span> HR <span style={{ color: 'var(--color-muted)', margin: '0 0.35rem' }}>/</span> <span>Leave Approvals</span></>
            }
        >
            <div className="la">
                {/* ── Header ── */}
                <div className="la__head">
                    <div>
                        <h2 className="la__title">Leave Requests</h2>
                        <p className="la__subtitle">AI-verified leave applications pending manager approval.</p>
                    </div>
                    <span className="la__head-chip">
                        <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                        {leaves.length} Pending
                    </span>
                </div>

                {/* ── Cards Grid ── */}
                <div className="la__grid">
                    {leaves.map((l) => (
                        <div key={l.id} className="la__card">
                            {/* Card Header */}
                            <div className="la__card-head">
                                <div className="la__card-avatar" style={{ background: `linear-gradient(135deg, ${l.gradient[0]}, ${l.gradient[1]})` }}>
                                    {l.avatar}
                                </div>
                                <div className="la__card-info">
                                    <h4 className="la__card-name">{l.name}</h4>
                                    <p className="la__card-dept">{l.dept}</p>
                                </div>
                                <span className="la__type-badge">{l.type}</span>
                            </div>

                            {/* Dates & Reason */}
                            <div className="la__details">
                                <div className="la__detail-row">
                                    <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                                    <span>{l.dates} <strong>({l.days} days)</strong></span>
                                </div>
                                <div className="la__detail-row">
                                    <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" /></svg>
                                    <span>{l.reason}</span>
                                </div>
                            </div>

                            {/* AI Recommendation */}
                            <div className={`la__ai-box la__ai-box--${l.aiStatus}`}>
                                <div className="la__ai-header">
                                    <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                                    <span>AI VERIFIED</span>
                                </div>
                                <p className="la__ai-text">{l.aiVerdict}</p>
                            </div>

                            {/* Actions */}
                            <div className="la__card-actions">
                                <button className="la__btn la__btn--approve" onClick={() => handleAction(l.id, 'approve')}>
                                    <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                                    Approve Leave
                                </button>
                                <button className="la__btn la__btn--reject" onClick={() => handleAction(l.id, 'reject')}>
                                    <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                                    Reject / Discuss
                                </button>
                            </div>
                        </div>
                    ))}

                    {leaves.length === 0 && (
                        <div className="la__empty">
                            <svg width="32" height="32" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                            <p>All leave requests have been processed!</p>
                        </div>
                    )}
                </div>
            </div>
        </DashboardLayout>
    );
}
