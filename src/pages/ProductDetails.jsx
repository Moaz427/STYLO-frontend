import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getProduct } from '../services/api';
import { useCart } from '../context/CartContext';
import { toast } from 'react-toastify';

export default function ProductDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('description');
    const { addToCart } = useCart();

    useEffect(() => {
        getProduct(id).then(r => {
            setProduct(r.data);
            setLoading(false);
        }).catch(() => {
            toast.error("Failed to load product details.");
            navigate('/products');
        });
    }, [id, navigate]);

    if (loading) return (
        <div className="d-flex align-items-center justify-content-center" style={{ minHeight: '100vh', background: 'var(--stylo-bg)' }}>
            <div className="text-center animate-fade-up">
                <div style={{ width: '64px', height: '64px', borderRadius: '50%', border: '4px solid var(--stylo-bg-alt)', borderTopColor: 'var(--stylo-accent)', animation: 'spin 1s linear infinite', margin: '0 auto 24px' }} />
                <h4 className="fw-bolder text-dark">Loading your style...</h4>
            </div>
            <style>{`@keyframes spin { 100% { transform: rotate(360deg); } }`}</style>
        </div>
    );

    if (!product) return null;

    const handleAdd = () => {
        addToCart(product);
        toast.success(`${product.name} added to cart`, {
            position: 'bottom-right', autoClose: 2000,
            icon: <i className="fa-solid fa-bag-shopping" style={{ color: 'var(--stylo-accent)' }}></i>
        });
    };

    return (
        <div style={{ background: 'var(--stylo-bg)', minHeight: '100vh', paddingTop: '100px', paddingBottom: '120px' }}>
            <div className="container">
                {/* Breadcrumbs */}
                <nav aria-label="breadcrumb" className="mb-5 animate-fade-up">
                    <ol className="breadcrumb align-items-center mb-0">
                        <li className="breadcrumb-item"><Link to="/" className="text-decoration-none text-muted" style={{ fontSize: '0.9rem', fontWeight: 500 }}>Home</Link></li>
                        <li className="breadcrumb-item"><Link to="/products" className="text-decoration-none text-muted" style={{ fontSize: '0.9rem', fontWeight: 500 }}>Collection</Link></li>
                        <li className="breadcrumb-item"><Link to={`/products?gender=${product.gender}`} className="text-decoration-none text-muted" style={{ fontSize: '0.9rem', fontWeight: 500, textTransform: 'capitalize' }}>{product.gender}</Link></li>
                        <li className="breadcrumb-item active fw-bold text-dark" style={{ fontSize: '0.9rem' }} aria-current="page">{product.name}</li>
                    </ol>
                </nav>

                <div className="row g-0 align-items-stretch" style={{ background: 'white', borderRadius: '40px', overflow: 'hidden', boxShadow: 'var(--shadow-xl)', border: '1px solid var(--stylo-border)' }}>
                    
                    {/* Immersive Image Gallery Section */}
                    <div className="col-lg-6 position-relative" style={{ background: 'var(--stylo-bg-alt)', minHeight: '600px' }}>
                        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', padding: '40px' }} className="d-flex align-items-center justify-content-center">
                            <img
                                src={product.image || 'https://placehold.co/800x1000'}
                                alt={product.name}
                                style={{ 
                                    maxWidth: '100%', 
                                    maxHeight: '100%', 
                                    objectFit: 'contain', 
                                    mixBlendMode: 'multiply',
                                    filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.1))',
                                    animation: 'scaleIn 0.8s cubic-bezier(0.16, 1, 0.3, 1)'
                                }}
                            />
                        </div>
                        
                        {/* Status Badges overlay */}
                        <div style={{ position: 'absolute', top: '40px', left: '40px', display: 'flex', flexDirection: 'column', gap: '12px', zIndex: 10 }}>
                            <span className="stylo-badge border-0 bg-white" style={{ boxShadow: 'var(--shadow-md)', padding: '10px 24px' }}>
                                {product.category?.subcategory || 'Premium'}
                            </span>
                            {product.stock <= 5 && product.stock > 0 && (
                                <span className="stylo-badge border-0" style={{ background: '#FEF2F2', color: '#EF4444', boxShadow: 'var(--shadow-sm)' }}>
                                    Only {product.stock} Left!
                                </span>
                            )}
                        </div>
                    </div>

                    {/* Product Info Section */}
                    <div className="col-lg-6 d-flex flex-column" style={{ padding: '60px' }}>
                        
                        <div className="animate-fade-up animate-delay-100">
                            <div className="d-flex justify-content-between align-items-start mb-2">
                                <span className="text-uppercase text-muted fw-bold" style={{ letterSpacing: '2px', fontSize: '0.85rem' }}>{product.gender}'s Collection</span>
                                <div className="d-flex gap-1" style={{ color: '#FBBF24', fontSize: '1.2rem' }}>
                                    {[...Array(5)].map((_, i) => <i key={i} className="fa-solid fa-star"></i>)} <span className="text-muted small ms-2 mt-1">(128)</span>
                                </div>
                            </div>
                            
                            <h1 className="fw-bolder mb-4 text-dark" style={{ fontSize: '3.5rem', letterSpacing: '-1.5px', lineHeight: 1.1 }}>
                                {product.name}
                            </h1>
                            
                            <div className="mb-5 d-flex align-items-center gap-4">
                                <span className="fw-bolder" style={{ fontSize: '2.5rem', color: 'var(--stylo-accent)' }}>
                                    EGP {Number(product.price).toLocaleString()}
                                </span>
                                {Number(product.price) > 1000 && (
                                    <span className="badge bg-light text-dark border px-3 py-2 rounded-pill" style={{ fontSize: '0.85rem' }}>
                                        <i className="fa-solid fa-box me-1"></i> Free Shipping Eligible
                                    </span>
                                )}
                            </div>
                        </div>

                        {/* Interactive Tabs */}
                        <div className="mb-5 animate-fade-up animate-delay-200">
                            <div className="d-flex gap-4 border-bottom mb-4" style={{ borderColor: 'var(--stylo-border)' }}>
                                {['description', 'details'].map(tab => (
                                    <button
                                        key={tab}
                                        onClick={() => setActiveTab(tab)}
                                        style={{
                                            background: 'none', border: 'none', padding: '0 0 16px',
                                            fontWeight: activeTab === tab ? 700 : 500,
                                            color: activeTab === tab ? 'var(--stylo-dark)' : 'var(--stylo-text-muted)',
                                            borderBottom: `2px solid ${activeTab === tab ? 'var(--stylo-dark)' : 'transparent'}`,
                                            textTransform: 'capitalize',
                                            fontSize: '1.1rem',
                                            transition: 'all 0.2s',
                                            marginBottom: '-1px'
                                        }}
                                    >
                                        {tab}
                                    </button>
                                ))}
                            </div>
                            
                            <div style={{ minHeight: '120px' }}>
                                {activeTab === 'description' && (
                                    <p className="text-muted mb-0 animate-fade-up" style={{ lineHeight: '1.8', fontSize: '1.15rem' }}>
                                        {product.description || "Elevate your everyday wardrobe with this meticulously crafted piece. Designed for both comfort and uncompromising style, it seamlessly blends into any modern aesthetic."}
                                    </p>
                                )}
                                {activeTab === 'details' && (
                                    <ul className="text-muted mb-0 animate-fade-up" style={{ lineHeight: '2', fontSize: '1.05rem', paddingLeft: '20px' }}>
                                        <li>Premium quality materials and construction</li>
                                        <li>Tailored fit designed for maximum comfort</li>
                                        <li>Machine washable (cold water recommended)</li>
                                        <li>Imported, ethically sourced materials</li>
                                    </ul>
                                )}
                            </div>
                        </div>

                        {/* Action Area */}
                        <div className="mt-auto animate-fade-up animate-delay-300">
                            
                            <div className="d-flex align-items-center gap-3 mb-4">
                                <div style={{ 
                                    width: '12px', height: '12px', borderRadius: '50%', 
                                    background: product.stock > 0 ? '#10B981' : '#EF4444',
                                    boxShadow: `0 0 10px ${product.stock > 0 ? 'rgba(16, 185, 129, 0.4)' : 'rgba(239, 68, 68, 0.4)'}`
                                }} />
                                <span className="fw-semibold" style={{ color: product.stock > 0 ? 'var(--stylo-dark)' : '#EF4444' }}>
                                    {product.stock > 0 ? 'In Stock & Ready to Ship' : 'Currently Out of Stock'}
                                </span>
                            </div>

                            <div className="d-flex flex-column flex-sm-row gap-3">
                                <button
                                    onClick={handleAdd}
                                    disabled={product.stock === 0}
                                    className="btn-accent flex-grow-1"
                                    style={{ 
                                        padding: '20px', 
                                        fontSize: '1.2rem', 
                                        borderRadius: '20px',
                                        cursor: product.stock === 0 ? 'not-allowed' : 'pointer', 
                                        opacity: product.stock === 0 ? 0.6 : 1,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        gap: '12px'
                                    }}
                                >
                                    <span>Add to Cart</span>
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
                                </button>
                                
                                <button
                                    className="btn-stylo-outline px-4"
                                    title="Add to Wishlist"
                                    style={{ padding: '20px', borderRadius: '20px', width: 'auto' }}
                                >
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
                                </button>
                            </div>
                            
                            {/* Trust badges */}
                            <div className="d-flex justify-content-between align-items-center mt-5 pt-4 border-top" style={{ borderColor: 'var(--stylo-border)' }}>
                                <div className="d-flex align-items-center gap-2 text-muted fw-medium" style={{ fontSize: '0.9rem' }}>
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
                                    Secure Checkout
                                </div>
                                <div className="d-flex align-items-center gap-2 text-muted fw-medium" style={{ fontSize: '0.9rem' }}>
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>
                                    Premium Packaging
                                </div>
                                <div className="d-flex align-items-center gap-2 text-muted fw-medium" style={{ fontSize: '0.9rem' }}>
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline><polyline points="17 6 23 6 23 12"></polyline></svg>
                                    Free Returns
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}