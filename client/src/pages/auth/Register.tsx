import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthLayout } from '../../components/layout/auth/AuthLayout';
import { Button } from '../../components/ui/Button';
import styles from './Register.module.css';

export const Register = () => {
    const navigate = useNavigate();
    const [step, setStep] = useState(1);

    const handleNext = () => setStep(s => Math.min(s + 1, 3));
    const handleBack = () => setStep(s => Math.max(s - 1, 1));
    const handleFinish = () => navigate('/dashboard');

    // --- LEFT SIDE CONTENT ---
    const LeftStep1 = (
        <>
            <div className={styles.badge}>● NEURAL ENGINE ACTIVE</div>
            <h1 className={styles.headline}>
                Construye tu <br />
                <span className={styles.orangeText}>Identidad Digital</span> <br />
                Profesional.
            </h1>
            <p className={styles.subhead}>
                En ImpactLab, la trazabilidad es el estándar. Tu perfil es la base de un ecosistema impulsado por datos verificables.
            </p>
            <div className={styles.featureList}>
                <div className={styles.featureItem}>
                    <div className={styles.featureIcon}>⁑</div>
                    <div>
                        <h4>Match Inteligente</h4>
                        <p>Algoritmos neuronales que conectan tu seniority con desafíos globales.</p>
                    </div>
                </div>
                <div className={styles.featureItem}>
                    <div className={styles.featureIcon}>❖</div>
                    <div>
                        <h4>Portafolio Dinámico</h4>
                        <p>Cada hito se codifica como una evidencia digital inmutable en la red.</p>
                    </div>
                </div>
            </div>
        </>
    );

    const LeftStep2 = (
        <>
            <div className={styles.badge}>● PROCESAMIENTO BIOMÉTRICO</div>
            <h1 className={styles.headline}>
                Verifica tus <br />
                <span className={styles.orangeText}>Habilidades</span>
            </h1>
            <p className={styles.subhead}>
                Utilizamos IA Predictiva para validar tu experiencia técnica y emitir un certificado de competencia digital.
            </p>
            <div className={styles.featureList}>
                <div className={styles.featureItem}>
                    <div className={styles.featureIcon}>🧬</div>
                    <div>
                        <h4>Validación Biométrica</h4>
                        <p>Confirmación de identidad y autoría de activos digitales en tiempo real.</p>
                    </div>
                </div>
                <div className={styles.featureItem}>
                    <div className={styles.featureIcon}>🧠</div>
                    <div>
                        <h4>IA Predictiva</h4>
                        <p>Análisis de patrones en tus certificaciones para proyectar tu curva de aprendizaje.</p>
                    </div>
                </div>
            </div>
        </>
    );

    const LeftStep3 = (
        <>
            <div className={styles.badgeGreen}>● VALIDACIÓN COMPLETADA</div>
            <h1 className={styles.headline}>
                Tu Pasaporte de <br />
                <span className={styles.orangeText}>Impacto</span> está <br />
                listo.
            </h1>
            <div className={styles.visualContainer}>
                <div className={styles.passportVisual}>
                    <div className={styles.passportIcon}>🛡</div>
                </div>
            </div>
            <p className={styles.subhead}>
                Hemos generado tu identidad digital inmutable. Ahora formas parte del nodo global de impacto.
            </p>
        </>
    );

    const getLeftContent = () => {
        if (step === 1) return LeftStep1;
        if (step === 2) return LeftStep2;
        return LeftStep3;
    };


    // --- RIGHT SIDE CONTENT (FORMS) ---
    const Step1Form = (
        <div className={styles.wizardContent}>
            <div className={styles.stepHeader}>
                <h2 className={styles.stepTitle}>Perfil Maestro</h2>
                <p className={styles.stepDesc}>Define los parámetros básicos de tu presencia profesional.</p>
            </div>

            <div className={styles.formGrid}>
                <div className={styles.field}>
                    <label className={styles.label}>NOMBRE DEL OPERADOR</label>
                    <input type="text" placeholder="Ej. Dr. Javier Pérez" className={styles.input} />
                </div>
                <div className={styles.field}>
                    <label className={styles.label}>PROTOCOLO SOCIAL (LINKEDIN)</label>
                    <input type="text" placeholder="in/usuario" className={styles.input} />
                </div>
            </div>

            <div className={styles.field}>
                <label className={styles.label}>ESPECIALIZACIÓN DE ROL</label>
                <div className={styles.cardsGrid}>
                    {['FACILITADOR', 'MENTOR', 'CONSULTOR', 'LEARNER'].map(role => (
                        <div key={role} className={`${styles.roleCard} ${role === 'FACILITADOR' ? styles.activeCard : ''}`}>
                            <div className={styles.roleIcon}>👤</div>
                            <span>{role}</span>
                        </div>
                    ))}
                </div>
            </div>

            <div className={styles.field}>
                <label className={styles.label}>ÁREAS DE EXPERTISE</label>
                <div className={styles.pills}>
                    {['Innovación Social', 'Economía Circular', 'EdTech', 'Sostenibilidad', 'FinTech'].map((pill, i) => (
                        <span key={i} className={`${styles.pill} ${i === 0 ? styles.activePill : ''}`}>{pill}</span>
                    ))}
                    <span className={styles.addPill}>+ Agregar</span>
                </div>
            </div>
        </div>
    );

    const Step2Form = (
        <div className={styles.wizardContent}>
            <div className={styles.stepHeader}>
                <h2 className={styles.stepTitle}>Verificación de Habilidades</h2>
                <p className={styles.stepDesc}>Sincroniza tus competencias técnicas y credenciales digitales.</p>
            </div>

            <div className={styles.field}>
                <label className={styles.label}>BÚSQUEDA DE COMPETENCIAS TÉCNICAS</label>
                <div className={styles.searchBox}>
                    <span className={styles.searchIcon}>🔍</span>
                    <input type="text" placeholder="Ej. Arquitectura de Microservicios, Solidity..." className={styles.inputNoBorder} />
                </div>
                <div className={styles.pills} style={{ marginTop: '16px' }}>
                    {['Cloud Computing', 'Blockchain Arch', 'React Native'].map((pill, i) => (
                        <span key={i} className={styles.orangePill}>{pill} <span className={styles.closeStart}>×</span></span>
                    ))}
                </div>
            </div>

            <div className={styles.field}>
                <label className={styles.label}>CERTIFICACIONES DIGITALES</label>
                <div className={styles.uploadGrid}>
                    <div className={styles.uploadCard}>
                        <div className={styles.uploadIcon}>☁️</div>
                        <h4>Subir PDF / Credencial</h4>
                        <p>Arrastra tus archivos aquí</p>
                    </div>
                    <div className={styles.uploadCard}>
                        <div className={styles.uploadIcon}>🔗</div>
                        <h4>Conectar Credly / LinkedIn</h4>
                        <p>Importación automática vía API</p>
                    </div>
                </div>
            </div>

            <div className={styles.verifyNote}>
                <span className={styles.orangeShield}>🛡</span>
                <p>Los datos son validados por el nodo central de ImpactLab.</p>
            </div>
        </div>
    );

    const Step3Form = (
        <div className={`${styles.wizardContent} ${styles.darkTheme}`}>
            <div className={styles.stepHeader}>
                <h2 className={styles.stepTitleLight}>Previsualización de Perfil</h2>
                <p className={styles.stepDescLight}>Revisa cómo te verán otros miembros de la red.</p>
            </div>

            <div className={styles.profilePreviewCard}>
                <div className={styles.profileHeader}>
                    <div className={styles.avatarLarge}></div>
                    <div className={styles.profileInfo}>
                        <h3 className={styles.profileName}>Dr. Javier Pérez</h3>
                        <span className={styles.roleTag}>FACILITADOR SENIOR</span>
                    </div>
                    <div className={styles.qrCode}>QR</div>
                </div>
                <div className={styles.profileTags}>
                    <span className={styles.darkTag}>Innovación Social</span>
                    <span className={styles.darkTag}>Economía Circular</span>
                </div>
                <div className={styles.profileStats}>
                    <div>
                        <div className={styles.statLabel}>VERIFICACIONES</div>
                        <div className={styles.statValueGreen}>12 ADQUIRIDAS</div>
                    </div>
                    <div>
                        <div className={styles.statLabel}>CONFIANZA</div>
                        <div className={styles.statValueOrange}>98.2%</div>
                    </div>
                </div>
            </div>

            <div className={styles.publicToggle}>
                <div>
                    <h4 className={styles.toggleTitle}>Hacer perfil público</h4>
                    <p className={styles.toggleDesc}>Permite que partners y expertos te encuentren.</p>
                </div>
                <div className={styles.switch}>
                    <div className={styles.switchKnob}></div>
                </div>
            </div>
        </div>
    );

    return (
        <AuthLayout leftContent={getLeftContent()}>
            {/* Stepper */}
            <div className={styles.stepper}>
                <div className={`${styles.stepIndicator} ${step >= 1 ? styles.stepActive : ''}`}>
                    <div className={styles.stepCircle}>{step > 1 ? '✓' : '✓'}</div>
                    <span className={styles.stepLabel}>PASO 01</span>
                </div>
                <div className={styles.stepLine}></div>
                <div className={`${styles.stepIndicator} ${step >= 2 ? styles.stepActive : ''}`}>
                    <div className={styles.stepCircle}>{step > 2 ? '✓' : '🛡'}</div>
                    <span className={styles.stepLabel}>PASO 02</span>
                </div>
                <div className={styles.stepLine}></div>
                <div className={`${styles.stepIndicator} ${step >= 3 ? styles.stepActive : ''}`}>
                    <div className={styles.stepCircle}>🚀</div>
                    <span className={styles.stepLabel}>PASO 03</span>
                </div>
            </div>

            {step === 1 && Step1Form}
            {step === 2 && Step2Form}
            {step === 3 && Step3Form}

            <div className={styles.actions}>
                {step > 1 && (
                    <Button variant="outline" onClick={handleBack} className={styles.backBtn}>
                        Volver
                    </Button>
                )}
                <Button
                    size="lg"
                    className={styles.nextBtn}
                    onClick={step === 3 ? handleFinish : handleNext}
                    style={step === 1 ? { width: '100%' } : {}}
                >
                    {step === 3 ? 'Finalizar y Entrar' : 'Continuar Proceso'}
                </Button>
            </div>

            {step === 1 && (
                <div className={styles.secureFooter}>
                    <span className={styles.lockIcon}>🛡</span> Encriptación E2E activa.
                </div>
            )}
        </AuthLayout>
    );
};
