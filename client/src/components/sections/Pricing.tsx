import { Button } from '../ui/Button';
import styles from './Pricing.module.css';

const plans = [
    {
        name: 'Conectividad',
        price: '50',
        period: '/mes',
        features: ['KPIs básicos', 'Acceso a la red', 'Newsletter Pro Lab'],
        highlight: false,
        cta: 'Prueba Gratis'
    },
    {
        name: 'Profesional',
        price: '329',
        period: '/mes',
        tag: 'POPULAR',
        features: ['Métricas S.M.A.R.T', 'Verificación de Impacto', 'Acceso prioritario a Co-Labs'],
        highlight: true,
        cta: 'Elegir Pro'
    },
    {
        name: 'Institucional',
        price: 'Custom',
        period: '',
        features: ['Dashboard a la medida', 'API de Integración', 'Soporte Dedicado 24/7'],
        highlight: false,
        cta: 'Contactar Ventas'
    }
];

export const Pricing = () => {
    return (
        <section className={styles.section} id="pricing">
            <div className={`container ${styles.container}`}>
                <div className={styles.header}>
                    <h2 className={styles.heading}>Planes y Acceso</h2>
                    <p className={styles.subheading}>Elige la modalidad que mejor se adapte a tu objetivo.</p>
                </div>

                <div className={styles.grid}>
                    {plans.map((plan, index) => (
                        <div key={index} className={`${styles.card} ${plan.highlight ? styles.highlighted : ''}`}>
                            {plan.tag && <div className={styles.tag}>{plan.tag}</div>}
                            <h3 className={styles.planName}>{plan.name}</h3>
                            <div className={styles.priceRow}>
                                <span className={styles.price}>${plan.price}</span>
                                <span className={styles.period}>{plan.period}</span>
                            </div>
                            <ul className={styles.features}>
                                {plan.features.map((feature, i) => (
                                    <li key={i} className={styles.featureItem}>
                                        <span className={styles.check}>✓</span> {feature}
                                    </li>
                                ))}
                            </ul>
                            <div className={styles.ctaWrapper}>
                                <Button
                                    variant={plan.highlight ? 'secondary' : 'outline'}
                                    fullWidth
                                >
                                    {plan.cta}
                                </Button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
