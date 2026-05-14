import { useState } from 'react';
import DashboardLayout from './DashboardLayout';
import './LevelOneInterviews.css';

/* ─── Mock Interview Data ─── */
const mockInterviews = [
    {
        id: 1,
        name: 'Aarav Patel',
        role: 'Python Dev',
        date: '28 Feb 2026',
        duration: '18 min',
        sentiment: 'Highly Positive',
        sentimentScore: 92,
        sentimentColor: '#22C55E',
        verdict: 'Recommended for Technical Round',
        verdictType: 'recommended',
        highlights: [
            'Excellent communication and clarity of thought',
            'Answered Django ORM optimization question correctly',
            'Discussed a production incident he resolved independently',
            'Showed strong passion for automation and AI tooling',
        ],
        transcript: [
            { speaker: 'AI', text: 'Welcome Aarav! Tell me about your experience with Python and backend development.' },
            { speaker: 'Aarav', text: 'I\'ve been working with Python for 4 years, primarily Django and FastAPI. At my last company I built a REST API serving 10K requests/min.' },
            { speaker: 'AI', text: 'Impressive. Can you walk me through how you\'d optimize a slow Django ORM query?' },
            { speaker: 'Aarav', text: 'First I\'d use select_related or prefetch_related to avoid N+1 queries. Then I\'d check indexes on the DB, and use explain to find bottlenecks. If needed, I\'d denormalize or cache with Redis.' },
            { speaker: 'AI', text: 'Great answer. Tell me about a challenging production issue you faced.' },
            { speaker: 'Aarav', text: 'We had a memory leak in our Celery workers. I profiled it with tracemalloc, found a circular reference in our serialization layer, and fixed it with weakrefs. Reduced memory usage by 40%.' },
        ],
    },
    {
        id: 2,
        name: 'Nisha Kapoor',
        role: 'Python Dev',
        date: '27 Feb 2026',
        duration: '22 min',
        sentiment: 'Positive',
        sentimentScore: 85,
        sentimentColor: '#F59E0B',
        verdict: 'Recommended with Reservations',
        verdictType: 'conditional',
        highlights: [
            'Good understanding of cloud architecture (AWS)',
            'Explained Flask vs Django trade-offs well',
            'Hesitated on system design scaling question',
            'Strong on DevOps but less on pure backend patterns',
        ],
        transcript: [
            { speaker: 'AI', text: 'Hi Nisha! Can you describe your experience with Python web frameworks?' },
            { speaker: 'Nisha', text: 'I\'ve used Flask for 2 years and recently started exploring Django. I also have strong AWS experience — EC2, Lambda, S3.' },
            { speaker: 'AI', text: 'How would you design a notification system that sends 100K emails per hour?' },
            { speaker: 'Nisha', text: 'Hmm, I\'d probably use a queue... like SQS or RabbitMQ... and have workers process the emails. I\'d use SES for sending. Not fully sure about the failure handling part though.' },
        ],
    },
    {
        id: 3,
        name: 'Meera Joshi',
        role: 'Full Stack Dev',
        date: '27 Feb 2026',
        duration: '20 min',
        sentiment: 'Highly Positive',
        sentimentScore: 96,
        sentimentColor: '#22C55E',
        verdict: 'Strongly Recommended',
        verdictType: 'recommended',
        highlights: [
            'Exceptional full-stack knowledge (React + Python)',
            'Led a team of 4 engineers at previous company',
            'Articulated a complex system design with clarity',
            'Asked insightful counter-questions about CoreNexa tech stack',
        ],
        transcript: [
            { speaker: 'AI', text: 'Welcome Meera! Tell me about your experience leading engineering teams.' },
            { speaker: 'Meera', text: 'I led a team of 4 at TechCorp, shipping a React + Python microservices platform for 50K users. I did code reviews, sprint planning, and mentored 2 junior devs.' },
            { speaker: 'AI', text: 'How would you architect a real-time dashboard with live data?' },
            { speaker: 'Meera', text: 'I\'d use WebSockets with a pub/sub pattern. Backend would push events via Redis Streams, frontend connects via Socket.io. For scale, I\'d add a load balancer with sticky sessions or use SSE as a simpler alternative.' },
        ],
    },
];

function getSentimentIcon(sentiment) {
    if (sentiment === 'Highly Positive') return '🟢';
    if (sentiment === 'Positive') return '🟡';
    return '🔴';
}

export default function LevelOneInterviews() {
    const [interviews] = useState(mockInterviews);
    const [transcriptOpen, setTranscriptOpen] = useState(null);

    return (
        <DashboardLayout
            breadcrumb={
                <>Dashboard <span style={{ color: 'var(--color-muted)', margin: '0 0.35rem' }}>/</span> HR <span style={{ color: 'var(--color-muted)', margin: '0 0.35rem' }}>/</span> <span>Level 1 Interviews</span></>
            }
        >
            <div className="l1">
                {/* ── Header ── */}
                <div className="l1__head">
                    <div>
                        <h2 className="l1__title">Level 1 AI Interviews</h2>
                        <p className="l1__subtitle">Review automated chat/voice screening results — AI pre-qualifies, you decide.</p>
                    </div>
                    <div className="l1__head-badge">
                        <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                        {interviews.length} AI Interviews Completed
                    </div>
                </div>

                {/* ── Interview Cards ── */}
                <div className="l1__cards">
                    {interviews.map((iv) => (
                        <div key={iv.id} className="l1__card">
                            {/* Card Header */}
                            <div className="l1__card-head">
                                <div className="l1__card-info">
                                    <div className="l1__card-avatar">
                                        {iv.name.split(' ').map((n) => n[0]).join('')}
                                    </div>
                                    <div>
                                        <h3 className="l1__card-name">{iv.name}</h3>
                                        <p className="l1__card-role">{iv.role} · {iv.date} · {iv.duration}</p>
                                    </div>
                                </div>
                                <div className="l1__sentiment" style={{ background: `${iv.sentimentColor}12`, color: iv.sentimentColor, borderColor: `${iv.sentimentColor}30` }}>
                                    <span>{getSentimentIcon(iv.sentiment)}</span>
                                    <div className="l1__sentiment-text">
                                        <span className="l1__sentiment-label">{iv.sentiment}</span>
                                        <span className="l1__sentiment-score">{iv.sentimentScore}%</span>
                                    </div>
                                </div>
                            </div>

                            {/* AI Verdict */}
                            <div className={`l1__verdict l1__verdict--${iv.verdictType}`}>
                                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    {iv.verdictType === 'recommended' ? (
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    ) : (
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                                    )}
                                </svg>
                                <span><strong>AI Verdict:</strong> {iv.verdict}</span>
                            </div>

                            {/* Key Highlights */}
                            <div className="l1__highlights">
                                <h4 className="l1__highlights-title">
                                    <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                                    Key Highlights
                                </h4>
                                <ul className="l1__highlights-list">
                                    {iv.highlights.map((h, i) => (
                                        <li key={i}>{h}</li>
                                    ))}
                                </ul>
                            </div>

                            {/* Actions */}
                            <div className="l1__card-actions">
                                <button className="l1__btn l1__btn--secondary" onClick={() => setTranscriptOpen(iv.id)}>
                                    <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                                    View Transcript
                                </button>
                                <button className="l1__btn l1__btn--primary">
                                    <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                                    Approve for L2 Round
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* ── Transcript Modal ── */}
            {transcriptOpen && (() => {
                const iv = interviews.find((i) => i.id === transcriptOpen);
                if (!iv) return null;
                return (
                    <div className="l1__modal-backdrop" onClick={() => setTranscriptOpen(null)}>
                        <div className="l1__modal" onClick={(e) => e.stopPropagation()}>
                            <div className="l1__modal-head">
                                <div>
                                    <h3 className="l1__modal-title">Interview Transcript</h3>
                                    <p className="l1__modal-sub">{iv.name} · {iv.role} · {iv.date}</p>
                                </div>
                                <button className="l1__modal-close" onClick={() => setTranscriptOpen(null)}>
                                    <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                                </button>
                            </div>
                            <div className="l1__modal-body">
                                {iv.transcript.map((msg, i) => (
                                    <div key={i} className={`l1__msg l1__msg--${msg.speaker === 'AI' ? 'ai' : 'user'}`}>
                                        <span className="l1__msg-speaker">{msg.speaker === 'AI' ? '🤖 AI Interviewer' : `👤 ${iv.name}`}</span>
                                        <p className="l1__msg-text">{msg.text}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                );
            })()}
        </DashboardLayout>
    );
}
