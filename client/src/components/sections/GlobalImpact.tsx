import { Button } from '../ui/Button';
import styles from './GlobalImpact.module.css';

export const GlobalImpact = () => {
    return (
        <section className={styles.section}>
            <div className={`container ${styles.container}`}>
                <div className={styles.content}>
                    <h2 className={styles.title}>Impacto Global en Tiempo Real</h2>
                    <p className={styles.description}>
                        Visualiza los proyectos, fondos y resultados a nivel global. Conectando a los actores y sus desafíos más urgentes.
                    </p>
                </div>

                <div className={styles.mapContainer}>
                    {/* Placeholder for Map Image/Interactive */}
                    <div className={styles.mapVisual}>
                        <div className={styles.pin} style={{ top: '40%', left: '30%' }}></div>
                        <div className={styles.pin} style={{ top: '35%', left: '55%' }}></div>
                        <div className={styles.pin} style={{ top: '60%', left: '70%' }}></div>
                        {/* Center CTA on Map */}
                        <div className={styles.mapCta}>
                            <span className={styles.pinMain}>📍</span>
                            <div className={styles.ctaText}>Explora Mapa Interactivo</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
