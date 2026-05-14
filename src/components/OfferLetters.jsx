import { AnimatePresence, motion } from 'framer-motion';
import { useCallback, useEffect, useState } from 'react';
import DashboardLayout from './DashboardLayout';
import './OfferLetters.css';

const AIRTABLE_BASE_ID = 'appH7IMKWWznPH8Mz';
const AIRTABLE_TABLE = 'Offer_Letters';
// Replace this with your Airtable PAT before production use.
const AIRTABLE_TOKEN = import.meta.env.VITE_AIRTABLE_TOKEN || 'your_airtable_token_here';

const mockActiveOffers = [
    {
        id: 'mock-1',
        name: 'Aarav Sharma',
        role: 'AI Automation Engineer',
        status: 'AI Drafted - Ready',
        statusType: 'ready',
        ctc: 1200000,
        location: 'Bengaluru · Hybrid',
        joinDate: new Date().toLocaleDateString('en-IN'),
        email: 'candidate@email.com',
        pdfUrl: null,
    },
    {
        id: 'mock-2',
        name: 'Meera Iyer',
        role: 'Product Analyst',
        status: 'Pending Review',
        statusType: 'pending',
        ctc: 1200000,
        location: 'Mumbai · Onsite',
        joinDate: new Date().toLocaleDateString('en-IN'),
        email: 'candidate@email.com',
        pdfUrl: null,
    },
    {
        id: 'mock-3',
        name: 'Rohan Verma',
        role: 'Full Stack Developer',
        status: 'Sent to Candidate',
        statusType: 'sent',
        ctc: 1200000,
        location: 'Remote · India',
        joinDate: new Date().toLocaleDateString('en-IN'),
        email: 'candidate@email.com',
        pdfUrl: null,
    },
];

function getStatusType(statusValue = '') {
    const normalized = statusValue.toLowerCase();
    if (normalized.includes('sent')) return 'sent';
    if (normalized.includes('pending')) return 'pending';
    return 'ready';
}

export default function OfferLetters() {
    const [offers, setOffers] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [offersError, setOffersError] = useState('');
    const [sendingEmailId, setSendingEmailId] = useState(null);
    const [pdfViewerUrl, setPdfViewerUrl] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isDrafting, setIsDrafting] = useState(false);
    const [formData, setFormData] = useState({
        candidateName: '',
        jobRole: '',
        salaryPackage: '',
        joiningDate: '',
    });

    const fetchOffers = useCallback(async () => {
            setIsLoading(true);
            setOffersError('');

            try {
                const response = await fetch(
                    `https://api.airtable.com/v0/${AIRTABLE_BASE_ID}/${AIRTABLE_TABLE}`,
                    {
                        headers: {
                            Authorization: `Bearer ${AIRTABLE_TOKEN}`,
                        },
                    }
                );

                if (response.ok) {
                    const data = await response.json();
                    const liveData = data.records.map(record => ({
                        id: record.id,
                        name: record.fields['Candidate_Name'] || 'Unknown',
                        role: record.fields['Job_Role'] || 'Role not specified',
                        status: record.fields['Status'] || 'Draft',
                        statusType: record.fields['Status'] === 'Sent' ? 'sent' : 'ready',
                        ctc: 1200000, // Visual placeholder
                        joinDate: record.fields['join date'] || new Date().toLocaleDateString('en-IN'),
                        pdfUrl: record.fields['offer letters'] || null, // The crucial fix
                        email: 'candidate@email.com' // Visual placeholder
                    }));

                    setOffers(liveData.length > 0 ? liveData : mockActiveOffers);
                } else {
                    console.warn('Airtable fetch failed, using mock data.');
                    setOffers(mockActiveOffers);
                    setOffersError('Showing demo offers because Airtable is unavailable.');
                }
            } catch (error) {
                console.warn('Airtable fetch failed, using mock data.', error);
                setOffers(mockActiveOffers);
                setOffersError('Showing demo offers because Airtable token/CORS may be missing.');
            } finally {
                setIsLoading(false);
            }
    }, []);

    useEffect(() => {
        let isMounted = true;

        const loadOffers = async () => {
            if (!isMounted) return;
            await fetchOffers();
        };

        loadOffers();
        return () => {
            isMounted = false;
        };
    }, [fetchOffers]);

    const handleFormChange = (event) => {
        const { name, value } = event.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const resetDraftForm = () => {
        setFormData({
            candidateName: '',
            jobRole: '',
            salaryPackage: '',
            joiningDate: '',
        });
    };

    const handleDraftOffer = async (e) => {
        e.preventDefault();
        setIsDrafting(true);

        try {
            console.log('Sending Draft Request...', formData);

            const response = await fetch('/api-n8n/webhook/offer-letter-generator', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                },
                body: JSON.stringify({
                    candidateName: formData.candidateName,
                    jobRole: formData.jobRole,
                    salaryPackage: formData.salaryPackage,
                    joiningDate: formData.joiningDate,
                }),
            });

            if (!response.ok) {
                throw new Error(`n8n Webhook failed with status: ${response.status}`);
            }

            const data = await response.json();
            console.log('n8n Response:', data);

            setIsModalOpen(false);
            setFormData({ candidateName: '', email: '', jobRole: '', salaryPackage: '', joiningDate: '' });
            alert('✅ AI is drafting the offer! Please wait a moment and refresh.');
            fetchOffers();
        } catch (error) {
            console.error('Drafting Error:', error);
            alert('❌ Failed to draft offer. Check console for details.');
        } finally {
            setIsDrafting(false);
        }
    };

    const handleSendEmail = async (id, name, role, email) => {
        setSendingEmailId(id);
        try {
            const response = await fetch('/api-n8n/webhook/send-offer', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                },
                body: JSON.stringify({
                    candidateName: name,
                    role: role,
                    email: email,
                }),
            });

            if (response.ok) {
                alert(`📧 Email sent successfully to ${name}!`);
                setOffers((prev) => prev.map((o) => (o.id === id ? { ...o, statusType: 'sent', status: 'Sent to Candidate' } : o)));
            } else {
                throw new Error('Webhook failed');
            }
        } catch (error) {
            console.error('Send Email Error:', error);
            alert('❌ Failed to send email. Ensure n8n workflow is active.');
        } finally {
            setSendingEmailId(null);
        }
    };

    return (
        <DashboardLayout
            breadcrumb={
                <>Dashboard <span style={{ color: 'var(--color-muted)', margin: '0 0.35rem' }}>/</span> HR <span style={{ color: 'var(--color-muted)', margin: '0 0.35rem' }}>/</span> <span>Offer Letters</span></>
            }
        >
            <div className="ol">
                {/* ── Header ── */}
                <div className="ol__head">
                    <div>
                        <h2 className="ol__title">Offer Letter Management</h2>
                        <p className="ol__subtitle">Review and approve AI-drafted employment offers.</p>
                    </div>
                    <div className="ol__head-stats">
                        <span className="ol__chip ol__chip--green">{offers.filter((o) => o.statusType === 'sent').length} Sent</span>
                        <span className="ol__chip ol__chip--blue">{offers.filter((o) => o.statusType === 'ready').length} Ready</span>
                        <span className="ol__chip ol__chip--yellow">{offers.filter((o) => o.statusType === 'pending').length} Pending</span>
                        <button
                            onClick={() => setIsModalOpen(true)}
                            className="ol__btn ol__btn--primary"
                        >
                            + Draft New Offer
                        </button>
                    </div>
                </div>

                {/* ── Table ── */}
                <div className="ol__table-card">
                    <div className="ol__table-head">
                        <div className="ol__table-icon">
                            <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                        </div>
                        <div>
                            <h3 className="ol__table-title">Active Offers</h3>
                            <p className="ol__table-sub">{isLoading ? 'Loading live offers...' : `${offers.length} candidates in pipeline`}</p>
                        </div>
                    </div>

                    {offersError && <p className="ol__table-sub" style={{ padding: '0 1.5rem 0.75rem' }}>{offersError}</p>}

                    <div className="ol__table-wrap">
                        <table className="ol__table">
                            <thead>
                                <tr>
                                    <th>Candidate</th>
                                    <th>Role</th>
                                    <th>Proposed CTC</th>
                                    <th>Join Date</th>
                                    <th>Draft Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {isLoading && (
                                    <tr>
                                        <td colSpan="6" style={{ padding: '2rem 1.5rem' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                                <motion.div
                                                    style={{ width: '18px', height: '18px', borderRadius: '999px', border: '2px solid rgba(16,185,129,0.25)', borderTopColor: 'rgba(16,185,129,1)' }}
                                                    animate={{ rotate: 360 }}
                                                    transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                                                />
                                                <span className="ol__table-sub" style={{ margin: 0 }}>Preparing live offers...</span>
                                            </div>
                                        </td>
                                    </tr>
                                )}

                                {!isLoading && offers.map((candidate) => (
                                    <tr key={candidate.id}>
                                        <td>
                                            <div className="ol__cand">
                                                <span className="ol__cand-name">{candidate.name}</span>
                                                <span className="ol__cand-loc">{candidate.location}</span>
                                            </div>
                                        </td>
                                        <td><span className="ol__role">{candidate.role}</span></td>
                                        <td><span className="ol__ctc">{`₹${candidate.ctc.toLocaleString('en-IN')}`}</span></td>
                                        <td><span className="ol__date">{candidate.joinDate}</span></td>
                                        <td>
                                            <span className={`ol__status ol__status--${candidate.statusType}`}>
                                                {candidate.statusType === 'ready' && <svg width="10" height="10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>}
                                                {candidate.statusType === 'pending' && <svg width="10" height="10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3" /></svg>}
                                                {candidate.statusType === 'sent' && <svg width="10" height="10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>}
                                                {candidate.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                                                <button
                                                    onClick={() => setPdfViewerUrl(candidate.pdfUrl)}
                                                    className="ol__btn ol__btn--secondary"
                                                    disabled={!candidate.pdfUrl}
                                                >
                                                    📄 View PDF
                                                </button>
                                                <button
                                                    onClick={() => handleSendEmail(candidate.id, candidate.name, candidate.role, candidate.email)}
                                                    className="ol__btn ol__btn--primary"
                                                    disabled={sendingEmailId === candidate.id}
                                                >
                                                    📧 {sendingEmailId === candidate.id ? 'Sending...' : 'Send Email'}
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                <AnimatePresence>
                    {isModalOpen && (
                        <motion.div
                            className="ol__modal-overlay"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => !isDrafting && setIsModalOpen(false)}
                        >
                            <motion.div
                                className="ol__modal"
                                initial={{ opacity: 0, y: 18, scale: 0.98 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: 18, scale: 0.98 }}
                                transition={{ duration: 0.2, ease: 'easeOut' }}
                                onClick={(event) => event.stopPropagation()}
                            >
                                <div className="ol__modal-header">
                                    <div>
                                        <h3>Draft New Offer</h3>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => !isDrafting && setIsModalOpen(false)}
                                        className="ol__modal-close"
                                        disabled={isDrafting}
                                    >
                                        ×
                                    </button>
                                </div>

                                <form onSubmit={handleDraftOffer} className="ol__modal-body">
                                    <div className="ol__field">
                                        <label htmlFor="candidateName">Candidate Name</label>
                                        <input
                                            type="text"
                                            id="candidateName"
                                            name="candidateName"
                                            value={formData.candidateName}
                                            onChange={handleFormChange}
                                            required
                                            placeholder="Enter candidate name"
                                        />
                                    </div>

                                    <div className="ol__field">
                                        <label htmlFor="jobRole">Job Role</label>
                                        <input
                                            type="text"
                                            id="jobRole"
                                            name="jobRole"
                                            value={formData.jobRole}
                                            onChange={handleFormChange}
                                            required
                                            placeholder="e.g. AI Automation Engineer"
                                        />
                                    </div>

                                    <div className="ol__field">
                                        <label htmlFor="salaryPackage">Salary Package (CTC)</label>
                                        <input
                                            type="number"
                                            id="salaryPackage"
                                            name="salaryPackage"
                                            value={formData.salaryPackage}
                                            onChange={handleFormChange}
                                            required
                                            min="0"
                                            placeholder="e.g. 1200000"
                                        />
                                    </div>

                                    <div className="ol__field">
                                        <label htmlFor="joiningDate">Joining Date</label>
                                        <input
                                            type="date"
                                            id="joiningDate"
                                            name="joiningDate"
                                            value={formData.joiningDate}
                                            onChange={handleFormChange}
                                            required
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        className="ol__submit"
                                        disabled={isDrafting}
                                    >
                                        {isDrafting ? 'Drafting...' : 'Generate Draft Offer'}
                                    </button>
                                </form>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>

                <AnimatePresence>
                    {pdfViewerUrl && (
                        <motion.div
                            className="ol__modal-overlay"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setPdfViewerUrl(null)}
                        >
                            <motion.div
                                className="ol__modal"
                                style={{ maxWidth: '800px', width: '90vw', height: '80vh' }}
                                initial={{ opacity: 0, y: 18, scale: 0.98 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: 18, scale: 0.98 }}
                                transition={{ duration: 0.2, ease: 'easeOut' }}
                                onClick={(event) => event.stopPropagation()}
                            >
                                <div className="ol__modal-header">
                                    <div>
                                        <h3>Offer PDF Preview</h3>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => setPdfViewerUrl(null)}
                                        className="ol__modal-close"
                                    >
                                        ×
                                    </button>
                                </div>

                                <div className="ol__modal-body" style={{ height: '100%' }}>
                                    <iframe
                                        src={pdfViewerUrl}
                                        title="Offer Letter PDF"
                                        className="w-full h-full border-0 rounded-lg"
                                        style={{ minHeight: '65vh' }}
                                    />
                                </div>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </DashboardLayout>
    );
}
