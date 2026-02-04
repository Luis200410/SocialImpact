import { Button } from '../../ui/Button';
import styles from './PricingCards.module.css';

const pricingPlans = [
    {
        name: 'Comunidad',
        price: '$0',
        frequency: '/ siempre gratis',
        desc: 'Acceso a Comunidad y Formación Básica.',
        features: [
            'Perfil público de impacto',
            'Acceso a foros de debate',
            'Newsletter "The Lab" semanal',
            { text: 'Mentorías 1-a-1', disabled: true }
        ],
        cta: 'Empezar gratis',
        highlight: false
    },
    {
        name: 'Profesional',
        price: '$29',
        frequency: '/ mes',
        badge: 'RECOMENDADO',
        desc: 'Activación de talento y certificación.',
        features: [
            'Mentorías 1-a-1 ilimitadas',
            'Certificación de Impacto',
            'Acceso prioritario a Co-Labs',
            'Badges verificados en perfil'
        ],
        cta: 'Activar Plan Profesional',
        highlight: true
    },
    {
        name: 'Institucional',
        price: 'Custom',
        frequency: '',
        desc: 'Gestión de portafolios para ONGs/Gov.',
        features: [
            'Dashboards para ONGs y Gobiernos',
            'API de integración de datos',
            'Soporte empresarial 24/7',
            'Gestión de portafolios y acreditación'
        ],
        cta: 'Contactar Ventas',
        highlight: false
    }
];

export const PricingCards = () => {
    return (
        <section className={styles.section}>
            <div className={`container ${styles.grid}`}>
                {pricingPlans.map((plan, index) => (
                    <div key={index} className={`${styles.card} ${plan.highlight ? styles.highlighted : ''}`}>
                        {plan.badge && <div className={styles.badge}>{plan.badge}</div>}

                        <h3 className={styles.planName}>{plan.name}</h3>
                        <div className={styles.priceRow}>
                            <span className={styles.price}>{plan.price}</span>
                            <span className={styles.frequency}>{plan.frequency}</span>
                        </div>
                        <p className={styles.desc}>{plan.desc}</p>

                        <ul className={styles.features}>
                            {plan.features.map((feature, i) => {
                                const isObj = typeof feature === 'object';
                                const text = isObj ? feature.text : feature;
                                const disabled = isObj ? feature.disabled : false;

                                return (
                                    <li key={i} className={`${styles.featureItem} ${disabled ? styles.disabled : ''}`}>
                                        <span className={styles.checkIcon}>{disabled ? '—' : '✓'}</span> {text}
                                    </li>
                                );
                            })}
                        </ul>

                        <div className={styles.ctaWrapper}>
                            <Button
                                fullWidth
                                variant={plan.highlight ? 'primary' : 'outline'}
                                className={plan.highlight ? styles.primaryBtn : styles.outlineBtn}
                            >
                                {plan.cta}
                            </Button>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};
