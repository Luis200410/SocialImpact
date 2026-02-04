import styles from './Values.module.css';

const values = [
    {
        icon: '🛡️',
        title: 'Evidencia Trazable',
        desc: 'Creemos que el impacto real solo es posible cuando se puede medir, validar y trazar de principio a fin.'
    },
    {
        icon: '💡',
        title: 'Innovación Humana',
        desc: 'La tecnología es nuestra herramienta, pero el talento humano es el motor que impulsa cada cambio positivo en la sociedad.'
    },
    {
        icon: '👥',
        title: 'Colaboración Radical',
        desc: 'Ningún reto social se resuelve en solitario. Fomentamos ecosistemas donde todos los actores suman valor.'
    }
];

export const Values = () => {
    return (
        <section className={styles.section}>
            <div className={`container ${styles.container}`}>
                <div className={styles.header}>
                    <h2 className={styles.heading}>Valores que nos conectan</h2>
                    <div className={styles.underline}></div>
                </div>
                <div className={styles.grid}>
                    {values.map((v, i) => (
                        <div key={i} className={styles.card}>
                            <div className={styles.iconBox}>{v.icon}</div>
                            <h3 className={styles.cardTitle}>{v.title}</h3>
                            <p className={styles.cardDesc}>{v.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
