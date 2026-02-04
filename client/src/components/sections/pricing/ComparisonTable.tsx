import styles from './ComparisonTable.module.css';

const features = [
    { category: 'FORMACIÓN' },
    { name: 'Acceso a Micro-cursos', comm: true, pro: true, inst: true },
    { name: 'Certificación de Impacto', comm: false, pro: true, inst: true },
    { name: 'Mentoría 1-a-1', comm: false, pro: true, inst: true },

    { category: 'PROYECTOS' },
    { name: 'Participación en Co-Labs', comm: false, pro: 'Prioritario', inst: 'Ilimitado' },
    { name: 'Gestión de Portafolio', comm: false, pro: true, inst: 'Avanzado' },

    { category: 'SOPORTE & ADMIN' },
    { name: 'Soporte al Usuario', comm: 'Email', pro: 'Prioritario', inst: 'SLA 24/7' },
    { name: 'Integración API', comm: false, pro: false, inst: true }
];

export const ComparisonTable = () => {
    const renderCell = (val: boolean | string | undefined) => {
        if (val === true) return <span className={styles.check}>✓</span>;
        if (val === false) return <span className={styles.dash}>—</span>;
        if (val === undefined) return null;
        return <span className={styles.textVal}>{val}</span>;
    };

    return (
        <section className={styles.section}>
            <div className={`container ${styles.container}`}>
                <h2 className={styles.heading}>Compara todas las funcionalidades</h2>

                <div className={styles.tableWrapper}>
                    <table className={styles.table}>
                        <thead>
                            <tr>
                                <th>CATEGORÍA / FEATURE</th>
                                <th>COMUNIDAD</th>
                                <th className={styles.highlight}>PROFESIONAL</th>
                                <th>INSTITUCIONAL</th>
                            </tr>
                        </thead>
                        <tbody>
                            {features.map((row, i) => {
                                if (row.category) {
                                    return (
                                        <tr key={i} className={styles.categoryRow}>
                                            <td colSpan={4}>{row.category}</td>
                                        </tr>
                                    );
                                }
                                return (
                                    <tr key={i} className={styles.row}>
                                        <td className={styles.featureName}>{row.name}</td>
                                        <td>{renderCell(row.comm)}</td>
                                        <td className={styles.highlightCol}>{renderCell(row.pro)}</td>
                                        <td>{renderCell(row.inst)}</td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
        </section>
    );
};
