import { useState } from 'react';
import DashboardLayout from './DashboardLayout';
import './SettingsDashboard.css';

/* ── Mock Data ── */
const apiKeys = [
    { label: 'Gemini Pro API Key', key: 'AIzaSy••••••••••••••••••X4qRmk', verified: true },
    { label: 'Claude 3.5 Sonnet API Key', key: 'sk-ant-••••••••••••••••••aPm9w', verified: true },
    { label: 'Apify Token', key: 'apify_api_••••••••••••••Vnq8', verified: false },
];

const botTokens = [
    { label: 'WhatsApp Business API Token', key: 'EAADZBs••••••••••••••••bZCq', verified: true },
    { label: 'Telegram Bot Token', key: '7102938••:AAH••••••••••••UxY', verified: true },
];

const webhooks = [
    { name: 'HR Leave Approval', url: 'https://n8n.corenexa.io/webhook/hr-leave-approval', active: true },
    { name: 'Invoice Sync (Airtable)', url: 'https://n8n.corenexa.io/webhook/invoice-airtable', active: true },
    { name: 'Lead Scraping Trigger', url: 'https://n8n.corenexa.io/webhook/apify-lead-scrape', active: true },
    { name: 'WhatsApp Auto-Reply', url: 'https://n8n.corenexa.io/webhook/wa-auto-reply', active: true },
    { name: 'Telegram Broadcast', url: 'https://n8n.corenexa.io/webhook/tg-broadcast', active: false },
    { name: 'Daily Finance Report', url: 'https://n8n.corenexa.io/webhook/daily-finance', active: true },
    { name: 'Onboarding Workflow', url: 'https://n8n.corenexa.io/webhook/onboarding-flow', active: true },
];

const tabs = [
    { id: 'api', label: 'API & AI Config', icon: '🧠' },
    { id: 'bots', label: 'Bot & Messaging', icon: '📱' },
    { id: 'webhooks', label: 'n8n Webhooks', icon: '⚡' },
    { id: 'workspace', label: 'Workspace & Billing', icon: '🏢' },
];

export default function SettingsDashboard() {
    const [activeTab, setActiveTab] = useState('api');
    const [apiState, setApiState] = useState(apiKeys.map((k) => ({ ...k })));
    const [botState, setBotState] = useState(botTokens.map((t) => ({ ...t })));
    const [webhookState, setWebhookState] = useState(webhooks.map((w) => ({ ...w })));
    const [autoReply, setAutoReply] = useState(true);
    const [copiedIdx, setCopiedIdx] = useState(null);
    const [testing, setTesting] = useState(null);
    const [company, setCompany] = useState('CoreNexa Inc.');
    const [adminEmail, setAdminEmail] = useState('admin@corenexa.io');

    const handleCopy = (text, idx) => {
        navigator.clipboard.writeText(text);
        setCopiedIdx(idx);
        setTimeout(() => setCopiedIdx(null), 2000);
    };

    const handleTest = (idx, type) => {
        setTesting(`${type}-${idx}`);
        setTimeout(() => {
            if (type === 'api') {
                setApiState((prev) => prev.map((k, i) => (i === idx ? { ...k, verified: true } : k)));
            } else {
                setBotState((prev) => prev.map((t, i) => (i === idx ? { ...t, verified: true } : t)));
            }
            setTesting(null);
        }, 1500);
    };

    const toggleWebhook = (idx) => {
        setWebhookState((prev) => prev.map((w, i) => (i === idx ? { ...w, active: !w.active } : w)));
    };

    return (
        <DashboardLayout
            breadcrumb={<>Dashboard <span style={{ color: 'var(--color-muted)', margin: '0 0.35rem' }}>/</span> <span>Settings &amp; Configuration</span></>}
        >
            <div className="stg">
                {/* Tab Nav */}
                <div className="stg__tabs">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            className={`stg__tab ${activeTab === tab.id ? 'active' : ''}`}
                            onClick={() => setActiveTab(tab.id)}
                        >
                            <span className="stg__tab-icon">{tab.icon}</span>
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* ── API & AI Configuration ── */}
                {activeTab === 'api' && (
                    <div className="stg__section">
                        <div className="stg__section-header">
                            <div>
                                <h3 className="stg__section-title">API & AI Configuration</h3>
                                <p className="stg__section-subtitle">Manage your AI provider keys securely</p>
                            </div>
                            <div className="stg__section-badge">
                                <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                </svg>
                                AES-256 Encrypted
                            </div>
                        </div>

                        <div className="stg__fields">
                            {apiState.map((key, i) => (
                                <div key={i} className="stg__field-row">
                                    <div className="stg__field-label">{key.label}</div>
                                    <div className="stg__field-input-wrap">
                                        <input
                                            type="password"
                                            className="stg__field-input"
                                            value={key.key}
                                            readOnly
                                        />
                                        <button className="stg__field-copy" onClick={() => handleCopy(key.key, `api-${i}`)} title="Copy">
                                            {copiedIdx === `api-${i}` ? (
                                                <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="#22C55E" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                                            ) : (
                                                <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                                            )}
                                        </button>
                                    </div>
                                    <div className="stg__field-actions">
                                        {key.verified ? (
                                            <span className="stg__badge stg__badge--verified">
                                                <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                                                Verified
                                            </span>
                                        ) : (
                                            <span className="stg__badge stg__badge--pending">Not Verified</span>
                                        )}
                                        <button
                                            className="btn btn-outline stg__test-btn"
                                            onClick={() => handleTest(i, 'api')}
                                            disabled={testing === `api-${i}`}
                                        >
                                            {testing === `api-${i}` ? (
                                                <><span className="stg__spinner" /> Testing...</>
                                            ) : (
                                                'Test Connection'
                                            )}
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* ── Bot & Messaging ── */}
                {activeTab === 'bots' && (
                    <div className="stg__section">
                        <div className="stg__section-header">
                            <div>
                                <h3 className="stg__section-title">Bot & Messaging Setup</h3>
                                <p className="stg__section-subtitle">Configure your messaging agent tokens</p>
                            </div>
                        </div>

                        <div className="stg__fields">
                            {botState.map((token, i) => (
                                <div key={i} className="stg__field-row">
                                    <div className="stg__field-label">{token.label}</div>
                                    <div className="stg__field-input-wrap">
                                        <input
                                            type="password"
                                            className="stg__field-input"
                                            value={token.key}
                                            readOnly
                                        />
                                        <button className="stg__field-copy" onClick={() => handleCopy(token.key, `bot-${i}`)} title="Copy">
                                            {copiedIdx === `bot-${i}` ? (
                                                <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="#22C55E" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                                            ) : (
                                                <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                                            )}
                                        </button>
                                    </div>
                                    <div className="stg__field-actions">
                                        {token.verified ? (
                                            <span className="stg__badge stg__badge--verified">
                                                <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                                                Connected
                                            </span>
                                        ) : (
                                            <span className="stg__badge stg__badge--pending">Disconnected</span>
                                        )}
                                        <button
                                            className="btn btn-outline stg__test-btn"
                                            onClick={() => handleTest(i, 'bot')}
                                            disabled={testing === `bot-${i}`}
                                        >
                                            {testing === `bot-${i}` ? (
                                                <><span className="stg__spinner" /> Testing...</>
                                            ) : (
                                                'Test Connection'
                                            )}
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Auto-reply toggle */}
                        <div className="stg__toggle-section">
                            <div className="stg__toggle-info">
                                <div className="stg__toggle-label">Enable Auto-Reply across all channels</div>
                                <div className="stg__toggle-desc">AI agents will automatically respond to incoming messages on WhatsApp and Telegram</div>
                            </div>
                            <label className="stg__toggle">
                                <input type="checkbox" checked={autoReply} onChange={() => setAutoReply(!autoReply)} />
                                <span className="stg__toggle-slider" />
                            </label>
                        </div>
                    </div>
                )}

                {/* ── n8n Webhook Management ── */}
                {activeTab === 'webhooks' && (
                    <div className="stg__section">
                        <div className="stg__section-header">
                            <div>
                                <h3 className="stg__section-title">n8n Webhook Management</h3>
                                <p className="stg__section-subtitle">Manage active workflow webhooks</p>
                            </div>
                            <button className="btn btn-primary" style={{ padding: '0.45rem 0.9rem', fontSize: '0.78rem' }}>
                                + Add Webhook
                            </button>
                        </div>

                        <div className="stg__webhook-table-wrap">
                            <table className="stg__webhook-table">
                                <thead>
                                    <tr>
                                        <th>Workflow Name</th>
                                        <th>Webhook URL</th>
                                        <th>Status</th>
                                        <th>Toggle</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {webhookState.map((wh, i) => (
                                        <tr key={i} className={wh.active ? '' : 'inactive'}>
                                            <td>
                                                <div className="stg__wh-name">
                                                    <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                                                    </svg>
                                                    {wh.name}
                                                </div>
                                            </td>
                                            <td>
                                                <div className="stg__wh-url-wrap">
                                                    <input
                                                        type="text"
                                                        className="stg__wh-url"
                                                        value={wh.url}
                                                        readOnly
                                                        style={{ filter: 'blur(3px)' }}
                                                        onFocus={(e) => { e.target.style.filter = 'none'; }}
                                                        onBlur={(e) => { e.target.style.filter = 'blur(3px)'; }}
                                                    />
                                                    <button className="stg__field-copy" onClick={() => handleCopy(wh.url, `wh-${i}`)} title="Copy URL">
                                                        {copiedIdx === `wh-${i}` ? (
                                                            <svg width="13" height="13" fill="none" viewBox="0 0 24 24" stroke="#22C55E" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                                                        ) : (
                                                            <svg width="13" height="13" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                                                        )}
                                                    </button>
                                                </div>
                                            </td>
                                            <td>
                                                <span className={`stg__badge ${wh.active ? 'stg__badge--verified' : 'stg__badge--inactive'}`}>
                                                    {wh.active ? 'Active' : 'Inactive'}
                                                </span>
                                            </td>
                                            <td>
                                                <label className="stg__toggle">
                                                    <input type="checkbox" checked={wh.active} onChange={() => toggleWebhook(i)} />
                                                    <span className="stg__toggle-slider" />
                                                </label>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* ── Workspace & Billing ── */}
                {activeTab === 'workspace' && (
                    <div className="stg__section">
                        <div className="stg__section-header">
                            <div>
                                <h3 className="stg__section-title">Workspace & Billing</h3>
                                <p className="stg__section-subtitle">Manage your organization settings</p>
                            </div>
                        </div>

                        <div className="stg__workspace-fields">
                            <div className="stg__ws-field">
                                <label className="stg__ws-label">Company Name</label>
                                <input
                                    type="text"
                                    className="stg__ws-input"
                                    value={company}
                                    onChange={(e) => setCompany(e.target.value)}
                                />
                            </div>
                            <div className="stg__ws-field">
                                <label className="stg__ws-label">Admin Email</label>
                                <input
                                    type="email"
                                    className="stg__ws-input"
                                    value={adminEmail}
                                    onChange={(e) => setAdminEmail(e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Plan Card */}
                        <div className="stg__plan-card">
                            <div className="stg__plan-left">
                                <div className="stg__plan-icon">
                                    <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                                    </svg>
                                </div>
                                <div>
                                    <div className="stg__plan-name">Enterprise Automator</div>
                                    <div className="stg__plan-desc">Unlimited AI agents, priority support, custom workflows</div>
                                    <div className="stg__plan-features">
                                        <span>✓ Unlimited Workflows</span>
                                        <span>✓ All AI Agents</span>
                                        <span>✓ Priority Support</span>
                                        <span>✓ Custom Integrations</span>
                                    </div>
                                </div>
                            </div>
                            <div className="stg__plan-right">
                                <div className="stg__plan-price">$499<span>/mo</span></div>
                                <button className="btn btn-primary" style={{ padding: '0.55rem 1.25rem', fontSize: '0.82rem' }}>
                                    Upgrade Plan
                                </button>
                            </div>
                        </div>

                        <div className="stg__save-row">
                            <button className="btn btn-primary" style={{ padding: '0.6rem 2rem', fontSize: '0.85rem' }}>
                                Save Changes
                            </button>
                            <span className="stg__save-hint">Last saved 2 hours ago</span>
                        </div>
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
}
