import { Button } from '../ui/Button';
import styles from './Hero.module.css';

export const Hero = () => {
    return (
        <section className={styles.hero}>
            <div className={`container ${styles.heroContainer}`}>
                <div className={styles.content}>
                    <div className={styles.label}> 👋 HECHO EN LATINOAMÉRICA </div>
                    <h1 className={styles.title}>
                        Convierte tu Talento en <span className={styles.highlight}>Evidencia Trazable</span>
                    </h1>
                    <p className={styles.description}>
                        Plataforma SaaS para innovación social y desarrollo de talento.
                        Gestiona, mide y visibiliza el impacto real en ecosistemas de aprendizaje continuo.
                    </p>
                    <div className={styles.actions}>
                        <Button size="lg">Desde ahora (Profesional) ⚡</Button>
                        <Button variant="ghost" size="lg" className={styles.demoBtn}>
                            <span className={styles.playIcon}>▶</span> Ver Demo
                        </Button>
                    </div>
                </div>
                <div className={styles.imageWrapper}>
                    <div className={styles.imagePlaceholder}>
                        {/* Replace with actual dashboard screenshot */}
                        <div className={styles.dashboardMockup}>
                            <div className={styles.mockupHeader}></div>
                            <div className={styles.mockupBody}>
                                <div className={styles.chart}></div>
                                <div className={styles.bars}></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
