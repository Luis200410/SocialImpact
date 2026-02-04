import styles from './Methodology.module.css';

const methods = [
    {
        icon: '📚', // Replace with proper icon later if needed
        title: '1. Learning Lab',
        description: 'Ecosistema de aprendizaje intensivo para adquirir nuevas competencias y metodologías ágiles.',
        tags: ['Micro-credenciales verificables', 'Contenido multimedia adaptable', 'Learning experience flows']
    },
    {
        icon: '🤝',
        title: '2. Mentoría',
        description: 'Acompañamiento personalizado para nutrir tu perfil hacia el impacto social.',
        tags: ['Sesiones 1 a 1 programadas', 'Red de mentores globales', 'Feedback en tiempo real']
    },
    {
        icon: '💡',
        title: '3. Co-Lab',
        description: 'Laboratorio de colaboración para aplicar lo aprendido en proyectos reales con ONGs y empresas.',
        tags: ['Proyectos multidisciplinarios', 'Networking de alto nivel', 'Incubación de soluciones']
    }
];

export const Methodology = () => {
    return (
        <section className={styles.section} id="methodology">
            <div className={`container ${styles.container}`}>
                <div className={styles.header}>
                    <h2 className={styles.heading}>Metodología de Impacto</h2>
                    <p className={styles.subheading}>Un ciclo integral diseñado para potenciar el talento humano en cada experiencia.</p>
                </div>

                <div className={styles.grid}>
                    {methods.map((item, index) => (
                        <div key={index} className={styles.card}>
                            <div className={styles.iconBox}>{item.icon}</div>
                            <h3 className={styles.cardTitle}>{item.title}</h3>
                            <p className={styles.cardDesc}>{item.description}</p>
                            <ul className={styles.tags}>
                                {item.tags.map((tag, i) => (
                                    <li key={i}>• {tag}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
