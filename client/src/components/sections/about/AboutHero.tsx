import { Button } from '../../ui/Button';
import styles from './AboutHero.module.css';

export const AboutHero = () => {
    return (
        <section className={styles.hero}>
            <div className={`container ${styles.container}`}>
                <div className={styles.badge}>★ NUESTRA MISIÓN</div>
                <h1 className={styles.title}>
                    Empoderando el cambio social a través de la <br />
                    <span className={styles.highlight}>tecnología y la evidencia</span>
                </h1>
                <p className={styles.description}>
                    En ImpactHub, transformamos el potencial humano en resultados medibles.
                    Construimos puentes entre la innovación tecnológica y el impacto social sostenible.
                </p>
                <div className={styles.actions}>
                    <Button size="lg" className={styles.primaryBtn}>Conoce nuestra historia ∨</Button>
                    <Button variant="outline" size="lg" className={styles.secondaryBtn}>Ver el Impacto</Button>
                </div>
            </div>
        </section>
    );
};
