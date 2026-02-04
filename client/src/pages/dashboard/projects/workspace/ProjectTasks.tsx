import { Button } from '../../../../components/ui/Button';
import styles from './ProjectTasks.module.css';

export const ProjectTasks = () => {
    return (
        <div className={styles.container}>
            <div className={styles.kanbanHeader}>
                <div className={styles.stats}>
                    <div className={styles.statGroup}>
                        <span className={styles.statLabel}>TO DO</span>
                        <span className={styles.statCount}>3</span>
                    </div>
                    <div className={styles.statGroup}>
                        <span className={styles.statLabel}>IN PROGRESS</span>
                        <span className={styles.statCount}>1</span>
                    </div>
                </div>
                <Button>+ New Task</Button>
            </div>

            <div className={styles.kanbanBoard}>
                {/* Column 1: To Do */}
                <div className={styles.column}>
                    <div className={styles.columnHeader}>
                        <span>TO DO</span>
                        <span className={styles.countBadge}>3</span>
                    </div>

                    {/* Task Card 1 */}
                    <div className={styles.taskCard}>
                        <span className={`${styles.tag} ${styles.tagBlue}`}>RESEARCH</span>
                        <h4>Mapeo de actores locales - Sector A</h4>
                        <p>Identificar lideres comunitarios y organizaciones locales para la etapa de diagnóstico preliminar.</p>
                        <div className={styles.cardFooter}>
                            <div className={styles.avatars}>
                                <div className={styles.avatar}></div>
                                <div className={styles.avatar}></div>
                            </div>
                            <span className={styles.commentCount}>💬 2</span>
                        </div>
                    </div>

                    {/* Task Card 2 */}
                    <div className={styles.taskCard}>
                        <span className={`${styles.tag} ${styles.tagGreen}`}>DESIGN</span>
                        <h4>Prototipo de filtros Fase 2</h4>
                        <div className={styles.cardFooter}>
                            <div className={styles.avatar}></div>
                            <span className={styles.date}>📅 Oct 28</span>
                        </div>
                    </div>

                    <div className={styles.addGhost}>+ Add Card</div>
                </div>

                {/* Column 2: In Progress */}
                <div className={styles.column}>
                    <div className={styles.columnHeader}>
                        <span>IN PROGRESS</span>
                        <span className={`${styles.countBadge} ${styles.badgeOrange}`}>1</span>
                    </div>

                    {/* Task Card 3 */}
                    <div className={`${styles.taskCard} ${styles.activeCard}`}>
                        <span className={`${styles.tag} ${styles.tagPurple}`}>AUDIT</span>
                        <h4>Verificación de fuentes de agua</h4>
                        <p>Recolección de muestras de 5 puntos críticos del río.</p>
                        <div className={styles.progressBar}>
                            <div className={styles.progressFill} style={{ width: '60%' }}></div>
                        </div>
                        <div className={styles.cardFooter}>
                            <div className={styles.avatar}></div>
                            <div className={styles.icons}>
                                <span>📎</span>
                                <span>🗑</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Ledger Sidebar (Right) */}
                <div className={styles.ledgerSidebar}>
                    <div className={styles.ledgerHeader}>
                        <span className={styles.ledgerTitle}>🧱 LEDGER</span>
                        <span className={styles.infoIcon}>ℹ</span>
                    </div>

                    <div className={styles.ledgerList}>
                        <div className={styles.ledgerItem}>
                            <div className={styles.dotGreen}></div>
                            <div>
                                <h5>Acreditación de Fase 1</h5>
                                <span className={styles.time}>14:22</span>
                                <div className={styles.hashLine}>Hash: 0x4f2b...8e11a</div>
                            </div>
                        </div>
                        <div className={styles.ledgerItem}>
                            <div className={styles.dotBlue}></div>
                            <div>
                                <h5>Evidencia de Campo: Agua</h5>
                                <span className={styles.time}>11:05</span>
                                <div className={styles.hashLine}>Hash: 0x9a1c...4d22b</div>
                            </div>
                        </div>
                        <div className={styles.ledgerItem}>
                            <div className={styles.dotGray}></div>
                            <div>
                                <h5>Tokenización de Impacto</h5>
                                <span className={styles.time}>09:12</span>
                                <div className={styles.hashLine}>Hash: 0x77c1...f890c</div>
                            </div>
                        </div>
                    </div>

                    <Button variant="outline" className={styles.auditBtn}>Export Audit Trail</Button>
                </div>

            </div>
        </div>
    );
};
