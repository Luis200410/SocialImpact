import { useNavigate } from 'react-router-dom';
import { AuthLayout } from '../../components/layout/auth/AuthLayout';
import { Button } from '../../components/ui/Button';
import styles from './Login.module.css';

export const Login = () => {
    const navigate = useNavigate();

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        // Mock login - navigate to dashboard
        navigate('/dashboard');
    };

    const LeftSide = (
        <>
            <h1 className={styles.headline}>
                Accede a tu <br />
                Ecosistema de <br />
                Impacto.
            </h1>
            <p className={styles.subhead}>
                Tu acceso seguro al motor neuronal de ImpactLab.
                Estándares de trazabilidad y seguridad de grado empresarial integrados en cada conexión.
            </p>

            <div className={styles.visualContainer}>
                <div className={styles.visualRec}></div>
            </div>
        </>
    );

    return (
        <AuthLayout leftContent={LeftSide}>
            <div className={styles.formContainer}>
                <h2 className={styles.formTitle}>Identificación Segura</h2>
                <p className={styles.formSubtitle}>Ingresa tus credenciales institucionales</p>

                <form className={styles.form} onSubmit={handleLogin}>
                    <div className={styles.field}>
                        <label className={styles.label}>EMAIL INSTITUCIONAL</label>
                        <input type="email" placeholder="javier@organizacion.org" className={styles.input} />
                    </div>

                    <div className={styles.field}>
                        <div className={styles.labelRow}>
                            <label className={styles.label}>CONTRASEÑA</label>
                            <a href="#" className={styles.forgot}>¿OLVIDASTE TU CLAVE?</a>
                        </div>
                        <input type="password" placeholder="••••••••••••" className={styles.input} />
                    </div>

                    <Button fullWidth size="lg" className={styles.submitBtn}>
                        Iniciar Sesión →
                    </Button>
                </form>

                <div className={styles.divider}>O ACCEDE CON</div>

                <button className={styles.linkedinBtn}>
                    <span>in</span> Acceder con LinkedIn
                </button>

                <div className={styles.registerLink}>
                    ¿No tienes una cuenta? <a href="/register">Regístrate aquí</a>
                </div>

                <div className={styles.securityBadge}>
                    🛡 SECURE E2E CONNECTION ACTIVE
                </div>
            </div>
        </AuthLayout>
    );
};
