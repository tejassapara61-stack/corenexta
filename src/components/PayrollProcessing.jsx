import { useState } from 'react';
import DashboardLayout from './DashboardLayout';
import './PayrollProcessing.css';

/* ─── Mock Data ─── */
const summaryStats = [
    { label: 'Employees Processed', value: '142', icon: '👥', color: '#4F46E5' },
    { label: 'Total Payroll', value: '₹48,52,000', icon: '💰', color: '#22C55E' },
    { label: 'Tax Deductions', value: '₹9,24,800', icon: '🏛️', color: '#F59E0B' },
    { label: 'Disbursement Date', value: '01 Mar 2026', icon: '📅', color: '#A855F7' },
];

const mockDepartments = [
    { id: 1, dept: 'Engineering', employees: 42, amount: '₹18,40,000', taxDeducted: '₹3,68,000', status: 'verified', discrepancies: 0 },
    { id: 2, dept: 'Marketing', employees: 18, amount: '₹6,20,000', taxDeducted: '₹1,24,000', status: 'verified', discrepancies: 0 },
    { id: 3, dept: 'Sales', employees: 24, amount: '₹8,60,000', taxDeducted: '₹1,72,000', status: 'verified', discrepancies: 0 },
    { id: 4, dept: 'HR', employees: 12, amount: '₹4,10,000', taxDeducted: '₹82,000', status: 'verified', discrepancies: 0 },
    { id: 5, dept: 'Finance', employees: 15, amount: '₹5,80,000', taxDeducted: '₹1,16,000', status: 'warning', discrepancies: 1, discrepancyNote: '1 Missing Bank Detail (Kiran Rao)' },
    { id: 6, dept: 'Operations', employees: 31, amount: '₹5,42,000', taxDeducted: '₹62,800', status: 'verified', discrepancies: 0 },
];

export default function PayrollProcessing() {
    const [departments] = useState(mockDepartments);
    const totalDiscrepancies = departments.reduce((sum, d) => sum + d.discrepancies, 0);
    const canExecute = totalDiscrepancies === 0;

    return (
        <DashboardLayout
            breadcrumb={
                <>Dashboard <span style={{ color: 'var(--color-muted)', margin: '0 0.35rem' }}>/</span> HR <span style={{ color: 'var(--color-muted)', margin: '0 0.35rem' }}>/</span> <span>Payroll</span></>
            }
        >
            <div className="pp">
                {/* ── Header ── */}
                <div className="pp__head">
                    <div>
                        <h2 className="pp__title">Automated Payroll Processing</h2>
                        <p className="pp__subtitle">Review AI-calculated monthly payroll before final bank disbursement.</p>
                    </div>
                    <div className="pp__head-badge">
                        <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                        Secure Payroll Mode
                    </div>
                </div>

                {/* ── Summary Stats ── */}
                <div className="pp__stats">
                    {summaryStats.map((s, i) => (
                        <div key={i} className="pp__stat">
                            <span className="pp__stat-emoji">{s.icon}</span>
                            <div>
                                <div className="pp__stat-val">{s.value}</div>
                                <div className="pp__stat-label">{s.label}</div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* ── Payroll Table ── */}
                <div className="pp__table-card">
                    <div className="pp__table-head">
                        <div className="pp__table-head-left">
                            <div className="pp__table-icon">
                                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
                            </div>
                            <div>
                                <h3 className="pp__table-title">Department-wise Breakdown</h3>
                                <p className="pp__table-sub">{departments.length} departments · {totalDiscrepancies === 0 ? 'All clear' : `${totalDiscrepancies} issue(s)`}</p>
                            </div>
                        </div>
                        {totalDiscrepancies > 0 && (
                            <span className="pp__warning-chip">
                                <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01" /></svg>
                                {totalDiscrepancies} Discrepancy
                            </span>
                        )}
                    </div>

                    <div className="pp__table-wrap">
                        <table className="pp__table">
                            <thead>
                                <tr>
                                    <th>Department</th>
                                    <th>Employees</th>
                                    <th>Total Amount</th>
                                    <th>Tax Deducted</th>
                                    <th>AI Calculation</th>
                                    <th>Discrepancies</th>
                                </tr>
                            </thead>
                            <tbody>
                                {departments.map((d) => (
                                    <tr key={d.id} className={d.discrepancies > 0 ? 'pp__row--warn' : ''}>
                                        <td><span className="pp__dept">{d.dept}</span></td>
                                        <td><span className="pp__emp-count">{d.employees}</span></td>
                                        <td><span className="pp__amount">{d.amount}</span></td>
                                        <td><span className="pp__tax">{d.taxDeducted}</span></td>
                                        <td>
                                            <span className={`pp__calc-badge pp__calc-badge--${d.status}`}>
                                                {d.status === 'verified' ? (
                                                    <svg width="10" height="10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                                                ) : (
                                                    <svg width="10" height="10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01" /></svg>
                                                )}
                                                {d.status === 'verified' ? 'Calculated & Verified' : 'Needs Attention'}
                                            </span>
                                        </td>
                                        <td>
                                            {d.discrepancies === 0 ? (
                                                <span className="pp__disc pp__disc--ok">0 Errors</span>
                                            ) : (
                                                <span className="pp__disc pp__disc--err">{d.discrepancyNote}</span>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* ── Master Execute Button ── */}
                <div className="pp__execute">
                    <div className="pp__execute-info">
                        {canExecute ? (
                            <>
                                <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="#22C55E" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                                <span>All departments verified. Payroll is ready for disbursement.</span>
                            </>
                        ) : (
                            <>
                                <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="#EF4444" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                                <span>Resolve {totalDiscrepancies} discrepancy(ies) before executing payouts.</span>
                            </>
                        )}
                    </div>
                    <button className="pp__execute-btn" disabled={!canExecute}>
                        <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                        Execute Payouts via API
                    </button>
                </div>
            </div>
        </DashboardLayout>
    );
}
