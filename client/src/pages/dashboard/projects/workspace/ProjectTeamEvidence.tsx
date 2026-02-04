import { Button } from '../../../../components/ui/Button';
import styles from './ProjectTeam.module.css';

export const ProjectTeam = () => {
    return (
        <div className={styles.container}>
            <div style={{ flex: 1 }}>
                <div className={styles.header}>
                    <div>
                        <h3>Project Team (12)</h3>
                        <p>Manage roles and permissions</p>
                    </div>
                    <div className={styles.actions}>
                        <input type="text" placeholder="Filter members..." className={styles.search} />
                        <Button>+ Invite Member</Button>
                    </div>
                </div>

                <div className={styles.table}>
                    <div className={styles.row}>
                        <div className={styles.userCell}>
                            <div className={styles.avatar}></div>
                            <div>
                                <h4>Alex Johnson</h4>
                                <span>alex@impactlab.org</span>
                            </div>
                        </div>
                        <div className={styles.roleCell}>
                            <span className={styles.roleBadgePrimary}>PRINCIPAL</span>
                        </div>
                        <div className={styles.permCell}>
                            <span className={styles.greenText}>✓ Accredited</span>
                        </div>
                        <div className={styles.actionCell}>
                            <button className={styles.editBtn}>Edit</button>
                        </div>
                    </div>

                    <div className={styles.row}>
                        <div className={styles.userCell}>
                            <div className={styles.avatar2}></div>
                            <div>
                                <h4>Elena Rodríguez</h4>
                                <span>elena@h2oproj.org</span>
                            </div>
                        </div>
                        <div className={styles.roleCell}>
                            <span className={styles.roleBadge}>FACILITADOR</span>
                        </div>
                        <div className={styles.permCell}>
                            <span className={styles.grayText}>Standard</span>
                        </div>
                        <div className={styles.actionCell}>
                            <button className={styles.editBtn}>Edit</button>
                        </div>
                    </div>
                </div>
            </div>

            <div className={styles.statsPanel}>
                <h4>Team Composition</h4>
                <div className={styles.statBig}>
                    <span>12</span>
                    <small>TOTAL MEMBERS</small>
                </div>
                <div className={styles.statBig}>
                    <span>842</span>
                    <small>IMPACT HOURS</small>
                </div>

                {/* Roles Breakdown */}
                <div className={styles.rolesBreakdown}>
                    <span className={styles.breakdownTitle}>ROLES BREAKDOWN</span>
                    <div className={styles.breakdownItem}>
                        <span><span className={`${styles.dot} ${styles.dotBlue}`}></span>Mentors</span>
                        <span>2</span>
                    </div>
                    <div className={styles.breakdownItem}>
                        <span><span className={`${styles.dot} ${styles.dotOrange}`}></span>Facilitators</span>
                        <span>4</span>
                    </div>
                    <div className={styles.breakdownItem}>
                        <span><span className={`${styles.dot} ${styles.dotGray}`}></span>Consultants</span>
                        <span>6</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

const ledgerData = [
    { hash: '0x7e8f9d2...', time: '2023-11-15 14:30 UTC', user: 'María G.', activity: 'Phase 1 Accredited', doc: false },
    { hash: '0x7e8f9d2...', time: '2023-11-15 14:30 UTC', user: 'María G.', activity: 'Phase 1 Accredited', doc: false },
    { hash: '0x7e8f9d2...', time: '2023-11-15 14:30 UTC', user: 'María G.', activity: 'Document Uploaded', doc: true },
    { hash: '0x7e8f9d2...', time: '2023-11-15 14:30 UTC', user: 'María G.', activity: 'Phase 1 Accredited', doc: false },
    { hash: '0x7e8f9d2...', time: '2023-11-15 14:30 UTC', user: 'María G.', activity: 'Document Uploaded', doc: true },
    { hash: '0x7e8f9d2...', time: '2023-11-15 14:30 UTC', user: 'María G.', activity: 'Phase 1 Accredited', doc: false },
    { hash: '0x7e8f9d2...', time: '2023-11-15 14:30 UTC', user: 'María G.', activity: 'Milestone Approved', doc: false },
];

export const ProjectEvidence = () => {
    return (
        <div>
            <h2 className={styles.pageTitle}>Project Traceability Ledger</h2>

            <div className={styles.evidenceContainer}>
                {/* Ledger Table */}
                <div className={styles.evidenceMain}>
                    <div className={styles.evidenceHeader}>
                        <span className={styles.colHash}>HASH ID</span>
                        <span className={styles.colTime}>TIMESTAMP</span>
                        <span className={styles.colUser}>AUTHORIZED BY</span>
                        <span className={styles.colActivity}>ACTIVITY</span>
                        <span className={styles.colStatus}>STATUS</span>
                    </div>

                    {ledgerData.map((item, i) => (
                        <div key={i} className={styles.evidenceRow}>
                            <span className={`${styles.colHash} ${styles.hashMono}`}>{item.hash}</span>
                            <span className={`${styles.colTime} ${styles.timeText}`}>{item.time}</span>
                            <div className={`${styles.colUser} ${styles.userWrapper}`}>
                                <div className={styles.miniAvatar}></div>
                                <span className={styles.userName}>{item.user}</span>
                            </div>
                            <span className={`${styles.colActivity} ${styles.activityText}`}>
                                {item.activity} {item.doc && <span className={styles.docLink}>Report.pdf</span>}
                            </span>
                            <div className={styles.colStatus}>
                                <span className={styles.verifiedBadge}>
                                    ✓ Verified by System
                                </span>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Sidebar Stats */}
                <div className={styles.evidenceSidebar}>
                    <div className={styles.sideCard}>
                        <h4 className={styles.sideTitle}>Project Stats</h4>
                        <div className={styles.sideStatRow}>
                            <span>Total Verified Entries:</span>
                            <span className={styles.statVal}>452</span>
                        </div>
                        <div className={styles.sideStatRow}>
                            <span>Last Entry:</span>
                            <span className={styles.statVal}>2 mins ago</span>
                        </div>
                        <div className={styles.sideStatRow}>
                            <span>Participants:</span>
                            <span className={styles.statVal}>25</span>
                        </div>
                        <div className={styles.sideStatRow}>
                            <span>Status:</span>
                            <span className={`${styles.statVal} ${styles.greenVal}`}>Active</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
