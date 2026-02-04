import { Button } from '../ui/Button';
import styles from './FeatureSplit.module.css';

export const FeatureSplit = () => {
    return (
        <section className={styles.section}>
            <div className={`container ${styles.container}`}>
                <div className={styles.imageWrapper}>
                    <div className={styles.mockup}>
                        {/* Placeholder for the dashboard screenshot */}
                        <div className={styles.mockupScreen}></div>
                    </div>
                </div>
                <div className={styles.content}>
                    <h2 className={styles.title}>
                        Evidence as a Service <br />
                        <span className={styles.highlight}>Para Gobiernos y ONGs</span>
                    </h2>
                    <p className={styles.description}>
                        Nuestra suite facilita el reporte a las organizaciones hacia sus
                        financiadores. Mide el impacto real con métricas verificadas y
                        transforma en reportes visuales en tableros de impacto
                        dinámicos.
                    </p>
                    <ul className={styles.list}>
                        <li>
                            <span className={styles.check}>🟠</span>
                            <strong>Monitoreo en Tiempo Real:</strong> Evaluación personalizada para cada proyecto regional.
                        </li>
                        <li>
                            <span className={styles.check}>🟠</span>
                            <strong>Verificación Blockchain:</strong> Evidencias inmutables de cumplimiento de hitos.
                        </li>
                        <li>
                            <span className={styles.check}>🟠</span>
                            <strong>Reporting Automatizado:</strong> Generación de informes de impacto (GRI, IR, SASB).
                        </li>
                    </ul>
                    <Button className={styles.cta}>Conoce a un consultor</Button>
                </div>
            </div>
        </section>
    );
};
