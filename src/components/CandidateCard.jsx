import React from 'react';
import './CandidateCard.css';

function CandidateCard({ candidateName, jobRole, matchScore, verdict, bio, skills, aiReasoning, linkedInUrl }) {
    return (
        <div className="candidate-card">
            <div className="candidate-card__content">
                <div className="candidate-card__header">
                    <h2 className="candidate-card__name">{candidateName}</h2>
                    <p className="candidate-card__role">{jobRole}</p>
                </div>
                <div className="candidate-card__match">
                    <span className="candidate-card__badge">{verdict}</span>
                    <div className="candidate-card__score">
                        <span>{matchScore}%</span>
                        <small>MATCH</small>
                    </div>
                </div>
                <p className="candidate-card__bio">{bio}</p>
                <div className="candidate-card__tags">
                    <div className="candidate-card__skills">
                        <strong>SKILLS:</strong> {skills}
                    </div>
                    <div className="candidate-card__status">
                        <strong>STATUS:</strong> Scored
                    </div>
                </div>
                <div className="candidate-card__ai-analysis">
                    <span>AI ANALYSIS:</span>
                    <p>{aiReasoning}</p>
                </div>
                <div className="candidate-card__footer">
                    <a href={linkedInUrl} target="_blank" rel="noopener noreferrer" className="candidate-card__linkedin">
                        View Profile
                    </a>
                </div>
            </div>
            <div className="candidate-card__actions">
                <button className="candidate-card__approve">Move to Level 1</button>
                <button className="candidate-card__reject">Reject</button>
            </div>
        </div>
    );
}

export default CandidateCard;