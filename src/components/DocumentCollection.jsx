import { useState } from 'react';
import DashboardLayout from './DashboardLayout';
import './DocumentCollection.css';

/* ─── Mock Onboarding Data ─── */
const mockEmployees = [
    {
        id: 1,
        name: 'Priya Sharma',
        role: 'Frontend Dev',
        joinDate: '01 Mar 2026',
        avatar: 'PS',
        avatarGradient: ['#4F46E5', '#7C3AED'],
        docs: [
            { name: 'PAN Card', status: 'verified', detail: 'OCR Verified (99% Match)' },
            { name: 'Aadhaar Card', status: 'verified', detail: 'OCR Verified (97% Match)' },
            { name: 'Degree Certificate', status: 'verified', detail: 'OCR Verified (95% Match)' },
            { name: 'Bank Details', status: 'verified', detail: 'IFSC & Account Verified' },
        ],
    },
    {
        id: 2,
        name: 'Arjun Reddy',
        role: 'Data Analyst',
        joinDate: '01 Mar 2026',
        avatar: 'AR',
        avatarGradient: ['#0EA5E9', '#06B6D4'],
        docs: [
            { name: 'PAN Card', status: 'verified', detail: 'OCR Verified (98% Match)' },
            { name: 'Aadhaar Card', status: 'review', detail: 'Manual Review Required (Blurry Image)' },
            { name: 'Degree Certificate', status: 'pending', detail: 'Pending Upload' },
            { name: 'Bank Details', status: 'verified', detail: 'IFSC & Account Verified' },
        ],
    },
    {
        id: 3,
        name: 'Sanya Kapoor',
        role: 'Marketing Associate',
        joinDate: '03 Mar 2026',
        avatar: 'SK',
        avatarGradient: ['#22C55E', '#10B981'],
        docs: [
            { name: 'PAN Card', status: 'pending', detail: 'Pending Upload' },
            { name: 'Aadhaar Card', status: 'pending', detail: 'Pending Upload' },
            { name: 'Degree Certificate', status: 'pending', detail: 'Pending Upload' },
            { name: 'Bank Details', status: 'pending', detail: 'Pending Upload' },
        ],
    },
    {
        id: 4,
        name: 'Vikram Thakar',
        role: 'Backend Engineer',
        joinDate: '01 Mar 2026',
        avatar: 'VT',
        avatarGradient: ['#F59E0B', '#FBBF24'],
        docs: [
            { name: 'PAN Card', status: 'verified', detail: 'OCR Verified (99% Match)' },
            { name: 'Aadhaar Card', status: 'verified', detail: 'OCR Verified (96% Match)' },
            { name: 'Degree Certificate', status: 'review', detail: 'Manual Review Required (Name Mismatch)' },
            { name: 'Bank Details', status: 'pending', detail: 'Pending Upload' },
        ],
    },
];

function getDocIcon(status) {
    if (status === 'verified') return (
        <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="#22C55E" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
    );
    if (status === 'review') return (
        <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="#EF4444" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
    );
    return (
        <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="#94A3B8" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
    );
}

function getOverallStatus(docs) {
    const allVerified = docs.every((d) => d.status === 'verified');
    const hasReview = docs.some((d) => d.status === 'review');
    const hasPending = docs.some((d) => d.status === 'pending');
    if (allVerified) return 'ready';
    if (hasReview) return 'review';
    if (hasPending) return 'incomplete';
    return 'incomplete';
}

export default function DocumentCollection() {
    const [employees] = useState(mockEmployees);

    const readyCount = employees.filter((e) => getOverallStatus(e.docs) === 'ready').length;
    const pendingCount = employees.filter((e) => getOverallStatus(e.docs) !== 'ready').length;

    return (
        <DashboardLayout
            breadcrumb={
                <>Dashboard <span style={{ color: 'var(--color-muted)', margin: '0 0.35rem' }}>/</span> HR <span style={{ color: 'var(--color-muted)', margin: '0 0.35rem' }}>/</span> <span>Documents</span></>
            }
        >
            <div className="dc">
                {/* ── Header ── */}
                <div className="dc__head">
                    <div>
                        <h2 className="dc__title">Automated Document Verification</h2>
                        <p className="dc__subtitle">Review AI-parsed onboarding documents for new hires — OCR-powered verification.</p>
                    </div>
                    <div className="dc__head-stats">
                        <span className="dc__head-chip dc__head-chip--green">
                            <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                            {readyCount} Ready
                        </span>
                        <span className="dc__head-chip dc__head-chip--yellow">
                            <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3" /></svg>
                            {pendingCount} Pending
                        </span>
                    </div>
                </div>

                {/* ── Onboarding Queue Grid ── */}
                <div className="dc__grid">
                    {employees.map((emp) => {
                        const overall = getOverallStatus(emp.docs);
                        const verifiedCount = emp.docs.filter((d) => d.status === 'verified').length;
                        const progress = Math.round((verifiedCount / emp.docs.length) * 100);

                        return (
                            <div key={emp.id} className="dc__card">
                                {/* Card Header */}
                                <div className="dc__card-head">
                                    <div className="dc__card-avatar" style={{ background: `linear-gradient(135deg, ${emp.avatarGradient[0]}, ${emp.avatarGradient[1]})` }}>
                                        {emp.avatar}
                                    </div>
                                    <div className="dc__card-info">
                                        <h4 className="dc__card-name">{emp.name}</h4>
                                        <p className="dc__card-role">{emp.role} · Joining {emp.joinDate}</p>
                                    </div>
                                </div>

                                {/* Progress Bar */}
                                <div className="dc__progress">
                                    <div className="dc__progress-bar">
                                        <div className="dc__progress-fill" style={{
                                            width: `${progress}%`,
                                            background: progress === 100 ? '#22C55E' : progress >= 50 ? '#F59E0B' : '#EF4444'
                                        }} />
                                    </div>
                                    <span className="dc__progress-text">{verifiedCount}/{emp.docs.length} verified</span>
                                </div>

                                {/* Documents List */}
                                <div className="dc__docs">
                                    {emp.docs.map((doc, i) => (
                                        <div key={i} className={`dc__doc dc__doc--${doc.status}`}>
                                            <div className="dc__doc-icon">
                                                {getDocIcon(doc.status)}
                                            </div>
                                            <div className="dc__doc-info">
                                                <span className="dc__doc-name">{doc.name}</span>
                                                <span className={`dc__doc-detail dc__doc-detail--${doc.status}`}>{doc.detail}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Action Area */}
                                <div className="dc__card-actions">
                                    {overall === 'ready' ? (
                                        <button className="dc__btn dc__btn--approve">
                                            <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                                            Approve Onboarding
                                        </button>
                                    ) : overall === 'review' ? (
                                        <button className="dc__btn dc__btn--review">
                                            <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                                            Review Flagged Docs
                                        </button>
                                    ) : (
                                        <button className="dc__btn dc__btn--reupload">
                                            <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
                                            Request Re-upload
                                        </button>
                                    )}

                                    {overall === 'ready' && (
                                        <span className="dc__ready-badge">
                                            <svg width="10" height="10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                                            All documents verified
                                        </span>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </DashboardLayout>
    );
}
