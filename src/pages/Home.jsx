import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getFeaturedProducts } from '../services/api';
import ProductCard from '../components/Productcard';

export default function Home() {
    const [featured, setFeatured] = useState([]);

    useEffect(() => {
        getFeaturedProducts().then(r => setFeatured(r.data));
    }, []);

    return (
        <div style={{ background: 'var(--stylo-bg)' }}>
            {/* HERO */}
            <section style={{
                minHeight: '100vh',
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                overflow: 'hidden',
                paddingTop: '80px',
                background: 'linear-gradient(135deg, var(--stylo-bg) 0%, var(--stylo-blue-light) 100%)'
            }}>
                {/* Decorative background circle */}
                <div style={{
                    position: 'absolute',
                    top: '-10%',
                    right: '-10%',
                    width: '60vw',
                    height: '60vw',
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(62,142,237,0.08) 0%, transparent 60%)',
                    zIndex: 0
                }} />

                <div className="container position-relative z-1 animate-fade-up">
                    <div className="row align-items-center g-5">
                        <div className="col-lg-6">
                            <div className="d-inline-block mb-4">
                                <span className="stylo-badge" style={{ padding: '8px 20px', fontSize: '0.85rem' }}>
                                    <i className="fa-solid fa-sparkles me-2"></i> New Collection 2025
                                </span>
                            </div>
                            <h1 className="display-2 fw-bolder mb-4 text-dark" style={{ letterSpacing: '-2px', lineHeight: 1.1 }}>
                                Define Your <br />
                                <span style={{ color: 'var(--stylo-accent)', position: 'relative' }}>
                                    Signature
                                </span> Style.
                            </h1>
                            <p className="lead text-muted mb-5" style={{ fontSize: '1.25rem', maxWidth: '480px' }}>
                                Discover curated aesthetics with our premium apparel. Impeccable quality tailored for the modern individual.
                            </p>
                            <div className="d-flex flex-wrap gap-4 mt-2">
                                <Link 
                                    to="/products" 
                                    className="btn-accent d-flex align-items-center gap-2" 
                                    style={{ 
                                        padding: '18px 48px', 
                                        fontSize: '1.15rem',
                                        borderRadius: '50px',
                                        boxShadow: '0 10px 30px rgba(62, 142, 237, 0.4)',
                                        transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                                        textDecoration: 'none'
                                    }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.transform = 'translateY(-4px)';
                                        e.currentTarget.style.boxShadow = '0 15px 40px rgba(62, 142, 237, 0.5)';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.transform = 'translateY(0)';
                                        e.currentTarget.style.boxShadow = '0 10px 30px rgba(62, 142, 237, 0.4)';
                                    }}
                                >
                                    Explore Collection <i className="fa-solid fa-arrow-right ms-1"></i>
                                </Link>
                                <Link 
                                    to="/products?gender=women" 
                                    className="d-flex align-items-center gap-2 bg-white text-dark fw-bold" 
                                    style={{ 
                                       padding: '18px 48px', 
                                        fontSize: '1.15rem',
                                        borderRadius: '50px',
                                        boxShadow: '0 10px 30px rgba(62, 142, 237, 0.4)',
                                        transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                                        textDecoration: 'none'
                                    }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.transform = 'translateY(-4px)';
                                        e.currentTarget.style.boxShadow = '0 15px 40px rgba(62, 142, 237, 0.5)';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.transform = 'translateY(0)';
                                        e.currentTarget.style.boxShadow = '0 10px 30px rgba(62, 142, 237, 0.4)';
                                    }}
                                >
                                    Women's Exclusives
                                </Link>
                            </div>

                            <div className="mt-5 pt-3 d-flex align-items-center gap-4">
                                <div>
                                    <h3 className="fw-bolder mb-0 text-dark">500+</h3>
                                    <p className="text-muted small mb-0 fw-medium">Premium Items</p>
                                </div>
                                <div style={{ width: '1px', height: '40px', background: 'var(--stylo-border)' }} />
                                <div>
                                    <h3 className="fw-bolder mb-0 text-dark">4.9/5</h3>
                                    <p className="text-muted small mb-0 fw-medium">Customer Rating</p>
                                </div>
                                <div style={{ width: '1px', height: '40px', background: 'var(--stylo-border)' }} />
                                <div>
                                    <h3 className="fw-bolder mb-0 text-dark">24H</h3>
                                    <p className="text-muted small mb-0 fw-medium">Fast Shipping</p>
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-6 d-none d-lg-block position-relative">
                            <div
                                className="position-relative"
                                style={{
                                height: "600px",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                }}
                            >
                                <div
                                style={{
                                    width: "450px",
                                    height: "570px",
                                    boxShadow: "0 25px 50px -12px rgba(62,142,237,0.3)",
                                    position: "relative",
                                    overflow: "hidden"
                                }}
                                >
                                <img
                                    src="https://americanmadness.co.uk/cdn/shop/files/IMG_0293_2_1420x.jpg?v=1643890172"
                                    alt="Elegant Fashion Style"
                                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                                />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CATEGORIES */}
            <section className="py-5" style={{ marginTop: '80px', marginBottom: '40px' }}>
                <div className="container">
                    <div className="text-center mb-5 pb-4 animate-fade-up">
                        <h2 className="stylo-section-title">Elevate Your Wardrobe</h2>
                        <p className="stylo-section-subtitle mx-auto">Explore our carefully curated categories designed to bring out your best look for any occasion.</p>
                    </div>

                    <div className="row g-4">
                        <div className="col-lg-6">
  <Link to="/products?gender=men" style={{ textDecoration: 'none' }}>
    <div
      style={{
        height: '400px',
        borderRadius: '32px',
        position: 'relative',
        overflow: 'hidden',
        background: 'var(--stylo-accent-light)', // same light background
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        padding: '48px',
        border: '1px solid var(--stylo-border)',
      }}
      className="category-block shadow-lg"
    >
      <div
        style={{
          position: 'absolute',
          top: 0,
          right: 0,
          bottom: 0,
          left: 0,
          background: 'radial-gradient(circle at top right, rgba(255,255,255,0.8) 0%, transparent 70%)',
          transition: 'all 0.5s ease',
          zIndex: 0,
        }}
        className="bg-gradient-overlay"
      />

      <div style={{ position: 'relative', zIndex: 1 }}>
        <span
          style={{
            display: 'inline-block',
            padding: '8px 16px',
            background: 'white',
            borderRadius: '50px',
            fontSize: '0.85rem',
            fontWeight: 600,
            marginBottom: '20px',
            letterSpacing: '1px',
            color: 'var(--stylo-dark)',
            boxShadow: 'var(--shadow-sm)',
          }}
        >
          MEN
        </span>

        <h3
          style={{
            fontSize: '2.5rem',
            fontWeight: 800,
            marginBottom: '16px',
            color: 'var(--stylo-dark)',
          }}
        >
          Sharp & Modern
        </h3>

        <p
          style={{
            color: 'var(--stylo-text)',
            fontSize: '1.1rem',
            marginBottom: '32px',
            maxWidth: '80%',
          }}
        >
          Discover impeccably tailored pieces that fuse timeless masculinity with contemporary design.
        </p>

        <div
          className="d-flex align-items-center gap-2 text-dark fw-bold"
          style={{ fontSize: '1.1rem' }}
        >
          Shop Men's <span style={{ transition: 'transform 0.3s' }} className="arrow-icon">→</span>
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          top: '-10%',
          right: '-5%',
          fontSize: '18rem',
          opacity: 0.1,
          transform: 'rotate(-15deg)',
          pointerEvents: 'none',
        }}
      >
        <i className="fa-solid fa-person"></i>
      </div>
    </div>
  </Link>
</div>

                        <div className="col-lg-6">
                            <Link to="/products?gender=women" style={{ textDecoration: 'none' }}>
                                <div style={{
                                    height: '400px',
                                    borderRadius: '32px',
                                    position: 'relative',
                                    overflow: 'hidden',
                                    background: 'var(--stylo-accent-light)',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    justifyContent: 'flex-end',
                                    padding: '48px',
                                    border: '1px solid var(--stylo-border)'
                                }} className="category-block shadow-lg">
                                    <div style={{
                                        position: 'absolute', top: 0, right: 0, bottom: 0, left: 0,
                                        background: 'radial-gradient(circle at top right, rgba(255,255,255,0.8) 0%, transparent 70%)',
                                        transition: 'all 0.5s ease',
                                        zIndex: 0
                                    }} className="bg-gradient-overlay" />

                                    <div style={{ position: 'relative', zIndex: 1 }}>
                                        <span style={{ display: 'inline-block', padding: '8px 16px', background: 'white', borderRadius: '50px', fontSize: '0.85rem', fontWeight: 600, marginBottom: '20px', letterSpacing: '1px', color: 'var(--stylo-dark)', boxShadow: 'var(--shadow-sm)' }}>WOMEN</span>
                                        <h3 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '16px', color: 'var(--stylo-dark)' }}>Elegance Redefined</h3>
                                        <p style={{ color: 'var(--stylo-text)', fontSize: '1.1rem', marginBottom: '32px', maxWidth: '80%' }}>Explore fluid silhouettes and striking details crafted to empower your individual grace.</p>
                                        <div className="d-flex align-items-center gap-2 text-dark fw-bold" style={{ fontSize: '1.1rem' }}>
                                            Shop Women's <span style={{ transition: 'transform 0.3s' }} className="arrow-icon">→</span>
                                        </div>
                                    </div>
                                    <div style={{ position: 'absolute', top: '-10%', right: '-5%', fontSize: '18rem', opacity: 0.1, transform: 'rotate(-15deg)', pointerEvents: 'none' }}><i className="fa-solid fa-person-dress"></i></div>
                                </div>
                            </Link>
                        </div>
                    </div>
                </div>

                <style>{`
                    .category-block { transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s ease; transform: translateY(0); }
                    .category-block:hover { transform: translateY(-10px); box-shadow: var(--shadow-2xl) !important; filter: brightness(1.02); }
                    .category-block:hover .bg-gradient-overlay { opacity: 0.8 !important; transform: scale(1.1); }
                    .category-block:hover .arrow-icon { transform: translateX(8px); }
                `}</style>
            </section>

            {/* FEATURED PRODUCTS */}
            <section className="py-5 bg-white">
                <div className="container py-5">
                    <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end mb-5 pb-3">
                        <div style={{ maxWidth: '600px' }}>
                            <div className="d-flex align-items-center gap-3 mb-3">
                                <span style={{ width: '40px', height: '2px', background: 'var(--stylo-accent)' }} />
                                <span className="text-uppercase fw-bold" style={{ letterSpacing: '2px', color: 'var(--stylo-accent)', fontSize: '0.85rem' }}>Curated For You</span>
                            </div>
                            <h2 className="stylo-section-title mb-0">Trending Now</h2>
                        </div>
                        <Link to="/products" className="btn-stylo-outline mt-4 mt-md-0" style={{ padding: '12px 28px' }}>
                            View Entire Collection
                        </Link>
                    </div>

                    <div className="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-4 z-1 position-relative">
                        {featured.slice(0, 4).map((product, index) => (
                            <div key={product.id} className="col" style={{ animationDelay: `${index * 100}ms` }}>
                                <ProductCard product={product} />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* HIGH END BANNER */}
            <section className="py-5 position-relative overflow-hidden my-5">
                <div className="container">
                    <div
                        style={{
                            background: 'linear-gradient(135deg, #3e8eef 0%, #1b3a8d 100%)',
                            borderRadius: '32px',
                            padding: '80px 40px',
                            position: 'relative',
                            overflow: 'hidden',
                            textAlign: 'center',
                            color: 'white',
                            boxShadow: '0 20px 60px rgba(0,0,0,0.25)',
                            transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                        }}
                        className="hover-zoom"
                    >
                        {/* Dramatic Lighting Effects */}
                        <div
                            style={{
                                position: 'absolute',
                                top: '-50%',
                                left: '50%',
                                transform: 'translateX(-50%)',
                                width: '800px',
                                height: '800px',
                                background: 'radial-gradient(circle, rgba(255,255,255,0.15) 0%, transparent 60%)',
                                pointerEvents: 'none',
                                zIndex: 0,
                                animation: 'floatLight 10s ease-in-out infinite alternate',
                            }}
                        />
                        <div
                            style={{
                                position: 'absolute',
                                bottom: '-20%',
                                right: '-10%',
                                width: '400px',
                                height: '400px',
                                background: 'radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 60%)',
                                pointerEvents: 'none',
                                zIndex: 0,
                                animation: 'floatLight 12s ease-in-out infinite alternate-reverse',
                            }}
                        />

                        <div className="mx-auto" style={{ maxWidth: '800px', position: 'relative', zIndex: 2 }}>
                            <span
                                className="stylo-badge border-0 mb-4"
                                style={{
                                    background: 'rgba(255,255,255,0.15)',
                                    color: 'white',
                                    backdropFilter: 'blur(12px)',
                                    padding: '6px 20px',
                                    fontWeight: 600,
                                    fontSize: '0.9rem',
                                    letterSpacing: '1px',
                                }}
                            >
                                Exclusive Offer
                            </span>

                            <h2
                                className="fw-bolder mb-4"
                                style={{
                                    fontSize: 'clamp(2.8rem, 5vw, 4.2rem)',
                                    letterSpacing: '-1px',
                                    lineHeight: 1.1,
                                    textShadow: '0 5px 15px rgba(0,0,0,0.25)',
                                }}
                            >
                                Exceptional Quality.<br />
                                Zero Compromise.
                            </h2>

                            <p
                                className="mb-5 mx-auto"
                                style={{
                                    color: 'rgba(255,255,255,0.8)',
                                    fontSize: '1.25rem',
                                    maxWidth: '520px',
                                    lineHeight: 1.6,
                                }}
                            >
                                Enjoy complimentary expedited shipping on all domestic orders exceeding EGP 1,500.
                            </p>

                            <Link
                                to="/products"
                                className="btn-accent"
                                style={{
                                    background: 'white',
                                    color: '#1b3a8d',
                                    padding: '18px 50px',
                                    fontSize: '1.15rem',
                                    fontWeight: 600,
                                    borderRadius: '12px',
                                    boxShadow: '0 15px 40px rgba(0,0,0,0.25)',
                                    transition: 'all 0.3s ease',
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.transform = 'translateY(-4px)';
                                    e.currentTarget.style.boxShadow = '0 20px 50px rgba(0,0,0,0.3)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.transform = 'translateY(0)';
                                    e.currentTarget.style.boxShadow = '0 15px 40px rgba(0,0,0,0.25)';
                                }}
                            >
                                Claim Offer Now
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Keyframe animation for floating lights */}
                <style>{`
                    @keyframes floatLight {
                        0% { transform: translateX(-50%) translateY(0); }
                        100% { transform: translateX(-50%) translateY(30px); }
                    }

                    .hover-zoom:hover {
                        transform: scale(1.02);
                        box-shadow: 0 25px 50px rgba(0,0,0,0.3);
                    }
                `}</style>
            </section>
        </div>
    );
}