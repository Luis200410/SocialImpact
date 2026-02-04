import { useParams, Link } from 'react-router-dom';
import { DashboardLayout } from '../../../components/layout/dashboard/DashboardLayout';
import { Button } from '../../../components/ui/Button';
import styles from './CourseDetail.module.css';

export const CourseDetail = () => {
    const { id } = useParams();

    return (
        <DashboardLayout>
            <div className={styles.container}>
                <div className={styles.breadcrumbs}>
                    <span className={styles.crumb}>COURSES</span>
                    <span className={styles.separator}>›</span>
                    <span className={styles.crumbActive}>CURRENT COURSE</span>
                </div>

                <div className={styles.headerRow}>
                    <div>
                        <h1 className={styles.title}>Formulación de Proyectos</h1>
                        <div className={styles.facilitator}>
                            <div className={styles.avatar}>👤</div>
                            <span>Facilitador: <b>Dr. Ricardo Silva</b></span>
                        </div>
                    </div>
                    <Link to={`/dashboard/learning/${id}/play`}>
                        <Button size="lg" className={styles.ctaBtn}>Inscribirme al curso</Button>
                    </Link>
                </div>

                <div className={styles.contentGrid}>
                    <div className={styles.mainContent}>
                        <div className={styles.heroImage}>
                            <img src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=1200" alt="Course" />
                        </div>

                        <section className={styles.section}>
                            <h2 className={styles.sectionTitle}>• DESCRIPCIÓN GENERAL</h2>
                            <p className={styles.text}>
                                Este curso integral está diseñado para proporcionar a los líderes comunitarios y emprendedores sociales las herramientas críticas necesarias para transformar ideas en proyectos estructurados y sostenibles. A través de un enfoque práctico, exploraremos desde la identificación de problemas hasta la planificación estratégica de entregables.
                            </p>
                        </section>

                        <section className={styles.section}>
                            <h2 className={styles.sectionTitle}>• OBJETIVOS DE APRENDIZAJE</h2>
                            <div className={styles.objectivesGrid}>
                                <div className={styles.objectiveCard}>
                                    <div className={styles.checkIcon}>✓</div>
                                    <p>Definir metas SMART para proyectos de alto impacto social.</p>
                                </div>
                                <div className={styles.objectiveCard}>
                                    <div className={styles.checkIcon}>✓</div>
                                    <p>Identificar y segmentar stakeholders clave eficientemente.</p>
                                </div>
                                <div className={styles.objectiveCard}>
                                    <div className={styles.checkIcon}>✓</div>
                                    <p>Desarrollar cronogramas y presupuestos realistas.</p>
                                </div>
                                <div className={styles.objectiveCard}>
                                    <div className={styles.checkIcon}>✓</div>
                                    <p>Evaluar riesgos y planes de mitigación estratégica.</p>
                                </div>
                            </div>
                        </section>

                        <section className={styles.section}>
                            <h2 className={styles.sectionTitle}>• METODOLOGÍA</h2>
                            <div className={styles.methodCard}>
                                <div className={styles.methodIcon}>💡</div>
                                <div>
                                    <h3>Design Thinking & Agile</h3>
                                    <p>Utilizamos una metodologia centrada en las personas, fomentando la empatía y la iteración rápida para asegurar que las soluciones respondan a necesidades reales de la comunidad.</p>
                                </div>
                            </div>
                        </section>
                    </div>

                    <div className={styles.sidebar}>
                        <div className={styles.infoCard}>
                            <h3 className={styles.infoTitle}>ℹ Course Info</h3>

                            <div className={styles.infoItem}>
                                <div className={styles.infoIcon}>🕒</div>
                                <div>
                                    <span className={styles.infoLabel}>DURACIÓN</span>
                                    <div className={styles.infoValue}>20 Horas lectivas</div>
                                </div>
                            </div>

                            <div className={styles.infoItem}>
                                <div className={styles.infoIcon}>💻</div>
                                <div>
                                    <span className={styles.infoLabel}>FORMATO</span>
                                    <div className={styles.infoValue}>100% Autodirigido</div>
                                </div>
                            </div>

                            <div className={styles.infoItem}>
                                <div className={styles.infoIcon}>🗂</div>
                                <div>
                                    <span className={styles.infoLabel}>CONTENIDOS</span>
                                    <div className={styles.infoValue}>Video-lecciones, Plantillas descargables, Lecturas.</div>
                                </div>
                            </div>

                            <div className={styles.infoItem}>
                                <div className={styles.infoIcon}>🛡</div>
                                <div>
                                    <span className={styles.infoLabel}>EVIDENCIA DE LOGRO</span>
                                    <div className={styles.infoValue}>Project Proposal Ready</div>
                                </div>
                            </div>

                            <div className={styles.divider}></div>

                            <div className={styles.accreditation}>
                                <div className={styles.accHeader}>
                                    <span className={styles.accIcon}>🏅</span> ACREDITACIÓN
                                </div>
                                <div className={styles.certCard}>
                                    <div className={styles.certLabel}>CERTIFICACIÓN OFICIAL</div>
                                    <div className={styles.certTitle}>Diploma en Gestión de Proyectos de Impacto Social</div>
                                </div>

                                <div className={styles.competenciesBg}>
                                    <span className={styles.compLabel}>COMPETENCIAS GANADAS</span>
                                    <div className={styles.tags}>
                                        <span>LIDERAZGO</span>
                                        <span>PLANIFICACIÓN</span>
                                        <span>ESTRATEGIA</span>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
};
