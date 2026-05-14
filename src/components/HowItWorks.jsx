import './HowItWorks.css';

const steps = [
    {
        number: '01',
        title: 'Trigger',
        subtitle: 'Connect your data sources',
        description: 'Link your CRMs, databases, email inboxes, and messaging platforms. CoreNexa watches for events and new data in real time.',
        color: '#4F46E5',
        icon: (
            <svg width="32" height="32" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
        ),
    },
    {
        number: '02',
        title: 'Process',
        subtitle: 'AI agents analyze & route via n8n',
        description: 'Intelligent agents classify, enrich, and route your data through powerful n8n automation workflows — no code required.',
        color: '#0EA5E9',
        icon: (
            <svg width="32" height="32" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
        ),
    },
    {
        number: '03',
        title: 'Execute',
        subtitle: 'Actions happen automatically',
        description: 'Deals are updated, messages are sent, invoices are logged, and reports are generated — across all departments simultaneously.',
        color: '#22C55E',
        icon: (
            <svg width="32" height="32" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
            </svg>
        ),
    },
];

export default function HowItWorks() {
    return (
        <section id="how-it-works" className="how-it-works">
            <div className="container">
                <div className="how-it-works__header fade-in">
                    <span className="section-label">How It Works</span>
                    <h2 className="section-title">Three steps to full<br />automation magic.</h2>
                    <p className="section-subtitle">
                        Set it up once and watch CoreNexa orchestrate your entire business like clockwork.
                    </p>
                </div>

                <div className="how-it-works__steps">
                    {steps.map((step, i) => (
                        <div key={i} className="step fade-in">
                            <div className="step__icon-wrap" style={{ '--step-color': step.color }}>
                                {step.icon}
                            </div>
                            <div className="step__number" style={{ color: step.color }}>{step.number}</div>
                            <h3 className="step__title">{step.title}</h3>
                            <p className="step__subtitle">{step.subtitle}</p>
                            <p className="step__desc">{step.description}</p>

                            {i < steps.length - 1 && (
                                <div className="step__connector">
                                    <svg width="60" height="24" viewBox="0 0 60 24" fill="none">
                                        <path d="M0 12h50m0 0l-8-6m8 6l-8 6" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
