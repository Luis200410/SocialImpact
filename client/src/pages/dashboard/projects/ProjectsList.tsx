import { Link } from 'react-router-dom';
import { DashboardLayout } from '../../../components/layout/dashboard/DashboardLayout';
import { Button } from '../../../components/ui/Button';
import styles from './ProjectsList.module.css';

const projects = [
    {
        id: 1,
        title: 'Iniciativa Agua Limpia',
        role: 'MENTOR',
        status: 'EN CURSO',
        description: 'Implementación de sistemas de filtrado ecológico en comunidades rurales.',
        progress: 65,
        members: 4,
        updated: 'Actualizado hoy',
        avatars: ['https://i.pravatar.cc/150?u=1', 'https://i.pravatar.cc/150?u=2']
    },
    {
        id: 2,
        title: 'Reforestación Urbana',
        role: 'FACILITADOR',
        status: 'EN CURSO',
        description: 'Programa de plantación masiva de especies nativas en parques metropolitanos.',
        progress: 42,
        members: 12,
        updated: 'Ayer',
        avatars: ['https://i.pravatar.cc/150?u=3', 'https://i.pravatar.cc/150?u=4']
    },
    {
        id: 3,
        title: 'EduTech Voluntariado',
        role: 'MENTOR',
        status: 'COMPLETADO',
        description: 'Talleres de alfabetización digital para adultos mayores y jóvenes en riesgo.',
        progress: 100,
        members: 8,
        updated: 'Hace 2 meses',
        avatars: ['https://i.pravatar.cc/150?u=5', 'https://i.pravatar.cc/150?u=6']
    },
    {
        id: 4,
        title: 'Energía Solar Rural',
        role: 'FACILITADOR',
        status: 'EN CURSO',
        description: 'Instalación de paneles fotovoltaicos en escuelas de zonas de difícil acceso.',
        progress: 15,
        members: 2,
        updated: 'Hace 3 días',
        avatars: ['https://i.pravatar.cc/150?u=7', 'https://i.pravatar.cc/150?u=8']
    }
];

export const ProjectsList = () => {
    return (
        <DashboardLayout>
            <div className={styles.container}>
                <div className={styles.header}>
                    <div>
                        <h1 className={styles.pageTitle}>Mis Proyectos</h1>
                        <p className={styles.pageSubtitle}>Gestiona y monitorea tus colaboraciones activas.</p>
                    </div>

                    <div className={styles.actions}>
                        <div className={styles.searchWrapper}>
                            <span className={styles.searchIcon}>🔍</span>
                            <input type="text" placeholder="Buscar proyecto..." className={styles.searchInput} />
                        </div>
                        <button className={styles.filterBtn}>
                            <span className={styles.icon}>⚡</span> Filtros
                        </button>
                        <Button className={styles.newBtn}>+ Nuevo Proyecto</Button>
                    </div>
                </div>

                {/* Summary Cards */}
                <div className={styles.statsRow}>
                    <div className={styles.statCard}>
                        <div className={styles.statTop}>
                            <div className={`${styles.iconCircle} ${styles.blueIcon}`}>💼</div>
                            <span className={`${styles.trend} ${styles.positive}`}>↗ +12%</span>
                        </div>
                        <span className={styles.statLabel}>Proyectos Activos</span>
                        <div className={styles.statValue}>24</div>
                    </div>

                    <div className={styles.statCard}>
                        <div className={styles.statTop}>
                            <div className={`${styles.iconCircle} ${styles.orangeIcon}`}>🕒</div>
                            <span className={`${styles.trend} ${styles.positive}`}>↗ +8%</span>
                        </div>
                        <span className={styles.statLabel}>Impacto Total Acumulado (Horas)</span>
                        <div className={styles.statValue}>1,280</div>
                    </div>

                    <div className={styles.statCard}>
                        <div className={styles.statTop}>
                            <div className={`${styles.iconCircle} ${styles.purpleIcon}`}>🛡</div>
                            <span className={styles.trend}>Total</span>
                        </div>
                        <span className={styles.statLabel}>Certificaciones de Proyecto</span>
                        <div className={styles.statValue}>15</div>
                    </div>
                </div>

                {/* Projects Grid */}
                <div className={styles.grid}>
                    {projects.map(project => (
                        <div key={project.id} className={styles.projectCard}>
                            <div className={styles.cardHeader}>
                                <div className={styles.tags}>
                                    <span className={`${styles.roleTag} ${styles[project.role]}`}>{project.role}</span>
                                    <span className={`${styles.statusTag} ${styles[project.status.replace(' ', '')]}`}>{project.status}</span>
                                </div>
                                <span className={styles.moreOptions}>⋮</span>
                            </div>

                            <h3 className={styles.projectTitle}>{project.title}</h3>
                            <p className={styles.projectDesc}>{project.description}</p>

                            <div className={styles.progressSection}>
                                <div className={styles.progressLabels}>
                                    <span>PROGRESO</span>
                                    <span className={project.progress === 100 ? styles.textSuccess : ''}>{project.progress}%</span>
                                </div>
                                <div className={styles.progressBar}>
                                    <div
                                        className={`${styles.progressFill} ${project.progress === 100 ? styles.fillSuccess : ''}`}
                                        style={{ width: `${project.progress}%` }}
                                    ></div>
                                </div>
                            </div>

                            <div className={styles.cardFooter}>
                                <div className={styles.avatars}>
                                    {project.avatars.map((av, i) => (
                                        <img key={i} src={av} alt="Member" className={styles.avatar} />
                                    ))}
                                    <div className={styles.avatarMore}>+{project.members}</div>
                                </div>
                                <span className={styles.updatedText}>{project.updated}</span>
                            </div>

                            <Link to={`/dashboard/projects/${project.id}`} className={styles.cardAction}>
                                <Button variant="outline" className={styles.viewBtn}>Ver Espacio de Trabajo</Button>
                            </Link>
                        </div>
                    ))}

                    {/* Join New Project Card */}
                    <div className={styles.joinCard}>
                        <div className={styles.plusCircle}>+</div>
                        <h3>Unirse a un nuevo proyecto</h3>
                        <p>Explora el catálogo de iniciativas y contribuye con tu talento.</p>
                        <Link to="/dashboard/learning" className={styles.exploreLink}>
                            Explorar Catálogo →
                        </Link>
                    </div>
                </div>

            </div>
        </DashboardLayout>
    );
};
