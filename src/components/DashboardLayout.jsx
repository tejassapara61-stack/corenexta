import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth, DEPT_NAV_ACCESS } from '../context/AuthContext';
import UserProfileModal from './UserProfileModal';
import './DashboardLayout.css';

const navItems = [
    {
        label: 'Dashboard',
        path: '/dashboard',
        icon: (
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
        ),
    },
    {
        label: 'HR',
        path: '/dashboard/hr',
        icon: (
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
        ),
    },
    {
        label: 'Finance',
        path: '/dashboard/finance',
        icon: (
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
    },
    {
        label: 'Sales',
        path: '/dashboard/sales',
        icon: (
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
        ),
    },
    {
        label: 'Marketing',
        path: '/dashboard/marketing',
        icon: (
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
            </svg>
        ),
    },
    {
        label: 'CRM',
        path: '/dashboard/crm',
        icon: (
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
        ),
    },
    {
        label: 'Settings',
        path: '/dashboard/settings',
        icon: (
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
        ),
    },
    {
        label: 'Profile',
        path: '/dashboard/profile',
        icon: (
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
    },
];

export default function DashboardLayout({ children, breadcrumb }) {
    const location = useLocation();
    const navigate = useNavigate();
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [profileOpen, setProfileOpen] = useState(false);
    const { profile, userData, signOut } = useAuth();

    // Role-aware sidebar filtering
    const userRole = userData?.role || profile?.role || 'Employee';
    const userDept = userData?.department || profile?.department || '';

    let visibleNav;
    if (userRole === 'Management') {
        // Management sees ALL nav items
        visibleNav = navItems;
    } else {
        // Employee: Dashboard + their department + Settings + Profile
        const allowedLabels = DEPT_NAV_ACCESS[userDept] ?? ['Dashboard', 'Settings'];
        // Always include Profile for employees
        const fullAccess = [...new Set([...allowedLabels, 'Profile'])];
        visibleNav = navItems.filter((item) => fullAccess.includes(item.label));
    }

    async function handleSignOut() {
        await signOut();
        navigate('/login', { replace: true });
    }

    return (
        <div className={`dash ${sidebarCollapsed ? 'dash--collapsed' : ''}`}>
            {/* ── Sidebar ── */}
            <aside className="dash__sidebar">
                <div className="dash__sidebar-top">
                    <Link to="/" className="dash__logo">
                        <span className="dash__logo-icon">⬡</span>
                        {!sidebarCollapsed && <span className="dash__logo-text">CoreNexa</span>}
                    </Link>

                    <button
                        className="dash__collapse-btn"
                        onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                        aria-label="Toggle sidebar"
                    >
                        <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                            {sidebarCollapsed ? (
                                <path strokeLinecap="round" strokeLinejoin="round" d="M13 5l7 7-7 7M5 5l7 7-7 7" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
                            )}
                        </svg>
                    </button>
                </div>

                <nav className="dash__nav">
                    {visibleNav.map((item) => {
                        const isActive = location.pathname === item.path ||
                            (item.path !== '/dashboard' && location.pathname.startsWith(item.path));
                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={`dash__nav-item ${isActive ? 'active' : ''}`}
                                title={sidebarCollapsed ? item.label : undefined}
                            >
                                <span className="dash__nav-icon">{item.icon}</span>
                                {!sidebarCollapsed && <span className="dash__nav-label">{item.label}</span>}
                                {isActive && !sidebarCollapsed && <span className="dash__nav-indicator" />}
                            </Link>
                        );
                    })}
                </nav>

                <div className="dash__sidebar-bottom">
                    <div className="dash__user">
                        <div className="dash__user-avatar">{profile?.initials ?? '?'}</div>
                        {!sidebarCollapsed && (
                            <div className="dash__user-info">
                                <div className="dash__user-name">{profile?.full_name ?? 'Loading…'}</div>
                                <div className="dash__user-role">{profile?.role ?? ''}</div>
                            </div>
                        )}
                    </div>
                    <button
                        onClick={handleSignOut}
                        className="dash__logout"
                        title="Logout"
                    >
                        <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                        </svg>
                        {!sidebarCollapsed && <span>Logout</span>}
                    </button>
                </div>
            </aside>

            {/* ── Main ── */}
            <div className="dash__main">
                {/* Header */}
                <header className="dash__header">
                    <div className="dash__breadcrumb">
                        {breadcrumb || 'Dashboard'}
                    </div>

                    <div className="dash__header-actions">
                        {/* Search */}
                        <div className="dash__search">
                            <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                            <input type="text" placeholder="Search anything..." />
                        </div>

                        {/* Notification */}
                        <button className="dash__notif">
                            <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                            </svg>
                            <span className="dash__notif-badge">3</span>
                        </button>

                        {/* User mini — shows real name & dept badge */}
                        <div className="dash__header-user" onClick={() => setProfileOpen(true)} style={{ cursor: 'pointer' }}>
                            <div className="dash__header-avatar">{profile?.initials ?? '?'}</div>
                            {profile && (
                                <div className="dash__header-user-info">
                                    <span className="dash__header-user-name">{profile.full_name}</span>
                                    <span className="dash__header-dept-badge">{profile.department}</span>
                                </div>
                            )}
                        </div>
                    </div>
                </header>

                {/* Content */}
                <div className="dash__content">
                    {children}
                </div>
            </div>

            {/* Profile slide-over */}
            <UserProfileModal isOpen={profileOpen} onClose={() => setProfileOpen(false)} />
        </div>
    );
}
