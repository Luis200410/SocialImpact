import styles from './History.module.css';

const milestones = [
    {
        year: '2020',
        title: 'Inicios',
        desc: 'Fundación en medio de la crisis global, buscando soluciones digitales para el impacto social.'
    },
    {
        year: '2022',
        title: 'Plataforma SaaS',
        desc: 'Lanzamiento de la plataforma de trazabilidad de evidencia con las primeras 50 ONGs aliadas.'
    },
    {
        year: 'Hoy',
        title: 'Liderazgo Regional',
        desc: 'Consolidados como el hub de talento e innovación para el impacto más grande de la región.'
    }
];

export const History = () => {
    return (
        <section className={styles.section}>
            <div className={`container ${styles.container}`}>
                <h2 className={styles.heading}>Nuestra Historia</h2>
                <p className={styles.subheading}>Un camino de crecimiento y compromiso constante.</p>

                <div className={styles.timeline}>
                    {/* Central Line */}
                    <div className={styles.line}></div>

                    {milestones.map((item, index) => (
                        <div key={index} className={`${styles.item} ${index % 2 === 0 ? styles.left : styles.right}`}>
                            <div className={styles.content}>
                                <div className={styles.year}>{item.year}</div>
                                <h3 className={styles.title}>{item.title}</h3>
                                <p className={styles.desc}>{item.desc}</p>
                            </div>
                            <div className={styles.dot}>
                                {index + 1}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
