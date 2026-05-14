import { useState, useRef, useEffect, useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import DashboardLayout from './DashboardLayout';
import './AIInterviewsPortal.css';

const MOCK_INTERVIEWS = [
  {
    id: 1,
    candidateName: 'Aarav Patel',
    jobRole: 'Senior Python Developer',
    totalScore: 92,
    passStatus: 'Passed',
    interviewDate: '2026-03-24',
    pdfReportUrl: '',
  },
  {
    id: 2,
    candidateName: 'Nisha Kapoor',
    jobRole: 'Full Stack Engineer',
    totalScore: 78,
    passStatus: 'Passed',
    interviewDate: '2026-03-23',
    pdfReportUrl: '',
  },
  {
    id: 3,
    candidateName: 'Meera Joshi',
    jobRole: 'DevOps Engineer',
    totalScore: 65,
    passStatus: 'Voicemail',
    interviewDate: '2026-03-22',
    pdfReportUrl: '',
  },
  {
    id: 4,
    candidateName: 'Rajesh Kumar',
    jobRole: 'React Frontend Lead',
    totalScore: 88,
    passStatus: 'Passed',
    interviewDate: '2026-03-21',
    pdfReportUrl: '',
  },
  {
    id: 5,
    candidateName: 'Priya Sharma',
    jobRole: 'AI/ML Engineer',
    totalScore: 45,
    passStatus: 'Failed',
    interviewDate: '2026-03-20',
    pdfReportUrl: '',
  },
  {
    id: 6,
    candidateName: 'Vikram Singh',
    jobRole: 'Cloud Architect',
    totalScore: 83,
    passStatus: 'Passed',
    interviewDate: '2026-03-19',
    pdfReportUrl: '',
  },
];

const PROCESSING_PHASES = [
  { msg: 'Initializing Aisha AI Voice Engine...', duration: 30 },
  { msg: 'Dialing Candidate\'s Phone Number...', duration: 35 },
  { msg: 'Conducting Live Technical Interview...', duration: 120 },
  { msg: 'Analyzing Logic & Communication Skills...', duration: 40 },
  { msg: 'Generating AI Scorecard...', duration: 30 },
  { msg: 'Cross-referencing Job Description...', duration: 25 },
  { msg: 'Calibrating Match Score Algorithm...', duration: 20 },
  { msg: 'Finalizing PDF Report...', duration: 30 },
];

function getScoreColor(score) {
  const numericScore = Number(score);
  if (!Number.isFinite(numericScore)) return 'yellow';
  if (numericScore >= 80) return 'green';
  if (numericScore >= 60) return 'yellow';
  return 'red';
}

function normalizePassStatus(status) {
  if (status === 'Passed' || status === 'Voicemail' || status === 'Failed') {
    return status;
  }
  return 'Voicemail';
}

function getInitials(name) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('');
}

function formatDate(dateStr) {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

function formatTimer(seconds) {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`;
}

function ScoreRing({ score }) {
  const numericScore = Number(score);
  const isNumeric = Number.isFinite(numericScore);
  const safeScore = isNumeric ? Math.max(0, Math.min(100, numericScore)) : 0;
  const radius = 21;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (safeScore / 100) * circumference;
  const color = getScoreColor(safeScore);
  const displayValue = isNumeric ? `${Math.round(safeScore)}%` : '--';

  return (
    <div className="aip__score-ring">
      <svg viewBox="0 0 52 52">
        <circle className="aip__score-ring-bg" cx="26" cy="26" r={radius} />
        <circle
          className={`aip__score-ring-fg aip__score-ring-fg--${color}`}
          cx="26"
          cy="26"
          r={radius}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      <span className="aip__score-pct">{displayValue}</span>
    </div>
  );
}

function StatusBadge({ status }) {
  const cls =
    status === 'Passed' ? 'passed' :
      status === 'Voicemail' || status === 'Calling...' ? 'voicemail' : 'failed';
  const pulseColor =
    status === 'Passed' ? 'green' :
      status === 'Voicemail' || status === 'Calling...' ? 'yellow' : 'red';

  return (
    <span className={`aip__badge aip__badge--${cls}`}>
      <span className={`aip__pulse aip__pulse--${pulseColor}`} />
      {status}
    </span>
  );
}

function StatCard({ delay, label, value, valueClass, sub }) {
  return (
    <motion.div
      className="aip__stat bg-themeSurface text-themeText"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
    >
      <div className="aip__stat-label">{label}</div>
      <div className={`aip__stat-value ${valueClass}`}>{value}</div>
      <div className="aip__stat-sub">{sub}</div>
    </motion.div>
  );
}

function InterviewCard({ interview, index, onOpenPdf, cardVariants }) {
  return (
    <motion.div
      className="aip__card bg-themeSurface text-themeText"
      key={interview.id}
      custom={index}
      initial="hidden"
      animate="visible"
      variants={cardVariants}
    >
      <div className="aip__card-info">
        <div className="aip__card-avatar bg-themeAccent text-themeBg">{getInitials(interview.candidateName)}</div>
        <div>
          <div className="aip__card-name">{interview.candidateName}</div>
          <div className="aip__card-meta">
            <span>{interview.jobRole}</span>
            <span>·</span>
            <span>{formatDate(interview.interviewDate)}</span>
          </div>
        </div>
      </div>

      <div className="aip__score">
        <ScoreRing score={interview.totalScore} />
      </div>

      <StatusBadge status={interview.passStatus} />

      <div className="aip__card-actions">
        <button
          className="aip__pdf-btn"
          type="button"
          title="View AI Report"
          onClick={() => onOpenPdf(interview)}
        >
          📄
        </button>
      </div>
    </motion.div>
  );
}

function ProcessingOverlay({ procElapsed, procPhaseIndex, candidateName, jobRole }) {
  return (
    <motion.div
      className="aip__processing"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="aip__orb-container">
        <div className="aip__orb">🧠</div>
        <div className="aip__ring aip__ring--1" />
        <div className="aip__ring aip__ring--2" />
        <div className="aip__ring aip__ring--3" />
      </div>

      <div className="aip__soundwave">
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
          <div
            key={i}
            className="aip__soundwave-bar"
            style={{ animationDelay: `${i * 0.12}s` }}
          />
        ))}
      </div>

      <div className="aip__proc-info">
        <div className="aip__proc-title">AI Aisha is Live</div>
        <div className="aip__proc-candidate">
          Interviewing <span>{candidateName || 'Candidate'}</span> for <span>{jobRole || 'the role'}</span>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            className="aip__proc-status"
            key={procPhaseIndex}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.4 }}
          >
            {PROCESSING_PHASES[procPhaseIndex].msg}
          </motion.div>
        </AnimatePresence>

        <div className="aip__proc-timer">
          <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 6v6l4 2" />
          </svg>
          Elapsed: {formatTimer(procElapsed)}
        </div>
      </div>

      <div className="aip__proc-track">
        <div
          className="aip__proc-track-fill"
          style={{ width: `${Math.min((procPhaseIndex / PROCESSING_PHASES.length) * 100 + 12, 95)}%` }}
        />
      </div>

      <div className="aip__proc-phases">
        {PROCESSING_PHASES.map((_, i) => (
          <div
            key={i}
            className={`aip__proc-dot ${i === procPhaseIndex ? 'aip__proc-dot--active' : i < procPhaseIndex ? 'aip__proc-dot--done' : ''}`}
          />
        ))}
      </div>
    </motion.div>
  );
}

function PdfViewerModal({ pdfViewer, modalVariants, onClose }) {
  return (
    <motion.div
      className="aip__pdf-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="aip__pdf-modal bg-themeSurface text-themeText"
        variants={modalVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="aip__pdf-header">
          <div>
            <h3>📄 AI Interview Report</h3>
            <span>{pdfViewer.candidateName} · {pdfViewer.jobRole}</span>
          </div>
          <button className="aip__modal-close" type="button" onClick={onClose}>
            <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="aip__pdf-body">
          {pdfViewer.pdfReportUrl ? (
            <iframe src={pdfViewer.pdfReportUrl} title="PDF Report" />
          ) : (
            <div className="aip__pdf-empty">
              <span className="aip__pdf-empty-icon">📋</span>
              <p>PDF report will be available once generated by AI Aisha.</p>
              <p className="aip__pdf-empty-meta">
                Score: {pdfViewer.totalScore}% · Status: {pdfViewer.passStatus}
              </p>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function AIInterviewsPortal() {
  const location = useLocation();
  const routerCandidate = location.state?.candidate || null;

  const [interviews, setInterviews] = useState(MOCK_INTERVIEWS);
  const [modalOpen, setModalOpen] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [pdfViewer, setPdfViewer] = useState(null);
  const [showAutofillBanner, setShowAutofillBanner] = useState(!!routerCandidate);
  const [formError, setFormError] = useState('');
  const [portalMessage, setPortalMessage] = useState('');

  const [formData, setFormData] = useState({
    candidateName: routerCandidate?.['Candidate Name'] || routerCandidate?.name || '',
    phoneNumber: '',
    jobRole: routerCandidate?.['Job Role'] || routerCandidate?.role || '',
    experienceLevel: '',
  });

  const procTimerRef = useRef(null);
  const procPhaseTimerRef = useRef(null);

  const [procPhaseIndex, setProcPhaseIndex] = useState(0);
  const [procElapsed, setProcElapsed] = useState(0);

  const clearProcessingTimers = useCallback(() => {
    if (procTimerRef.current) {
      clearInterval(procTimerRef.current);
      procTimerRef.current = null;
    }
    if (procPhaseTimerRef.current) {
      clearTimeout(procPhaseTimerRef.current);
      procPhaseTimerRef.current = null;
    }
  }, []);

  const advancePhase = useCallback((phaseIndex) => {
    const duration = PROCESSING_PHASES[phaseIndex]?.duration ?? 30;
    procPhaseTimerRef.current = setTimeout(() => {
      setProcPhaseIndex((prev) => {
        const next = (prev + 1) % PROCESSING_PHASES.length;
        advancePhase(next);
        return next;
      });
    }, duration * 1000);
  }, []);

  useEffect(() => {
    if (routerCandidate) {
      setModalOpen(true);
    }
  }, [routerCandidate]);

  useEffect(() => {
    if (!processing) {
      clearProcessingTimers();
      return;
    }

    setProcElapsed(0);
    setProcPhaseIndex(0);

    procTimerRef.current = setInterval(() => {
      setProcElapsed((prev) => prev + 1);
    }, 1000);

    advancePhase(0);

    return () => {
      clearProcessingTimers();
    };
  }, [processing, advancePhase, clearProcessingTimers]);

  useEffect(() => {
    if (!portalMessage) return undefined;

    const timeoutId = setTimeout(() => {
      setPortalMessage('');
    }, 4500);

    return () => clearTimeout(timeoutId);
  }, [portalMessage]);

  const totalInterviews = interviews.length;
  const avgScore = totalInterviews
    ? Math.round(
      interviews.reduce((sum, interview) => {
        const numericScore = Number(interview.totalScore);
        return sum + (Number.isFinite(numericScore) ? numericScore : 0);
      }, 0) / totalInterviews
    )
    : 0;
  const passRate = totalInterviews
    ? Math.round((interviews.filter((interview) => interview.passStatus === 'Passed').length / totalInterviews) * 100)
    : 0;
  const pendingCount = interviews.filter(
    (interview) => interview.passStatus === 'Voicemail' || interview.passStatus === 'Calling...'
  ).length;

  const handleFormChange = (event) => {
    const { name, value } = event.target;
    setFormError('');
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const resetForm = useCallback(() => {
    setFormData({
      candidateName: '',
      phoneNumber: '',
      jobRole: '',
      experienceLevel: '',
    });
    setFormError('');
  }, []);

  const handleInitiateCall = async (e) => {
    e.preventDefault();

    const payload = {
      candidateName: formData.candidateName.trim(),
      phoneNumber: formData.phoneNumber.trim(),
      jobRole: formData.jobRole.trim(),
      experienceLevel: formData.experienceLevel,
    };

    if (!payload.candidateName || !payload.phoneNumber || !payload.jobRole || !payload.experienceLevel) {
      setFormError('Candidate name, phone number, job role, and experience level are required.');
      return;
    }

    setIsLoading(true);
    setFormError('');
    setPortalMessage('');

    try {
      console.log('Sending data to n8n...', formData);

      const response = await fetch('/api-n8n/webhook/calling', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          'Candidate Name': formData.candidateName,
          'Phone Number': formData.phoneNumber,
          'Job Role': formData.jobRole,
          Experience: formData.experienceLevel,
        }),
      });

      if (!response.ok) {
        throw new Error(`n8n Webhook failed with status: ${response.status}`);
      }

      const n8nResponse = await response.json();
      console.log('n8n AI Response:', n8nResponse);

      const newInterviewCard = {
        id: Date.now(),
        candidateName: formData.candidateName,
        jobRole: formData.jobRole,
        totalScore: n8nResponse.score || '--',
        passStatus: n8nResponse.status || 'Calling...',
        interviewDate: new Date().toISOString().split('T')[0],
        pdfReportUrl: n8nResponse.pdfUrl || '',
      };

      setInterviews((prevInterviews) => [newInterviewCard, ...prevInterviews]);

      setModalOpen(false);
      setPortalMessage(`AI interview initiated successfully for ${payload.candidateName}.`);
      resetForm();
      alert('AI Aisha is calling the candidate now! 📞');
    } catch (error) {
      console.error('Webhook Error:', error);
      const message = error?.message || 'Error: Could not reach the AI Agent. Please check your n8n webhook.';
      setFormError(message);
      setPortalMessage(message);
      setModalOpen(true);
      alert('Error: Could not reach the AI Agent. Please check your n8n webhook.');
    } finally {
      setIsLoading(false);
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (index) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: index * 0.07,
        duration: 0.4,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    }),
  };

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 16 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] },
    },
    exit: { opacity: 0, scale: 0.96, y: 10, transition: { duration: 0.2 } },
  };

  const isAutoFilled = !!routerCandidate;
  const canSubmit =
    formData.candidateName.trim() &&
    formData.phoneNumber.trim() &&
    formData.jobRole.trim() &&
    formData.experienceLevel &&
    !isLoading;

  return (
    <div className="aip-wrapper bg-themeBg text-themeText">
      <DashboardLayout
        breadcrumb={(
          <>
            Dashboard <span className="aip__breadcrumb-sep">/</span> HR <span className="aip__breadcrumb-sep">/</span>{' '}
            <span className="aip__breadcrumb-current">AI Interviews</span>
          </>
        )}
      >
        <div className="aip">
          {showAutofillBanner && routerCandidate && (
            <motion.div
              className="aip__autofill-banner bg-themeSurface text-themeText"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              ✨ Candidate <strong>{routerCandidate['Candidate Name'] || routerCandidate.name}</strong> has been pre-loaded from the AI Recruitment Engine. The setup modal is open.
              <button
                className="aip__autofill-dismiss"
                type="button"
                onClick={() => setShowAutofillBanner(false)}
              >
                Dismiss
              </button>
            </motion.div>
          )}

          {portalMessage && (
            <motion.div
              className="aip__notice bg-themeSurface text-themeText"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
            >
              {portalMessage}
            </motion.div>
          )}

          <div className="aip__header">
            <div className="aip__header-left">
              <h1>AI Interviews Portal</h1>
              <p>Deploy Aisha AI Voice Agent for live technical interviews</p>
            </div>
            <button
              className="aip__cta bg-themeAccent text-themeBg"
              type="button"
              onClick={() => {
                setFormError('');
                setModalOpen(true);
              }}
              disabled={processing}
            >
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
              Schedule New AI Interview
            </button>
          </div>

          <div className="aip__stats">
            <StatCard
              delay={0.05}
              label="Total Interviews"
              value={totalInterviews}
              valueClass="aip__stat-value--accent"
              sub="All time completed"
            />
            <StatCard
              delay={0.12}
              label="Avg. Match Score"
              value={`${avgScore}%`}
              valueClass="aip__stat-value--green"
              sub="Across all candidates"
            />
            <StatCard
              delay={0.19}
              label="Pass Rate"
              value={`${passRate}%`}
              valueClass="aip__stat-value--accent"
              sub="Candidates cleared"
            />
            <StatCard
              delay={0.26}
              label="Pending / Voicemail"
              value={pendingCount}
              valueClass="aip__stat-value--amber"
              sub="Awaiting response"
            />
          </div>

          <h2 className="aip__section-title">
            <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            Interview Results
          </h2>

          <div className="aip__grid">
            {interviews.length === 0 ? (
              <div className="aip__empty bg-themeSurface text-themeText">
                <div className="aip__empty-icon">📋</div>
                <p>No interviews yet. Click "Schedule New AI Interview" to start.</p>
              </div>
            ) : (
              interviews.map((interview, index) => (
                <InterviewCard
                  key={interview.id}
                  interview={interview}
                  index={index}
                  onOpenPdf={setPdfViewer}
                  cardVariants={cardVariants}
                />
              ))
            )}
          </div>
        </div>

        <AnimatePresence>
          {modalOpen && (
            <motion.div
              className="aip__modal-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                if (!isLoading) {
                  setModalOpen(false);
                }
              }}
            >
              <motion.div
                className="aip__modal bg-themeSurface text-themeText"
                variants={modalVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="aip__modal-header">
                  <div>
                    <h2>🤖 AI Interview Setup</h2>
                    <p>Configure and deploy Aisha AI Voice Interviewer</p>
                  </div>
                  <button
                    className="aip__modal-close"
                    type="button"
                    onClick={() => setModalOpen(false)}
                    disabled={isLoading}
                  >
                    <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                <div className="aip__modal-body">
                  <div className="aip__field-row">
                    <div className={`aip__field ${isAutoFilled && formData.candidateName ? 'aip__field-autofilled' : ''}`}>
                      <label>
                        Candidate Name
                        {isAutoFilled && formData.candidateName && <span className="aip__autofill-tag">Auto-filled</span>}
                      </label>
                      <input
                        type="text"
                        name="candidateName"
                        placeholder="e.g. Aarav Patel"
                        value={formData.candidateName}
                        onChange={handleFormChange}
                      />
                    </div>
                    <div className={`aip__field ${isAutoFilled && formData.jobRole ? 'aip__field-autofilled' : ''}`}>
                      <label>
                        Job Role
                        {isAutoFilled && formData.jobRole && <span className="aip__autofill-tag">Auto-filled</span>}
                      </label>
                      <input
                        type="text"
                        name="jobRole"
                        placeholder="e.g. Senior Python Developer"
                        value={formData.jobRole}
                        onChange={handleFormChange}
                      />
                    </div>
                  </div>

                  <div className="aip__field-row">
                    <div className="aip__field">
                      <label>Phone Number</label>
                      <input
                        type="tel"
                        name="phoneNumber"
                        placeholder="+91 98765 43210"
                        value={formData.phoneNumber}
                        onChange={handleFormChange}
                      />
                    </div>
                    <div className="aip__field">
                      <label>Experience Level</label>
                      <select
                        name="experienceLevel"
                        value={formData.experienceLevel}
                        onChange={handleFormChange}
                      >
                        <option value="">Select experience level</option>
                        <option value="fresher">Fresher (0-1 yr)</option>
                        <option value="junior">Junior (1-3 yrs)</option>
                        <option value="mid">Mid-Level (3-5 yrs)</option>
                        <option value="senior">Senior (5-8 yrs)</option>
                        <option value="lead">Lead / Staff (8+ yrs)</option>
                      </select>
                    </div>
                  </div>

                  {formError && <div className="aip__error">{formError}</div>}

                  <button
                    className="aip__submit"
                    type="button"
                    disabled={!canSubmit}
                    onClick={handleInitiateCall}
                  >
                    {isLoading ? (
                      <>
                        <span className="aip__spinner" />
                        Deploying AI Interviewer...
                      </>
                    ) : (
                      <>
                        <span>⚡</span>
                        Deploy AI Interviewer
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {processing && (
            <ProcessingOverlay
              candidateName={formData.candidateName}
              jobRole={formData.jobRole}
              procElapsed={procElapsed}
              procPhaseIndex={procPhaseIndex}
            />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {pdfViewer && (
            <PdfViewerModal
              pdfViewer={pdfViewer}
              modalVariants={modalVariants}
              onClose={() => setPdfViewer(null)}
            />
          )}
        </AnimatePresence>
      </DashboardLayout>
    </div>
  );
}
