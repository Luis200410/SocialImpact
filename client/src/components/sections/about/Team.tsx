import styles from './Team.module.css';

const team = [
    { name: 'Elena Valenzuela', role: 'CEO & Fundadora', image: '' },
    { name: 'Marcos Rivas', role: 'CTO', image: '' },
    { name: 'Isabel Costa', role: 'Directora de Impacto', image: '' },
    { name: 'Julián Mendes', role: 'Head de Producto', image: '' }
];

export const Team = () => {
    return (
        <section className={styles.section}>
            <div className={`container ${styles.container}`}>
                <h2 className={styles.heading}>Liderazgo con Propósito</h2>
                <p className={styles.subheading}>Un equipo diverso de expertos en tecnología, desarrollo social y gestión de talento.</p>

                <div className={styles.grid}>
                    {team.map((member, index) => (
                        <div key={index} className={styles.card}>
                            <div className={styles.avatar}>
                                {/* Image Placeholder */}
                            </div>
                            <h3 className={styles.name}>{member.name}</h3>
                            <p className={styles.role}>{member.role}</p>
                            <div className={styles.socials}>
                                <span>🌐</span>
                                <span>🔗</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
