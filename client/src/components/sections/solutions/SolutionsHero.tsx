import { Button } from '../../ui/Button';
import styles from './SolutionsHero.module.css';

export const SolutionsHero = () => {
    return (
        <section className={styles.hero}>
            <div className={`container ${styles.container}`}>
                <div className={styles.content}>
                    <div className={styles.badge}>★ NUEVA PLATAFORMA 2.0</div>
                    <h1 className={styles.title}>
                        Ecosistema Integral de <br />
                        <span className={styles.highlight}>Innovación Social</span> y Talento
                    </h1>
                    <p className={styles.description}>
                        Plataforma SaaS para innovación social y desarrollo de talento de alto impacto.
                        Gestiona, mide y visibiliza el impacto real de tus proyectos con métricas verificables y tecnología blockchain.
                    </p>
                    <div className={styles.actions}>
                        <Button size="lg">Únete como Profesional</Button>
                        <Button variant="outline" size="lg" className={styles.demoBtn}>
                            <span className={styles.playIcon}>▶</span> Ver Demo
                        </Button>
                    </div>
                </div>
                <div className={styles.imageWrapper}>
                    <div className={styles.dashboardMockup}>
                        {/* Abstract representation of the dashboard from the image */}
                        <div className={styles.mockupHeader}></div>
                        <div className={styles.mockupContent}>
                            <div className={styles.graph}></div>
                            <div className={styles.statsRow}></div>
                        </div>
                    </div>
                    {/* Background decoration */}
                    <div className={styles.backdrop}></div>
                </div>
            </div>
        </section>
    );
};
