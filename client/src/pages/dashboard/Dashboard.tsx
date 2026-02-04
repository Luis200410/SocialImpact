import { useState } from 'react';
import { Button } from '../../components/ui/Button';
import styles from './Dashboard.module.css';

const candidates = [
    {
        id: 1,
        name: 'Dr. Elena Rodriguez',
        role: 'EXPERT PARTNER',
        score: 94,
        match: '98%',
        sector: 'Clean Energy',
        exp: '12 yrs',
        avatar: '',
        selected: true
    },
    {
        id: 2,
        name: 'Marcello Vianni',
        role: 'SENIOR ADVISOR',
        score: 89,
        match: '92%',
        sector: 'Public Policy',
        exp: '15 yrs',
        avatar: '',
        selected: false
    },
    {
        id: 3,
        name: 'Sarah Jenkins',
        role: 'CONSULTANT',
        score: 82,
        match: '85%',
        sector: 'Operations',
        exp: '8 yrs',
        avatar: '',
        selected: false
    }
];

export const Dashboard = () => {
    const [selectedId, setSelectedId] = useState(1);
    const selectedCandidate = candidates.find(c => c.id === selectedId) || candidates[0];

    return (
        <div className={styles.dashboard}>
            {/* Header */}
            <header className={styles.header}>
                <div className={styles.logo}>
                    <span className={styles.logoIcon}>⚡</span> IMPACTLAB
                </div>
                <div className={styles.searchBar}>
                    MATCH ENGINE v4.0
                </div>
                <div className={styles.headerActions}>
                    <div className={styles.sponsor}>
                        SPONSOR DASHBOARD
                        <span>NODE_TX: 0x82..7B</span>
                    </div>
                    <div className={styles.bell}>🔔</div>
                </div>
            </header>

            <main className={styles.main}>
                {/* Challenge Header */}
                <div className={styles.challengeCard}>
                    <div className={styles.challengeMeta}>
                        <span className={styles.badgeOrange}>ACTIVE CHALLENGE</span>
                        <span className={styles.timer}>🕒 Ends in 14 days</span>
                    </div>
                    <div className={styles.challengeHeaderRow}>
                        <h1 className={styles.challengeTitle}>Clean Energy Hub - Bogotá</h1>
                        <div className={styles.challengeActions}>
                            <button className={styles.btnOutline}>EDIT CHALLENGE</button>
                            <button className={styles.btnSolid}>EXPAND ENGINE</button>
                        </div>
                    </div>
                    <div className={styles.tags}>
                        <span>☢ RENEWABLE ENERGY</span>
                        <span>🏃 AGILE / LEAN SOCIAL</span>
                        <span>👥 LEAD ARCHITECT, IMPACT STRATEGIST</span>
                    </div>
                </div>

                <div className={styles.contentGrid}>
                    {/* Left Column: List */}
                    <div className={styles.listColumn}>
                        <div className={styles.listHeader}>
                            <h3>AI Match Ranking</h3>
                            <button className={styles.uiFilter}>SORT BY: AFFINITY ≡</button>
                        </div>
                        <div className={styles.neuralStatus}>Neural processing complete ●</div>

                        <div className={styles.list}>
                            {candidates.map(candidate => (
                                <div
                                    key={candidate.id}
                                    className={`${styles.candidateCard} ${candidate.id === selectedId ? styles.selectedCard : ''}`}
                                    onClick={() => setSelectedId(candidate.id)}
                                >
                                    <div className={styles.cardLeft}>
                                        <div className={styles.avatar}>👤</div>
                                        <div className={styles.checkIcon}>✓</div>
                                    </div>
                                    <div className={styles.cardInfo}>
                                        <div className={styles.nameRow}>
                                            <h4>{candidate.name}</h4>
                                            <span className={styles.roleBadge}>{candidate.role}</span>
                                        </div>
                                        <div className={styles.statsRow}>
                                            <span>• Methodology: <b>{candidate.match} Match</b></span>
                                            <span>• Sector: <b>{candidate.sector}</b></span>
                                            <span>• EXP: <b>{candidate.exp}</b></span>
                                        </div>
                                    </div>
                                    <div className={styles.scoreBox}>
                                        <span className={styles.scoreVal}>{candidate.score}%</span>
                                        <span className={styles.scoreLabel}>AFFINITY SCORE</span>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className={styles.viewMore}>
                            VIEW FULL CANDIDATE LIST (42) ∨
                        </div>
                    </div>

                    {/* Right Column: Details */}
                    <div className={styles.detailColumn}>
                        <div className={styles.detailCard}>
                            <div className={styles.detailHeader}>
                                <div className={styles.avatarLarge}>👤</div>
                                <div className={styles.affinityBadge}>
                                    <span className={styles.bigScore}>{selectedCandidate.score}%</span>
                                    <span className={styles.smallLabel}>HIGH AFFINITY</span>
                                </div>
                            </div>

                            <h2 className={styles.detailName}>{selectedCandidate.name}</h2>
                            <p className={styles.detailDesc}>
                                Sustainable Systems Architect with focus on Andean Energy Grids.
                            </p>

                            <div className={styles.badgesRow}>
                                <div className={styles.badgeItem}>
                                    <div className={styles.badgeIcon}>🛡</div>
                                    <span>VERIFIED</span>
                                </div>
                                <div className={styles.badgeItem}>
                                    <div className={styles.badgeIcon}>⚡</div>
                                    <span>IMPACT</span>
                                </div>
                                <div className={styles.badgeItem}>
                                    <div className={styles.badgeIcon}>★</div>
                                    <span>MASTER</span>
                                </div>
                            </div>

                            <div className={styles.sectionDivider}>AVAILABILITY PROTOCOL</div>
                            <div className={styles.infoRow}>
                                <span>Operational Capacity:</span>
                                <b>20h / week</b>
                            </div>
                            <div className={styles.infoRow}>
                                <span>Earliest Onboarding:</span>
                                <b className={styles.textOrange}>Immediate</b>
                            </div>

                            <div className={styles.sectionDivider}>TOP PILLARS MATCH</div>
                            <div className={styles.statBar}>
                                <span>Social Methodology Alignment</span>
                                <span className={styles.statVal}>100%</span>
                            </div>
                            <div className={styles.statBar}>
                                <span>Territorial Experience (Latam)</span>
                                <span className={styles.statVal}>96%</span>
                            </div>
                            <div className={styles.statBar}>
                                <span>Technical Complexity Handle</span>
                                <span className={styles.statVal}>88%</span>
                            </div>

                            <Button fullWidth size="lg" className={styles.onboardBtn}>
                                Quick Onboard ⚡
                            </Button>

                            <button className={styles.fullViewBtn}>
                                Full Assessment View
                            </button>

                        </div>
                    </div>
                </div>
            </main>
            <footer className={styles.footer}>
                <div className={styles.footerLeft}>
                    <span>🛡 E2E SECURED CONNECTION</span>
                    <span className={styles.codeText}>Verifying match integrity...</span>
                </div>
                <div className={styles.footerRight}>
                    <span>PROTOCOL</span>
                    <span>NODES</span>
                    <span>SECURITY</span>
                    <span className={styles.copy}>© 2024 IMPACTLAB.ENGINE_V4</span>
                </div>
            </footer>
        </div>
    );
};
