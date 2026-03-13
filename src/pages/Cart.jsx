import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Cart() {
    const { cart, updateQuantity, removeFromCart, total, itemCount } = useCart();
    const navigate = useNavigate();

    if (cart.length === 0) return (
        <div style={{ background: 'var(--stylo-bg)', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            <section style={{ padding: '120px 0 60px', background: 'linear-gradient(to bottom, var(--stylo-bg-alt) 0%, var(--stylo-bg) 100%)', borderBottom: '1px solid var(--stylo-border)' }}>
                <div className="container text-center animate-fade-up">
                    <span className="stylo-badge mb-3 bg-white" style={{ boxShadow: 'var(--shadow-sm)' }}>Your Shopping Bag</span>
                    <h1 className="fw-bolder text-dark" style={{ fontSize: '3.5rem', letterSpacing: '-1.5px' }}>
                        Your bag is <span style={{ color: 'var(--stylo-accent)' }}>empty</span>.
                    </h1>
                </div>
            </section>
            
            <section className="flex-grow-1 d-flex align-items-center justify-content-center py-5">
                <div className="text-center animate-fade-up animate-delay-100" style={{ maxWidth: '400px' }}>
                    <div style={{ width: '120px', height: '120px', background: 'var(--stylo-bg-alt)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 32px', border: '1px dashed var(--stylo-border)' }}>
                        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--stylo-text-muted)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
                    </div>
                    <h3 className="fw-bolder mb-3 text-dark">Nothing to see here yet</h3>
                    <p className="text-muted mb-5" style={{ fontSize: '1.1rem' }}>Looks like you haven't added any items to your bag. Explore our collections to find something you love.</p>
                    <Link to="/products" className="btn-accent w-100" style={{ padding: '16px', fontSize: '1.1rem' }}>
                        Discover Styles
                    </Link>
                </div>
            </section>
            <div style={{ padding: '60px 0', background: 'var(--stylo-bg-alt)', borderTop: '1px solid var(--stylo-border)' }}>
                <div className="container text-center">
                    <p className="text-muted fw-medium mb-0">Need help? <Link to="/contact">Contact our support team.</Link></p>
                </div>
            </div>
        </div>
    );

    const shipping = total >= 1500 ? 0 : 60;
    const finalTotal = total + shipping;

    return (
        <div style={{ background: 'var(--stylo-bg)', minHeight: '100vh', paddingBottom: '120px' }}>
            <section style={{ padding: '120px 0 60px', background: 'linear-gradient(to bottom, var(--stylo-bg-alt) 0%, var(--stylo-bg) 100%)', borderBottom: '1px solid var(--stylo-border)' }}>
                <div className="container text-center animate-fade-up">
                    <span className="stylo-badge mb-3 bg-white" style={{ boxShadow: 'var(--shadow-sm)' }}>Your Shopping Bag</span>
                    <h1 className="fw-bolder mb-3 text-dark" style={{ fontSize: '3.5rem', letterSpacing: '-1.5px' }}>
                        Review your <span style={{ color: 'var(--stylo-accent)' }}>items</span>.
                    </h1>
                    <p className="text-muted mx-auto" style={{ fontSize: '1.2rem', maxWidth: '600px', fontWeight: 500 }}>
                        {itemCount} {itemCount === 1 ? 'item' : 'items'} in your bag. Free shipping unlocked at EGP 1,500.
                    </p>
                </div>
            </section>

            <div className="container py-5 mt-4">
                <div className="row g-5">
                    
                    {/* CART ITEMS LIST */}
                    <div className="col-lg-8 animate-fade-up animate-delay-100">
                        <div className="d-flex justify-content-between align-items-center mb-4 pb-3 border-bottom" style={{ borderColor: 'var(--stylo-border)' }}>
                            <h4 className="fw-bold mb-0 text-dark">Selected Items</h4>
                            <Link to="/products" className="text-decoration-none fw-semibold" style={{ color: 'var(--stylo-accent)', fontSize: '0.95rem' }}>
                                Continue Shopping →
                            </Link>
                        </div>
                        
                        <div className="d-flex flex-column gap-4">
                            {cart.map((item) => (
                                <div key={item.id} className="d-flex gap-4 p-4" style={{ 
                                    background: 'var(--stylo-bg-alt)', 
                                    borderRadius: '24px', 
                                    border: '1px solid var(--stylo-border)',
                                    transition: 'all 0.3s'
                                }}>
                                    <div style={{ 
                                        width: '140px', minWidth: '140px', height: '160px', 
                                        borderRadius: '16px', background: 'white', 
                                        padding: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center'
                                    }}>
                                        <img src={item.image} alt={item.name} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain', mixBlendMode: 'multiply' }} />
                                    </div>
                                    
                                    <div className="flex-grow-1 d-flex flex-column">
                                        <div className="d-flex justify-content-between align-items-start mb-2">
                                            <div>
                                                <span className="text-uppercase text-muted fw-bold d-block mb-1" style={{ fontSize: '0.75rem', letterSpacing: '1px' }}>{item.gender}'s {item.category?.subcategory}</span>
                                                <Link to={`/products/${item.id}`} className="text-decoration-none">
                                                    <h5 className="fw-bold mb-1 text-dark" style={{ fontSize: '1.25rem', letterSpacing: '-0.5px' }}>{item.name}</h5>
                                                </Link>
                                            </div>
                                            <button 
                                                onClick={() => removeFromCart(item.id)}
                                                style={{ background: 'white', border: '1px solid var(--stylo-border)', width: '36px', height: '36px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#EF4444', transition: 'all 0.2s' }}
                                                onMouseEnter={e => { e.currentTarget.style.background = '#FEF2F2'; e.currentTarget.style.borderColor = '#FCA5A5'; }}
                                                onMouseLeave={e => { e.currentTarget.style.background = 'white'; e.currentTarget.style.borderColor = 'var(--stylo-border)'; }}
                                                title="Remove"
                                            >
                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
                                            </button>
                                        </div>
                                        
                                        <div className="mt-auto d-flex justify-content-between align-items-end">
                                            <div style={{ background: 'white', border: '1px solid var(--stylo-border)', borderRadius: '12px', padding: '4px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                <button 
                                                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                    style={{ background: 'var(--stylo-bg-alt)', border: 'none', width: '32px', height: '32px', borderRadius: '8px', color: 'var(--stylo-dark)', fontWeight: 'bold' }}
                                                >−</button>
                                                <span style={{ minWidth: '24px', textAlign: 'center', fontWeight: 600 }}>{item.quantity}</span>
                                                <button 
                                                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                    style={{ background: 'var(--stylo-bg-alt)', border: 'none', width: '32px', height: '32px', borderRadius: '8px', fontWeight: 'bold' }}
                                                >+</button>
                                            </div>
                                            
                                            <div className="text-end">
                                                <span className="text-muted d-block small mb-1" style={{ fontWeight: 500 }}>EGP {Number(item.price).toLocaleString()} each</span>
                                                <span className="fw-bolder" style={{ fontSize: '1.25rem', color: 'var(--stylo-dark)' }}>
                                                    EGP {(item.price * item.quantity).toLocaleString()}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* ORDER SUMMARY */}
                    <div className="col-lg-4 animate-fade-up animate-delay-200">
                        <div style={{ position: 'sticky', top: '100px', background: 'white', borderRadius: '32px', padding: '40px', border: '1px solid var(--stylo-border)', boxShadow: 'var(--shadow-xl)' }}>
                            <h4 className="fw-bolder mb-4 text-dark fs-4">Order Summary</h4>
                            
                            <div className="d-flex flex-column gap-3 mb-4">
                                <div className="d-flex justify-content-between text-muted fw-medium" style={{ fontSize: '1.05rem' }}>
                                    <span>Subtotal ({itemCount} items)</span>
                                    <span className="text-dark fw-bold">EGP {total.toLocaleString()}</span>
                                </div>
                                <div className="d-flex justify-content-between text-muted fw-medium" style={{ fontSize: '1.05rem' }}>
                                    <span>Estimated Shipping</span>
                                    <span className={shipping === 0 ? "text-success fw-bold" : "text-dark fw-bold"}>
                                        {shipping === 0 ? 'Free' : `EGP ${shipping}`}
                                    </span>
                                </div>
                            </div>

                            {total < 1500 && (
                                <div className="mb-4" style={{ background: 'var(--stylo-blue-light)', borderRadius: '16px', padding: '16px', border: '1px dashed rgba(62, 142, 237, 0.3)' }}>
                                    <div className="d-flex justify-content-between small fw-bold mb-2 text-dark">
                                        <span>Free Shipping Progress</span>
                                        <span style={{ color: 'var(--stylo-accent)' }}>EGP {(1500 - total).toLocaleString()} away</span>
                                    </div>
                                    <div className="progress" style={{ height: '6px', backgroundColor: 'rgba(255,255,255,0.5)', borderRadius: '3px' }}>
                                        <div className="progress-bar" role="progressbar" style={{ width: `${(total / 1500) * 100}%`, backgroundColor: 'var(--stylo-accent)', borderRadius: '3px' }} aria-valuenow={(total / 1500) * 100} aria-valuemin="0" aria-valuemax="100"></div>
                                    </div>
                                </div>
                            )}

                            <div className="d-flex justify-content-between border-top pt-4 mb-5" style={{ borderColor: 'var(--stylo-border)' }}>
                                <span className="fw-bolder text-dark" style={{ fontSize: '1.25rem' }}>Estimated Total</span>
                                <span className="fw-bolder" style={{ fontSize: '1.5rem', color: 'var(--stylo-accent)' }}>
                                    EGP {finalTotal.toLocaleString()}
                                </span>
                            </div>

                            <button onClick={() => navigate('/checkout')} className="btn-accent w-100 mb-4" style={{ padding: '18px', fontSize: '1.1rem', borderRadius: '16px' }}>
                                Proceed to Checkout
                            </button>

                            <div className="text-center w-100">
                                <p className="text-muted small fw-medium mb-3">Accepted Payment Methods</p>
                                <div className="d-flex justify-content-center gap-2" style={{ opacity: 0.8 }}>
                                    <div style={{ width: '40px', height: '26px', background: 'var(--stylo-bg-alt)', borderRadius: '4px', border: '1px solid var(--stylo-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: 'bold', color: 'var(--stylo-dark)' }}>COD</div>
                                    <div style={{ width: '40px', height: '26px', background: 'var(--stylo-bg-alt)', borderRadius: '4px', border: '1px solid var(--stylo-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: 'bold', color: 'var(--stylo-dark)' }}>VISA</div>
                                    <div style={{ width: '40px', height: '26px', background: 'var(--stylo-bg-alt)', borderRadius: '4px', border: '1px solid var(--stylo-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: 'bold', color: 'var(--stylo-dark)' }}>MC</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}