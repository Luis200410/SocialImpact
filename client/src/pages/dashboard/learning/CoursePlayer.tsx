import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import styles from './CoursePlayer.module.css';

export const CoursePlayer = () => {
    const { id } = useParams();
    const [collapsed, setCollapsed] = useState(false);

    return (
        <div className={styles.container}>
            {/* Sidebar Curriculum */}
            <aside className={`${styles.sidebar} ${collapsed ? styles.collapsed : ''}`}>
                <div className={styles.sidebarHeader}>
                    <div className={styles.brand}>
                        <span className={styles.icon}>📖</span>
                        Curriculum
                    </div>
                </div>

                <div className={styles.progressSection}>
                    <div className={styles.progressLabels}>
                        <span>PROGRESO DEL CURSO</span>
                        <span>75%</span>
                    </div>
                    <div className={styles.progressBar}>
                        <div className={styles.progressFill} style={{ width: '75%' }}></div>
                    </div>
                </div>

                <div className={styles.moduleList}>
                    {/* Module 1 - Completed */}
                    <div className={`${styles.moduleItem} ${styles.completed}`}>
                        <div className={styles.moduleHeader}>
                            <span className={styles.checkIcon}>✓</span>
                            <div className={styles.moduleInfo}>
                                <span className={styles.modLabel}>MÓDULO 1</span>
                                <h4>Introducción a la Sostenibilidad</h4>
                                <p>Resultado: Definición de modelo de negocio base.</p>
                            </div>
                        </div>
                    </div>

                    {/* Module 2 - Active */}
                    <div className={`${styles.moduleItem} ${styles.active}`}>
                        <div className={styles.moduleHeader}>
                            <span className={styles.playIcon}>▶</span>
                            <div className={styles.moduleInfo}>
                                <span className={styles.modLabelActive}>MÓDULO 2 (ACTUAL)</span>
                                <h4>Finanzas y Flujo de Caja</h4>
                                <p>Contenido: Análisis de costos, margen y punto de equilibrio.</p>
                                <b className={styles.result}>Resultado: Matriz de costos proyectada.</b>
                            </div>
                        </div>
                        <div className={styles.lessons}>
                            <div className={`${styles.lesson} ${styles.lessonActive}`}>
                                <span className={styles.lessonIcon}>▶</span>
                                2.1 Estructura de Costos Fijos
                            </div>
                            <div className={styles.lesson}>
                                <span className={styles.lessonIcon}>📄</span>
                                2.2 Variables y Margen de Contribución
                            </div>
                            <div className={styles.lesson}>
                                <span className={styles.lessonIcon}>📝</span>
                                2.3 Evaluación de Módulo
                            </div>
                        </div>
                    </div>

                    {/* Module 3 - Locked */}
                    <div className={`${styles.moduleItem} ${styles.locked}`}>
                        <div className={styles.moduleHeader}>
                            <span className={styles.lockIcon}>🔒</span>
                            <div className={styles.moduleInfo}>
                                <span className={styles.modLabel}>MÓDULO 3</span>
                                <h4>Escalamiento e Inversión</h4>
                                <p>Resultado: Pitch deck financiero para inversionistas.</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className={styles.footerLink}>
                    <Link to="/dashboard/learning" className={styles.backLink}>← Volver al Catálogo</Link>
                </div>
            </aside>

            {/* Main Content */}
            <main className={styles.main}>
                <header className={styles.topBar}>
                    <div className={styles.breadcrumbs}>
                        <span>Catalog</span> › <span>Finanzas</span> › <b>Módulo 2: Flujo de Caja</b>
                    </div>
                    <div className={styles.topRight}>
                        <div className={styles.miniProgress}>
                            <span>TU PROGRESO</span>
                            <b>75%</b>
                        </div>
                        <div className={styles.settingsIcon}>⚙</div>
                    </div>
                </header>

                <div className={styles.videoArea}>
                    <div className={styles.videoPlaceholder}>
                        <div className={styles.playBtnLarge}>▶</div>
                        <div className={styles.videoControls}>
                            <div className={styles.timeline}>
                                <div className={styles.timeFill} style={{ width: '40%' }}></div>
                            </div>
                            <div className={styles.controlRow}>
                                <span>▶</span>
                                <span className={styles.timeText}>12:45 / 35:00</span>
                                <span className={styles.vol}>🔊</span>
                                <span className={styles.full}>⛶</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className={styles.contentBody}>
                    <div className={styles.bodyHeader}>
                        <div>
                            <h1>2.1 Estructura de Costos Fijos</h1>
                            <p className={styles.subtext}>Domina la base de tu rentabilidad identificando gastos operativos mensuales.</p>
                        </div>
                        <div className={styles.actions}>
                            <button className={styles.btnOutline}>⬇ Descargar Plantilla</button>
                            <button className={styles.btnSolid}>Siguiente Lección →</button>
                        </div>
                    </div>

                    <div className={styles.learnCard}>
                        <h2>¿Qué aprenderás hoy?</h2>
                        <p>En esta lección profundizaremos en la distinción crítica entre costos fijos y variables. Comprender esta diferencia es fundamental para calcular tu punto de equilibrio y asegurar que tu proyecto de impacto social sea financieramente sostenible a largo plazo.</p>

                        <div className={styles.cardGrid}>
                            <div className={styles.miniCard}>
                                <span className={styles.labelColor}>CONCEPTO CLAVE</span>
                                <h4>Punto de Equilibrio (Break-even)</h4>
                                <p>El momento en que tus ingresos cubren exactamente tus costos fijos y variables.</p>
                            </div>
                            <div className={styles.miniCard}>
                                <span className={styles.labelColor}>RECURSO ADJUNTO</span>
                                <h4>Excel: Calculadora de Márgenes</h4>
                                <p>Herramienta automatizada para ingresar tus datos y obtener resultados en tiempo real.</p>
                            </div>
                        </div>
                    </div>

                    <div className={styles.coLabLink}>
                        <span className={styles.sparkle}>✨</span>
                        <div>
                            <span className={styles.linkLabel}>ARTICULACIÓN CO-LAB</span>
                            <p>Esta lección es requisito para el proyecto <u>"Reactivación Económica Local"</u> en Co-Lab.</p>
                            <a href="#" className={styles.linkArrow}>VER PROYECTO VINCULADO →</a>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};
