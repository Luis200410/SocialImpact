import styles from './PricingHero.module.css';

export const PricingHero = () => {
    return (
        <section className={styles.hero}>
            <div className={`container ${styles.container}`}>
                <div className={styles.badge}>TARIFAS FLEXIBLES</div>
                <h1 className={styles.title}>
                    Elige el plan ideal para <br />
                    <span className={styles.highlight}>generar impacto real.</span>
                </h1>
                <p className={styles.description}>
                    Desde profesionales individuales hasta grandes instituciones, tenemos una solución diseñada para medir, certificar y escalar tu talento social.
                </p>
            </div>
        </section>
    );
};
