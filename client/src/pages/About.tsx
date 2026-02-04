import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { AboutHero } from '../components/sections/about/AboutHero';
import { Values } from '../components/sections/about/Values';
import { History } from '../components/sections/about/History';
import { Team } from '../components/sections/about/Team';
import { GlobalImpact } from '../components/sections/GlobalImpact'; // Reusing this as it fits the "Ready to generate impact" bottom section style

export const About = () => {
    return (
        <div className="about">
            <Header />
            <main>
                <AboutHero />
                <Values />
                <History />
                <Team />
                {/* Reusing Global CTA style from Home or GlobalImpact component if it fits, 
                    the image shows a specific "Listo para generar impacto" large dark CTA. 
                    I'll add a specific CTA for this page if needed, but GlobalImpact 
                    component is close. 
                    
                    Actually, let's create a dedicated CTA component for reuse.
                    For now, I will use a placeholder or reuse GlobalImpact.
                    The image has a "Listo para generar impacto?" section at the bottom.
                    This looks like a standard CTA footer.
                */}
                <div style={{ backgroundColor: '#1A1A2E', padding: '80px 0', textAlign: 'center', color: 'white' }}>
                    <div className="container">
                        <h2 style={{ fontSize: '2.5rem', marginBottom: '16px' }}>¿Listo para generar impacto?</h2>
                        <p style={{ marginBottom: '32px', color: '#ccc' }}>Únete a la comunidad de innovadores sociales más grande de la región</p>
                        <div style={{ display: 'flex', justifyContent: 'center', gap: '16px' }}>
                            <button style={{ backgroundColor: '#F37D30', color: 'white', padding: '12px 32px', borderRadius: '50px', border: 'none', fontWeight: 'bold', fontSize: '1rem', cursor: 'pointer' }}>Comienza Ahora</button>
                            <button style={{ backgroundColor: 'transparent', color: 'white', border: '1px solid white', padding: '12px 32px', borderRadius: '50px', fontWeight: 'bold', fontSize: '1rem', cursor: 'pointer' }}>Habla con un experto</button>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
};
