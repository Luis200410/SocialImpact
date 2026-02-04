import styles from './ProjectDashboard.module.css';

export const ProjectDashboard = () => {
    return (
        <div className={styles.container}>
            {/* Top Row: Key Metrics */}
            <div className={styles.metricsRow}>
                {/* Progress Circle */}
                <div className={styles.metricCard}>
                    <div className={styles.metricHeader}>
                        <span className={styles.label}>PROGRESS %</span>
                    </div>
                    <div className={styles.progressCircleWrapper}>
                        <div className={styles.progressText}>
                            <span className={styles.bigPercent}>68%</span>
                            <span className={styles.positiveTrend}>↗ +12% vs last month</span>
                        </div>
                        {/* CSS Circle visualization would go here, simplified for now */}
                        <div className={styles.circleGraphic}>
                            <svg viewBox="0 0 36 36" className={styles.circularChart}>
                                <path className={styles.circleBg}
                                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                />
                                <path className={styles.circle}
                                    strokeDasharray="68, 100"
                                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                />
                            </svg>
                            <span className={styles.phaseLabel}>FASE 2</span>
                        </div>
                    </div>
                </div>

                {/* Evidence Hashes */}
                <div className={styles.metricCard}>
                    <div className={styles.metricHeader}>
                        <span className={styles.label}>TOTAL EVIDENCE HASHES</span>
                        <div className={styles.blueIcon}>💾</div>
                    </div>
                    <div className={styles.metricBody}>
                        <span className={styles.bigNumber}>1,284</span>
                        <div className={styles.validatorRow}>
                            <div className={styles.validatorAvatars}>
                                <div className={styles.vAvatar}></div>
                                <div className={styles.vAvatar}></div>
                                <div className={styles.vAvatar}></div>
                            </div>
                            <span className={styles.validatorText}>Verified by 12 auditors</span>
                        </div>
                    </div>
                </div>

                {/* Next Milestone */}
                <div className={styles.metricCard}>
                    <div className={styles.metricHeader}>
                        <span className={styles.label}>DAYS TO NEXT MILESTONE</span>
                        <div className={styles.orangeIcon}>📅</div>
                    </div>
                    <div className={styles.metricBody}>
                        <span className={styles.bigNumber}>14</span>
                        <span className={styles.milestoneTarget}>Target: Oct 30 - Community Audit</span>
                        <div className={styles.timelineBar}>
                            <div className={styles.timelineFill} style={{ width: '60%' }}></div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Middle Row: Charts */}
            <div className={styles.chartsRow}>
                {/* Contribution Activity - Area/Bar Chart Placeholder */}
                <div className={styles.chartCardLarge}>
                    <div className={styles.chartHeader}>
                        <span className={styles.chartTitle}>CONTRIBUTION ACTIVITY</span>
                        <select className={styles.chartSelect}><option>Last 30 Days</option></select>
                    </div>
                    <div className={styles.chartArea}>
                        {/* Placeholder for chart */}
                        <div className={styles.chartPlaceholder}></div>
                        <div className={styles.weekLabels}>
                            <span>Week 1</span>
                            <span>Week 2</span>
                            <span>Week 3</span>
                            <span>Week 4</span>
                        </div>
                    </div>
                </div>

                {/* Impact Distribution */}
                <div className={styles.chartCardSmall}>
                    <div className={styles.chartHeader}>
                        <span className={styles.chartTitle}>IMPACT DISTRIBUTION BY SECTOR</span>
                        <span className={styles.infoIcon}>ℹ</span>
                    </div>
                    <div className={styles.barsList}>
                        <div className={styles.barItem}>
                            <div className={styles.barLabelRow}><span>Access to Water</span><span>45%</span></div>
                            <div className={styles.barBg}><div className={`${styles.barFill} ${styles.fillOrange}`} style={{ width: '45%' }}></div></div>
                        </div>
                        <div className={styles.barItem}>
                            <div className={styles.barLabelRow}><span>Health & Sanitization</span><span>30%</span></div>
                            <div className={styles.barBg}><div className={`${styles.barFill} ${styles.fillDark}`} style={{ width: '30%' }}></div></div>
                        </div>
                        <div className={styles.barItem}>
                            <div className={styles.barLabelRow}><span>Economic Development</span><span>15%</span></div>
                            <div className={styles.barBg}><div className={`${styles.barFill} ${styles.fillGreen}`} style={{ width: '15%' }}></div></div>
                        </div>
                        <div className={styles.barItem}>
                            <div className={styles.barLabelRow}><span>Environmental Protection</span><span>10%</span></div>
                            <div className={styles.barBg}><div className={`${styles.barFill} ${styles.fillBlue}`} style={{ width: '10%' }}></div></div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Row: Recent Highlights */}
            <div className={styles.highlightsSection}>
                <h3 className={styles.sectionTitle}>RECENT HIGHLIGHTS</h3>
                <div className={styles.highlightList}>
                    {/* Item 1 */}
                    <div className={styles.highlightItem}>
                        <div className={styles.highlightIconGreen}>✓</div>
                        <div className={styles.highlightContent}>
                            <h4>Instalación de tanques en Zona A</h4>
                            <p>Completado por Maria Silva • Oct 24, 2023</p>
                        </div>
                        <div className={styles.highlightMeta}>
                            <div className={styles.hashTag}>
                                <span className={styles.hash}>0x4f2b...8e11a</span>
                                <span className={styles.statusVerified}>VERIFIED HASH</span>
                            </div>
                            <div className={styles.badgeOrange}>🏆 Field Evidence</div>
                            <span className={styles.arrow}>→</span>
                        </div>
                    </div>

                    {/* Item 2 */}
                    <div className={styles.highlightItem}>
                        <div className={styles.highlightIconBlue}>📝</div>
                        <div className={styles.highlightContent}>
                            <h4>Aprobación Técnica de Planos Fase 2</h4>
                            <p>Completado por Daniel Costa • Oct 22, 2023</p>
                        </div>
                        <div className={styles.highlightMeta}>
                            <div className={styles.hashTag}>
                                <span className={styles.hash}>0x9a1c...4d22b</span>
                                <span className={styles.statusVerified}>VERIFIED HASH</span>
                            </div>
                            <div className={styles.badgeBlue}>🛡 Technical Audit</div>
                            <span className={styles.arrow}>→</span>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    );
};
