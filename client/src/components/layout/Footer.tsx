import styles from './Footer.module.css';

export const Footer = () => {
    return (
        <footer className={styles.footer}>
            <div className={`container ${styles.footerContainer}`}>
                <div className={styles.column}>
                    <div className={styles.logo}>
                        <span className={styles.logoIcon}>⚡</span> ImpactHub
                    </div>
                    <p className={styles.description}>
                        Convierte tu talento en evidencia trazable y genera impacto positivo.
                    </p>
                    <div className={styles.socials}>
                        {/* Social Icons Placeholder */}
                        <span>IG</span>
                        <span>LI</span>
                        <span>TW</span>
                    </div>
                </div>

                <div className={styles.column}>
                    <h4>Empresa</h4>
                    <a href="/about">Sobre nosotros</a>
                    <a href="#">Carreras</a>
                    <a href="#">Blog</a>
                    <a href="#">Prensa</a>
                </div>

                <div className={styles.column}>
                    <h4>Recursos</h4>
                    <a href="#">Ayuda</a>
                    <a href="#">Tutoriales</a>
                    <a href="#">Webinars</a>
                    <a href="#">Documentación</a>
                </div>

                <div className={styles.column}>
                    <h4>Legal</h4>
                    <a href="#">Privacidad</a>
                    <a href="#">Términos</a>
                    <a href="#">Seguridad</a>
                </div>
            </div>
            <div className={styles.copyright}>
                © 2026 ImpactHub. Todos los derechos reservados.
            </div>
        </footer>
    );
};
