import React, { useState, useEffect } from 'react';
import './CandidateCard.css'; // Apni CSS link zaroor karna

export default function AIRecruitmentEngine() {
    // 🚀 THE RELOAD FIX: LocalStorage initialization
    const [candidates, setCandidates] = useState(() => {
        const savedData = localStorage.getItem('coreNexaMatches');
        return savedData ? JSON.parse(savedData) : [];
    });

    const [loading, setLoading] = useState(false);

    // Dummy Webhook Trigger (Replace url with n8n webhook later)
    const triggerWebhookScan = async () => {
        setLoading(true);
        try {
            // Fake delay for UI testing
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            // MOCK WEBHOOK DATA (This represents data coming from n8n)
            const webhookData = [
                {
                    id: 1,
                    name: "Sajal Shrivastava",
                    role: "PYTHON DEVELOPER",
                    score: 80,
                    verdict: "Strong",
                    bio: "Python Developer at SIDE Bangalore - Hi, I'm Sajal Shrivastava, a budding Software Engineer passionate about building impactful solutions...",
                    skills: "Python",
                    aiReasoning: "Sajal has solid Python experience, making him a strong fit for the role, though specific frameworks are not mentioned.",
                    linkedin: "#"
                }
            ];

            // 🚀 THE RELOAD FIX: Save to State AND LocalStorage
            setCandidates(webhookData);
            localStorage.setItem('coreNexaMatches', JSON.stringify(webhookData));
            
        } catch (error) {
            console.error("Webhook failed", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ padding: '20px', fontFamily: 'system-ui, sans-serif' }}>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
                <div>
                    <h2 style={{ marginBottom: '5px', color: '#1e293b' }}>AI Recruitment Engine</h2>
                    <p style={{ color: '#64748b' }}>Generate JDs, scan candidates, and run AI interviews.</p>
                </div>
                <button 
                    onClick={triggerWebhookScan}
                    style={{ background: '#4f46e5', color: 'white', padding: '12px 24px', borderRadius: '8px', border: 'none', fontWeight: 'bold', cursor: 'pointer' }}>
                    {loading ? "Scanning LinkedIn..." : "Simulate Webhook Scan"}
                </button>
            </div>

            <h3 style={{ borderBottom: '2px solid #e2e8f0', paddingBottom: '10px', marginBottom: '20px' }}>
                ✨ Top AI Matches
            </h3>

            {/* If no data, show empty state */}
            {candidates.length === 0 && !loading && (
                <div style={{ textAlign: 'center', padding: '50px', color: '#94a3b8' }}>
                    <div style={{ fontSize: '40px', marginBottom: '10px' }}>👤</div>
                    <p>No candidates scanned yet. Click the button above to start.</p>
                </div>
            )}

            {/* Loop through candidates and show FIGMA CARDS */}
            {candidates.map((candidate, index) => (
                <div key={index} className="figma-card">
                    {/* LEFT SIDE */}
                    <div className="fc-left">
                        <div className="fc-header">
                            <div>
                                <h3 className="fc-name">{candidate.name}</h3>
                                <p className="fc-role">{candidate.role}</p>
                            </div>
                            <div className="fc-match-area">
                                <span className="fc-badge-strong">{candidate.verdict}</span>
                                <div className="fc-score-box">
                                    <div className="fc-score-num">{candidate.score}%</div>
                                    <div className="fc-score-text">MATCH</div>
                                </div>
                            </div>
                        </div>

                        <p className="fc-bio">{candidate.bio}</p>

                        <div className="fc-tags-row">
                            <div className="fc-tag-col">
                                <label>SKILLS</label>
                                <span className="fc-skill-pill">{candidate.skills}</span>
                            </div>
                            <div className="fc-tag-col">
                                <label>STATUS</label>
                                <span className="fc-status-pill">
                                    <span className="fc-dot"></span> Scored
                                </span>
                            </div>
                        </div>

                        <div className="fc-ai-box">
                            <div className="fc-ai-title"><span>✨</span> AI ANALYSIS</div>
                            <p className="fc-ai-text">{candidate.aiReasoning}</p>
                        </div>

                        <a href={candidate.linkedin} className="fc-linkedin" target="_blank" rel="noreferrer">
                            <span className="fc-in-icon">in</span> View Profile
                        </a>
                    </div>

                    {/* RIGHT SIDE */}
                    <div className="fc-right">
                        <button className="fc-btn-primary">
                            <span>👍</span> Move to Level 1
                        </button>
                        <button className="fc-btn-secondary" onClick={() => {
                            // Simple reject logic to remove from UI and LocalStorage
                            const newArr = candidates.filter(c => c.id !== candidate.id);
                            setCandidates(newArr);
                            localStorage.setItem('coreNexaMatches', JSON.stringify(newArr));
                        }}>
                            <span>👎</span> Reject
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
}
