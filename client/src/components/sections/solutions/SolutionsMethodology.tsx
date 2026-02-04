import styles from './SolutionsMethodology.module.css';

const steps = [
    {
        num: '1',
        title: 'Diagnóstico & Curaduría',
        desc: 'Identificamos las brechas críticas y seleccionamos talento listo para los desafíos específicos de la organización.'
    },
    {
        num: '2',
        title: 'Mentoría & Aceleración',
        desc: 'Acompañamiento experto para refinar habilidades y asegurar que la ejecución esté alineada con las mejores prácticas globales.'
    },
    {
        num: '3',
        title: 'Evidencia & Escalabilidad',
        desc: 'Registro inmutable de resultados y métricas de impacto que permiten escalar las soluciones de manera sistémica.'
    }
];

export const SolutionsMethodology = () => {
    return (
        <section className={styles.section} id="methodology">
            <div className={`container ${styles.container}`}>
                <h2 className={styles.heading}>Nuestra Metodología</h2>
                <p className={styles.subheading}>Un proceso circular diseñado para transformar el potencial humano en resultados sociales medibles.</p>

                <div className={styles.grid}>
                    {steps.map((step, i) => (
                        <div key={i} className={styles.step}>
                            <div className={styles.numBox}>{step.num}</div>
                            <h3 className={styles.title}>{step.title}</h3>
                            <p className={styles.desc}>{step.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
