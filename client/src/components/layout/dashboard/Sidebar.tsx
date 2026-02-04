import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import styles from './Sidebar.module.css';

const navItems = [
    { name: 'Overview', icon: '⊞', path: '/dashboard' },
    { name: 'Learning Lab', icon: '🎓', path: '/dashboard/learning' },
    { name: 'My Projects', icon: '📂', path: '/dashboard/projects' },
    { name: 'Mentorships', icon: '👥', path: '/dashboard/mentorships' },
    { name: 'Wallet & Badges', icon: '🎖', path: '/dashboard/wallet' },
];

export const DashboardSidebar = () => {
    const location = useLocation();
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <aside
            className={`${styles.sidebar} ${isExpanded ? styles.expanded : styles.collapsed}`}
            onMouseEnter={() => setIsExpanded(true)}
            onMouseLeave={() => setIsExpanded(false)}
        >
            <div className={styles.logo}>
                <span className={styles.leafIcon}>🍃</span>
                {isExpanded && (
                    <div className={styles.brand}>
                        <span className={styles.brandName}>ImpactLab</span>
                        <span className={styles.brandSub}>Dashboard</span>
                    </div>
                )}
            </div>

            <nav className={styles.nav}>
                {navItems.map((item) => (
                    <Link
                        key={item.path}
                        to={item.path}
                        className={`${styles.navItem} ${location.pathname === item.path ? styles.active : ''}`}
                    >
                        <span className={styles.icon}>{item.icon}</span>
                        {isExpanded && <span className={styles.navText}>{item.name}</span>}
                    </Link>
                ))}
            </nav>

            <div className={styles.settingsGroup}>
                {isExpanded && <div className={styles.groupLabel}>SETTINGS</div>}
                <Link to="/dashboard/prefs" className={styles.navItem}>
                    <span className={styles.icon}>⚙</span>
                    {isExpanded && <span className={styles.navText}>Preferences</span>}
                </Link>
            </div>

            <Link to="/dashboard/profile" className={styles.userFooter}>
                <div className={styles.avatarSmall}></div>
                {isExpanded && (
                    <div className={styles.userInfo}>
                        <div className={styles.userName}>Alex Johnson</div>
                        <div className={styles.userRole}>Mentor Principal</div>
                    </div>
                )}
            </Link>
        </aside>
    );
};
