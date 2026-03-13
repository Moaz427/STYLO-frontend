import { Link } from 'react-router-dom';

export default function About() {

    const stats = [
        { value: '500+', label: 'Curated Pieces' },
        { value: '10K+', label: 'Global Clients' },
        { value: '5+', label: 'Years of Excellence' },
        { value: '100%', label: 'Authenticity' },
    ];

    return (
        <div style={{ background: 'var(--stylo-bg)' }}>
            {/* HERO */}
            <section style={{
                background: 'linear-gradient(to bottom, var(--stylo-bg-alt) 0%, var(--stylo-bg) 100%)',
                padding: '160px 0 100px',
                position: 'relative',
                overflow: 'hidden',
                borderBottom: '1px solid var(--stylo-border)'
            }}>
                <div style={{ position: 'absolute', top: '-20%', right: '-10%', width: '50vw', height: '50vw', background: 'radial-gradient(circle, rgba(62,142,237,0.05) 0%, transparent 70%)', borderRadius: '50%' }} />
                <div className="container text-center position-relative animate-fade-up">
                    <span className="stylo-badge mb-4 bg-white" style={{ boxShadow: 'var(--shadow-sm)', fontSize: '0.85rem' }}>ELEVATING EVERYDAY STYLE</span>
                    <h1 className="fw-bolder mb-4 text-dark" style={{ fontSize: '5rem', letterSpacing: '-2px', lineHeight: 1 }}>
                        Redefining<br />Modern <span style={{ color: 'var(--stylo-accent)' }}>Elegance.</span>
                    </h1>
                    <p className="text-muted fw-medium" style={{ fontSize: '1.25rem', maxWidth: '600px', margin: '0 auto', lineHeight: '1.8' }}>
                        We believe fashion is more than clothing — it's an architecture of identity, 
                        a feeling, and a meticulously crafted lifestyle.
                    </p>
                </div>
            </section>

            {/* THE VISION */}
            <section className="py-5" style={{ padding: '120px 0' }}>
                <div className="container">
                    <div className="row align-items-center g-5">
                        <div className="col-lg-6 position-relative animate-fade-up">
                            <div style={{
                                width: '100%',
                                paddingTop: '120%', /* 5:6 aspect ratio */
                                background: 'url(https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=1471&auto=format&fit=crop) center/cover',
                                borderRadius: '40px',
                                boxShadow: 'var(--shadow-xl)',
                                position: 'relative',
                                zIndex: 2
                            }} />
                            <div style={{
                                position: 'absolute',
                                bottom: '-40px',
                                right: '-40px',
                                width: '60%',
                                paddingTop: '80%',
                                background: 'url(https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1470&auto=format&fit=crop) center/cover',
                                borderRadius: '32px',
                                boxShadow: 'var(--shadow-lg)',
                                border: '12px solid var(--stylo-bg)',
                                zIndex: 3
                            }} className="d-none d-lg-block" />
                        </div>
                        <div className="col-lg-6 ps-lg-5 animate-fade-up animate-delay-200" style={{ paddingLeft: '80px' }}>
                            <h2 className="fw-bolder mb-4 text-dark" style={{ fontSize: '3rem', letterSpacing: '-1.5px' }}>The STYLO Standard</h2>
                            <p className="text-muted mb-4" style={{ lineHeight: '2', fontSize: '1.15rem' }}>
                                Founded with an uncompromising vision, STYLO exists to bridge the gap between high-end luxury aesthetics and everyday accessibility. We curate the finest collections for those who understand that style is an investment in oneself.
                            </p>
                            <p className="text-muted mb-5" style={{ lineHeight: '2', fontSize: '1.15rem' }}>
                                From casual silhouettes to bold statement pieces, every item in our atelier is handpicked by our fashion directors to ensure you always command the room effortlessly.
                            </p>
                            
                            <div className="row g-4 mt-2">
                                <div className="col-sm-6">
                                    <h4 className="fw-bold mb-2 text-dark" style={{ fontSize: '1.5rem' }}>Design First</h4>
                                    <p className="text-muted fw-medium" style={{ lineHeight: 1.6 }}>We prioritize immaculate cuts, premium fabrics, and timeless design over fleeting trends.</p>
                                </div>
                                <div className="col-sm-6">
                                    <h4 className="fw-bold mb-2 text-dark" style={{ fontSize: '1.5rem' }}>Ethical Craft</h4>
                                    <p className="text-muted fw-medium" style={{ lineHeight: 1.6 }}>Partnering exclusively with ateliers that uphold the highest standards of artisan crafting.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* IMPACT STATS */}
            <section className="py-5" style={{ background: 'var(--stylo-dark)', color: 'black' }}>
                <div className="container py-5">
                    <div className="row g-5 text-center">
                        {stats.map((stat, idx) => (
                            <div key={idx} className="col-6 col-lg-3 animate-fade-up" style={{ animationDelay: `${idx * 100}ms` }}>
                                <h2 className="fw-bolder mb-3" style={{ fontSize: '4rem', letterSpacing: '-2px', color: 'var(--stylo-accent)' }}>{stat.value}</h2>
                                <p className="fw-bold text-uppercase" style={{ letterSpacing: '2px', fontSize: '0.85rem', color: 'rgba(0, 0, 0, 0.7)' }}>{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>


            {/* CALL TO ACTION */}
            <section style={{ padding: '120px 0', background: 'linear-gradient(135deg, white 0%, var(--stylo-bg-alt) 100%)', borderTop: '1px solid var(--stylo-border)' }}>
                <div className="container text-center animate-fade-up">
                    <h2 className="fw-bolder mb-4 text-dark" style={{ fontSize: '4rem', letterSpacing: '-1.5px' }}>Step into STYLO.</h2>
                    <p className="text-muted fw-medium mb-5 mx-auto" style={{ fontSize: '1.25rem', maxWidth: '600px' }}>
                        Experience the collection firsthand. Discover pieces that speak to your aesthetic identity.
                    </p>
                    <Link to="/products" className="btn-accent" style={{ padding: '20px 48px', fontSize: '1.2rem', borderRadius: '50px' }}>
                        Explore the Collection
                    </Link>
                </div>
            </section>
        </div>
    );
}