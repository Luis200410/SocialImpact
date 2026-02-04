import { DashboardLayout } from '../../components/layout/dashboard/DashboardLayout';
import { Button } from '../../components/ui/Button';
import styles from './ProfileView.module.css';

export const ProfileView = () => {
    return (
        <DashboardLayout>
            <div className={styles.container}>
                <div className={styles.header}>
                    <h1 className={styles.title}>Mi Perfil de Impacto</h1>
                    <Button variant="outline">Editar Perfil</Button>
                </div>

                <div className={styles.profileCard}>
                    <div className={styles.cardHeader}>
                        <div className={styles.avatarLarge}></div>
                        <div className={styles.profileInfo}>
                            <h2 className={styles.profileName}>Dr. Javier Pérez</h2>
                            <span className={styles.roleTag}>FACILITADOR SENIOR</span>
                        </div>
                        <div className={styles.qrCode}>QR</div>
                    </div>

                    <div className={styles.profileTags}>
                        <span className={styles.darkTag}>Innovación Social</span>
                        <span className={styles.darkTag}>Economía Circular</span>
                        <span className={styles.darkTag}>EdTech</span>
                    </div>

                    <div className={styles.statsGrid}>
                        <div className={styles.statItem}>
                            <div className={styles.statLabel}>VERIFICACIONES</div>
                            <div className={styles.statValueGreen}>12 ADQUIRIDAS</div>
                        </div>
                        <div className={styles.statItem}>
                            <div className={styles.statLabel}>CONFIANZA</div>
                            <div className={styles.statValueOrange}>98.2%</div>
                        </div>
                    </div>

                    <div className={styles.divider}></div>

                    <div className={styles.publicSection}>
                        <div className={styles.publicInfo}>
                            <h4>Perfil Público Activo</h4>
                            <p>Tu perfil es visible para partners y el nodo global.</p>
                        </div>
                        <div className={styles.toggleActive}></div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
};
