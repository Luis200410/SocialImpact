import { useState, useEffect } from 'react';
import { Button } from '../ui/Button';
import styles from './Header.module.css';

export const Header = () => {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`}>
            <div className={`container ${styles.headerContainer}`}>
                <div className={styles.logo}>
                    <span className={styles.logoIcon}>⚡</span> ImpactHub
                </div>

                <nav className={styles.nav}>
                    <a href="/" className={styles.navLink}>Inicio</a>
                    <a href="/about" className={styles.navLink}>Acerca de</a>
                    <a href="/solutions" className={styles.navLink}>Soluciones</a>
                    <a href="/pricing" className={styles.navLink}>Precios</a>
                </nav>

                <div className={styles.actions}>
                    <a href="/login" className={styles.loginLink}>Login</a>
                    <Button size="sm">Desde ahora</Button>
                </div>
            </div>
        </header>
    );
};
