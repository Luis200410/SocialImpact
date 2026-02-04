import { useState } from 'react';
import { DashboardLayout } from '../../../components/layout/dashboard/DashboardLayout';
import { Button } from '../../../components/ui/Button';
import styles from './LearningCatalog.module.css';
import { Link } from 'react-router-dom';

const courses = [
    {
        id: 1,
        title: 'Formulación de Proyectos Sociales',
        level: 'INTRO',
        duration: '12 Horas',
        description: 'Metodologías ágiles para el diseño y estructuración de proyectos de alto impacto.',
        image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=800',
        tag: 'LEARNING LAB',
        levelColor: 'orange'
    },
    {
        id: 2,
        title: 'Finanzas para la Sostenibilidad',
        level: 'INTERMEDIO',
        duration: '8 Horas',
        description: 'Modelos de negocio híbridos y gestión financiera para organizaciones sociales.',
        image: 'https://images.unsplash.com/photo-1554224155-984063529017?auto=format&fit=crop&q=80&w=800',
        tag: 'LEARNING LAB',
        levelColor: 'yellow'
    },
    {
        id: 3,
        title: 'Comunicación Estratégica',
        level: 'AVANZADO',
        duration: '24 Horas',
        description: 'Domina el storytelling corporativo y la incidencia pública para causas sociales.',
        image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=800',
        tag: 'CO-LAB',
        levelColor: 'red'
    },
    {
        id: 4,
        title: 'Tecnología para el Impacto',
        level: 'INTRO',
        duration: '15 Horas',
        description: 'Herramientas digitales, automatización y medición de datos para ONGs.',
        image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800',
        tag: 'LEARNING LAB',
        levelColor: 'orange'
    },
    {
        id: 5,
        title: 'Liderazgo Colaborativo',
        level: 'INTERMEDIO',
        duration: '20 Horas',
        description: 'Gestión de equipos remotos y resolución de conflictos en entornos multiculturales.',
        image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=800',
        tag: 'IMPACT LAB',
        levelColor: 'yellow'
    },
    {
        id: 6,
        title: 'Escalamiento de Impacto',
        level: 'AVANZADO',
        duration: '30 Horas',
        description: 'Estrategias para expandir soluciones locales a nivel regional y global.',
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
        tag: 'LEARNING LAB',
        levelColor: 'red'
    }
];

export const LearningCatalog = () => {
    return (
        <DashboardLayout>
            <div className={styles.container}>
                <div className={styles.header}>
                    <div>
                        <h1 className={styles.title}>Advanced Learning Lab Catalog</h1>
                        <p className={styles.subtitle}>Explora cursos especializados diseñados para potenciar tu impacto social.</p>
                    </div>
                    {/* Search is handled by DashboardLayout globally based on design, 
                but image shows local search. We can keep global or add local depending on interaction.
                Adding local search to match image exactly.
            */}
                    <div className={styles.searchBox}>
                        <span className={styles.searchIcon}>🔍</span>
                        <input type="text" placeholder="Buscar cursos..." className={styles.searchInput} />
                    </div>
                </div>

                {/* Filters */}
                <div className={styles.filtersWrapper}>
                    <div className={styles.filterGroup}>
                        <label>LAB</label>
                        <select><option>Todos los Labs</option></select>
                    </div>
                    <div className={styles.filterGroup}>
                        <label>NIVEL</label>
                        <select><option>Todos los Niveles</option></select>
                    </div>
                    <div className={styles.filterGroup}>
                        <label>FASE</label>
                        <select><option>Todas las Fases</option></select>
                    </div>
                    <div className={styles.filterGroup}>
                        <label>PÚBLICO OBJETIVO</label>
                        <select><option>Todos</option></select>
                    </div>
                    <div className={styles.filterAction}>
                        <button className={styles.filterBtn}>
                            <span className={styles.filterIcon}>⚡</span> Filtrar
                        </button>
                    </div>
                </div>

                {/* Grid */}
                <div className={styles.grid}>
                    {courses.map(course => (
                        <div key={course.id} className={styles.card}>
                            <div className={styles.cardImageWrapper}>
                                <img src={course.image} alt={course.title} className={styles.cardImage} />
                                <span className={styles.cardTag}>{course.tag}</span>
                            </div>
                            <div className={styles.cardContent}>
                                <div className={styles.metaRow}>
                                    <span className={`${styles.levelBadge} ${styles[course.levelColor]}`}>
                                        {course.level}
                                    </span>
                                    <span className={styles.duration}>🕒 {course.duration}</span>
                                </div>
                                <h3 className={styles.cardTitle}>{course.title}</h3>
                                <p className={styles.cardDesc}>{course.description}</p>

                                <div className={styles.cardActions}>
                                    <Link to={`/dashboard/learning/${course.id}`} className={styles.detailLink}>
                                        Ver Detalle
                                    </Link>
                                    <Link to={`/dashboard/learning/${course.id}/play`}>
                                        <Button className={styles.continueBtn}>Continuar</Button>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </DashboardLayout>
    );
};
