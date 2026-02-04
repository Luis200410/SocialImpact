import React from 'react';
import styles from './AuthLayout.module.css';

interface AuthLayoutProps {
    children: React.ReactNode;
    leftContent: React.ReactNode;
}

export const AuthLayout: React.FC<AuthLayoutProps> = ({ children, leftContent }) => {
    return (
        <div className={styles.container}>
            <aside className={styles.sidebar}>
                <div className={styles.logo}>
                    <span className={styles.logoIcon}>⚡</span> IMPACTLAB
                </div>
                <div className={styles.sidebarContent}>
                    {leftContent}
                </div>
                <div className={styles.sidebarFooter}>
                    <div className={styles.status}>
                        <span className={styles.statusDot}>●</span> NEURAL ENGINE ONLINE
                    </div>
                    <div className={styles.version}>V4.0.1 STABLE</div>
                </div>
            </aside>
            <main className={styles.main}>
                {children}
                <div className={styles.footerLinks}>
                    <a href="#">SOPORTE TÉCNICO</a>
                    <a href="#">PRIVACIDAD</a>
                    <a href="#">TÉRMINOS</a>
                </div>
            </main>
        </div>
    );
};
