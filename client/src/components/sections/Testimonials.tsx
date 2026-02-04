import styles from './Testimonials.module.css';

const testimonials = [
    {
        quote: "ImpactLab ha revolucionado la forma en que medimos el éxito social.",
        author: "Andrea Liñan",
        role: "Directora de ONG",
        image: "" // Placeholder
    },
    {
        quote: "La trazabilidad de los datos nos permite tomar decisiones más ágiles.",
        author: "Carlos Ruiz",
        role: "Gestor de Proyectos",
        image: "" // Placeholder
    },
    {
        quote: "Una herramienta indispensable para ecosistemas de impacto.",
        author: "Jesús Blanco",
        role: "Fundador EdTech",
        image: "" // Placeholder
    }
];

export const Testimonials = () => {
    return (
        <section className={styles.section}>
            <div className={`container ${styles.container}`}>
                <h2 className={styles.heading}>Testimonios de Mentores</h2>
                <div className={styles.grid}>
                    {testimonials.map((t, index) => (
                        <div key={index} className={styles.card}>
                            <p className={styles.quote}>"{t.quote}"</p>
                            <div className={styles.authorRow}>
                                <div className={styles.avatar}></div>
                                <div className={styles.info}>
                                    <div className={styles.author}>{t.author}</div>
                                    <div className={styles.role}>{t.role}</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
