import React from 'react';
import { DashboardSidebar } from './Sidebar';
import styles from './DashboardLayout.module.css';

interface DashboardLayoutProps {
    children: React.ReactNode;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
    return (
        <div className={styles.container}>
            <DashboardSidebar />
            <main className={styles.contentArea}>
                {/* Top Header */}
                <header className={styles.topHeader}>
                    <div className={styles.searchWrapper}>
                        <span className={styles.searchIcon}>🔍</span>
                        <input
                            type="text"
                            placeholder="Search projects, peers, or resources..."
                            className={styles.searchInput}
                        />
                    </div>

                    <div className={styles.headerRight}>
                        <div className={styles.roleToggle}>
                            <button className={styles.toggleActive}>Mentor</button>
                            <button className={styles.toggleInactive}>Mentee</button>
                        </div>
                        <div className={styles.iconButton}>🔔</div>
                        <div className={styles.iconButton}>💬</div>
                    </div>
                </header>

                <div className={styles.scrollableContent}>
                    {children}
                </div>
            </main>
        </div>
    );
};
