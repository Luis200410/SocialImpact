import styles from './DataTraceability.module.css';

export const DataTraceability = () => {
    return (
        <section className={styles.section}>
            <div className={`container ${styles.container}`}>
                <div className={styles.content}>
                    <h2 className={styles.title}>Data & Traceability</h2>
                    <p className={styles.description}>
                        Nuestra infraestructura blockchain garantiza que cada acción de impacto sea real, única y verificable. Eliminamos la incertidumbre en la inversión social.
                    </p>

                    <div className={styles.features}>
                        <div className={styles.feature}>
                            <div className={styles.icon}>📊</div>
                            <div className={styles.text}>
                                <h4>Legajos Inmutables</h4>
                                <p>Registro histórico imposible de alterar o borrar.</p>
                            </div>
                        </div>
                        <div className={styles.feature}>
                            <div className={styles.icon}>⚡</div>
                            <div className={styles.text}>
                                <h4>Impact Analytics Dashboard</h4>
                                <p>Visualización en tiempo real del ROI social y económico.</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className={styles.visualWrapper}>
                    <div className={styles.mockup}>
                        <div className={styles.mockupInner}>
                            <div className={styles.traceIcon}>⟁</div>
                            <div className={styles.traceLabel}>TRACEABILITY DATA</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
