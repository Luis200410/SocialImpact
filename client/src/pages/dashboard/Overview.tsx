import { Button } from '../../components/ui/Button';
import { DashboardLayout } from '../../components/layout/dashboard/DashboardLayout';
import styles from './Overview.module.css';

export const Overview = () => {
    return (
        <DashboardLayout>
            <div className={styles.gridContainer}>

                {/* 1. PROFILE CARD */}
                <div className={`${styles.card} ${styles.profileCard}`}>
                    <div className={styles.profileRow}>
                        <div className={styles.avatarLarge}></div>
                        <div className={styles.profileMain}>
                            <div className={styles.nameRow}>
                                <h2>Alex Johnson</h2>
                                <span className={styles.badgeBlue}>✔ Mentor Principal</span>
                            </div>
                            <p className={styles.roleText}>Senior Sustainability Consultant • San Francisco, CA</p>
                            <div className={styles.tagRow}>
                                <span className={styles.tag}>🌱 Sustainability</span>
                                <span className={styles.tag}>🚀 Leadership</span>
                                <span className={styles.tag}>🎓 Education</span>
                            </div>
                        </div>
                        <button className={styles.editBtn}>Edit Profile</button>
                    </div>
                </div>

                {/* 2. ACTIVITY HEATMAP */}
                <div className={`${styles.card} ${styles.heatmapCard}`}>
                    <h3 className={styles.cardTitle}>Impact Hours</h3>
                    <div className={styles.heatmapWrapper}>
                        {/* Placeholder for the complex grid visual */}
                        <div className={styles.fakeHeatmap}>
                            {Array.from({ length: 126 }).map((_, i) => (
                                <div
                                    key={i}
                                    className={styles.heatCell}
                                    style={{ opacity: Math.random() * 0.8 + 0.2 }}
                                ></div>
                            ))}
                        </div>
                        <div className={styles.legend}>
                            <span>Activity Heatmap</span>
                            <span>Low ■ ■ ■ ■ ■ High</span>
                        </div>
                    </div>
                </div>

                {/* 3. PENDING ACTIONS */}
                <div className={`${styles.card} ${styles.actionsCard}`}>
                    <div className={styles.cardHeader}>
                        <h3 className={styles.cardTitle}>✔ Pending Actions</h3>
                        <span className={styles.badgeCount}>3 New</span>
                    </div>

                    <div className={styles.actionList}>
                        <div className={styles.actionItem}>
                            <div className={`${styles.iconCircle} ${styles.blueIcon}`}>📄</div>
                            <div className={styles.actionInfo}>
                                <h4>Review Mentee Agreement <span className={styles.tagRed}>High</span></h4>
                                <p>Submitted by Sarah Connor • Pending since yesterday</p>
                            </div>
                            <div className={styles.actionButtons}>
                                <Button size="sm">Approve</Button>
                                <button className={styles.dismissBtn}>Dismiss</button>
                            </div>
                        </div>

                        <div className={styles.actionItem}>
                            <div className={`${styles.iconCircle} ${styles.orangeIcon}`}>🕒</div>
                            <div className={styles.actionInfo}>
                                <h4>Approve Timesheet (Wk 42) <span className={styles.tagYellow}>Medium</span></h4>
                                <p>Project: Clean Water Initiative • 4.5 Hours</p>
                            </div>
                            <div className={styles.actionButtons}>
                                <Button size="sm">Approve</Button>
                                <button className={styles.dismissBtn}>Dismiss</button>
                            </div>
                        </div>

                        <div className={styles.actionItem}>
                            <div className={`${styles.iconCircle} ${styles.purpleIcon}`}>🏆</div>
                            <div className={styles.actionInfo}>
                                <h4>New Badge Available: Leadership I <span className={styles.tagBlue}>Low</span></h4>
                                <p>Claim your badge for completing the mentorship program.</p>
                            </div>
                            <div className={styles.actionButtons}>
                                <Button size="sm">Approve</Button>
                                <button className={styles.dismissBtn}>Dismiss</button>
                            </div>
                        </div>
                    </div>

                    <div className={styles.viewAll}>View All Tasks</div>
                </div>

                {/* 4. NETWORK WIDGET (Right Column) */}
                <div className={`${styles.card} ${styles.networkCard}`}>
                    <div className={styles.cardHeader}>
                        <h3 className={styles.cardTitle}>My Network</h3>
                        <span className={styles.dots}>•••</span>
                    </div>
                    <div className={styles.networkList}>
                        <div className={styles.netItem}>
                            <div className={styles.xsAvatar}></div>
                            <p><b>Sarah Connor</b> uploaded <b>Project</b><br /><span className={styles.timeAgo}>23 mins ago</span></p>
                        </div>
                        <div className={styles.netItem}>
                            <div className={styles.xsAvatar}></div>
                            <p><b>John Doe</b> earned a <b>Badge</b><br /><span className={styles.timeAgo}>3 months ago</span></p>
                        </div>
                        <div className={styles.netItem}>
                            <div className={styles.xsAvatar}></div>
                            <p><b>Emily Chen</b> scheduled a session<br /><span className={styles.timeAgo}>2 hours ago</span></p>
                        </div>
                    </div>
                </div>

                {/* 5. BADGES WIDGET */}
                <div className={`${styles.card} ${styles.badgesCard}`}>
                    <div className={styles.badgesContent}>
                        <div>
                            <h4 className={styles.smallTitle}>Badges Earned</h4>
                            <div className={styles.bigNumber}>12 <span className={styles.master}>Master</span></div>
                            <div className={styles.stars}>★★★★☆</div>
                        </div>
                        <div className={styles.trophyIcon}>🏆</div>
                    </div>
                </div>

                {/* 6. UPCOMING SESSIONS */}
                <div className={`${styles.card} ${styles.sessionsCard}`}>
                    <h3 className={styles.cardTitle}>Upcoming Sessions</h3>
                    <div className={styles.sessionList}>
                        <div className={styles.sessionItem}>
                            <div className={styles.dateBox}>
                                <span>OCT</span><b>24</b>
                            </div>
                            <div>
                                <h4>Weekly Sync: Operations</h4>
                                <p>10:00 AM - 11:00 AM</p>
                                <div className={styles.miniUser}>👤 with Sarah</div>
                            </div>
                        </div>
                        <div className={styles.sessionItem}>
                            <div className={styles.dateBox}>
                                <span>OCT</span><b>26</b>
                            </div>
                            <div>
                                <h4>Project Review</h4>
                                <p>02:30 PM - 03:30 PM</p>
                                <div className={styles.miniUser}>👥 Team Meeting</div>
                            </div>
                        </div>
                    </div>
                    <button className={styles.outlineFullBtn}>Schedule New</button>
                </div>

                {/* 7. FEATURED COURSE (Full Width) */}
                <div className={`${styles.card} ${styles.courseCard}`}>
                    <div className={styles.courseTag}>Featured Course</div>
                    <h2 className={styles.courseTitle}>Sustainable Leadership 101</h2>
                    <p>Learn how to drive impact in your community through effective leadership</p>
                </div>

            </div>
        </DashboardLayout>
    );
};
