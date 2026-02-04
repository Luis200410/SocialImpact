import { Link, useLocation, Outlet, useParams } from 'react-router-dom';
import { DashboardLayout } from '../../../../components/layout/dashboard/DashboardLayout';
import { Button } from '../../../../components/ui/Button';
import styles from './ProjectLayout.module.css';

export const ProjectLayout = () => {
    const { id } = useParams();
    const location = useLocation();

    // Determine active tab based on path
    const isActive = (path: string) => {
        const fullPath = `/dashboard/projects/${id}${path}`;
        // approximate match for index route or exact match for others
        if (path === '' && location.pathname === `/dashboard/projects/${id}`) return true;
        return location.pathname === fullPath;
    };

    return (
        <DashboardLayout>
            <div className={styles.workspaceContainer}>
                {/* Project Header */}
                <div className={styles.projectHeader}>
                    <div className={styles.breadcrumbRow}>
                        <span className={styles.crumb}>Co-Lab</span>
                        <span className={styles.separator}>›</span>
                        <h1 className={styles.projectName}>Iniciativa Agua Limpia - FASE 2</h1>
                        <span className={styles.statusBadge}>In Progress</span>
                    </div>

                    <div className={styles.headerActions}>
                        <div className={styles.iconBtn}>🔍</div>
                        <div className={styles.iconBtn}>⚙</div>
                        <Button className={styles.shareBtn}>Share Report</Button>
                    </div>
                </div>

                {/* Tabs */}
                <div className={styles.tabsContainer}>
                    <Link to={`/dashboard/projects/${id}`} className={`${styles.tab} ${isActive('') ? styles.activeTab : ''}`}>
                        Dashboard
                    </Link>
                    <Link to={`/dashboard/projects/${id}/tasks`} className={`${styles.tab} ${isActive('/tasks') ? styles.activeTab : ''}`}>
                        Tasks
                    </Link>
                    <Link to={`/dashboard/projects/${id}/team`} className={`${styles.tab} ${isActive('/team') ? styles.activeTab : ''}`}>
                        Team
                    </Link>
                    <Link to={`/dashboard/projects/${id}/evidence`} className={`${styles.tab} ${isActive('/evidence') ? styles.activeTab : ''}`}>
                        Evidence Log
                    </Link>
                </div>

                {/* Content Area */}
                <div className={styles.contentArea}>
                    <Outlet />
                </div>
            </div>
        </DashboardLayout>
    );
};
