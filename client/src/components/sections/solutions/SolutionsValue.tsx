import styles from './SolutionsValue.module.css';

const solutions = [
    {
        title: 'Talent Impact Lab',
        desc: 'Acceso exclusivo a profesionales curados mediante IA y validación humana. Garantizamos que el talento entienda no solo de habilidades técnicas, sino de competencias necesarias para proyectos de alto impacto social.',
        icon: '🛡️',
        link: 'Construye tu equipo >'
    },
    {
        title: 'Learning Lab',
        desc: 'Programas de formación estructurada diseñados para cerrar la brecha de habilidades en el sector social. Metodologías ágiles aplicadas a retos reales para un entendimiento concreto e innovación efectiva.',
        icon: '📚',
        tag: 'POPULAR',
        link: 'Conoce los programas >'
    },
    {
        title: 'Co-Lab',
        desc: 'Ejecución de proyectos bajo un modelo colaborativo. Conectamos organizaciones, talento y financiadores en un entorno colaborativo donde la innovación es la norma. La colaboración radical como forma transparente.',
        icon: '🤝',
        link: 'Postula un reto >'
    }
];

export const SolutionsValue = () => {
    return (
        <section className={styles.section}>
            <div className={`container ${styles.container}`}>
                <div className={styles.header}>
                    <h2 className={styles.title}>Soluciones que Generan Valor</h2>
                    <p className={styles.subtitle}>Impulsamos el ecosistema social con tres pilares fundamentales diseñados para maximizar el ROI social.</p>
                </div>

                <div className={styles.grid}>
                    {solutions.map((sol, index) => (
                        <div key={index} className={styles.card}>
                            <div className={styles.cardHeader}>
                                <div className={styles.icon}>{sol.icon}</div>
                                {sol.tag && <span className={styles.tag}>{sol.tag}</span>}
                            </div>
                            <h3 className={styles.cardTitle}>{sol.title}</h3>
                            <p className={styles.cardDesc}>{sol.desc}</p>
                            <div className={styles.links}>
                                <span className={styles.linkText}>{sol.link}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
