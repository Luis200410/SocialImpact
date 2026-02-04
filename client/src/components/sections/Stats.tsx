import styles from './Stats.module.css';

const metrics = [
    { value: '124k+', label: 'Impact Hours Regístralas', icon: '🕒' },
    { value: '1,420', label: 'Proyectos Finished', icon: '🌐' },
    { value: '850', label: 'Active Mentors', icon: '👑' },
];

export const Stats = () => {
    return (
        <section className={styles.stats}>
            <div className={`container ${styles.statsContainer}`}>
                {metrics.map((metric, index) => (
                    <div key={index} className={styles.statCard}>
                        <div className={styles.icon}>{metric.icon}</div>
                        <div className={styles.value}>{metric.value}</div>
                        <div className={styles.label}>{metric.label}</div>
                    </div>
                ))}
            </div>
        </section>
    );
};
