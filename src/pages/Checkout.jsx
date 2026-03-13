import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { placeOrder } from '../services/api';
import { toast } from 'react-toastify';

export default function Checkout() {
    const { cart, total, clearCart } = useCart();
    const navigate = useNavigate();
    const [sending, setSending] = useState(false);
    const [step, setStep] = useState(1);
    const [form, setForm] = useState({
        customer_name: '', customer_email: '', customer_phone: '',
        address: '', city: '', notes: ''
    });

    const shipping = total >= 1500 ? 0 : 60;
    const grandTotal = total + shipping;

    const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSending(true);
        try {
            await placeOrder({
                customer_name: form.customer_name,
                customer_email: form.customer_email,
                customer_phone: form.customer_phone,
                address: `${form.address}, ${form.city}`,
                total: grandTotal,
                items: cart,
            });
            clearCart();
            setStep(2);
            window.scrollTo(0, 0);
        } catch {
            toast.error('Payment processing failed. Please try again.', { position: 'bottom-right' });
        } finally {
            setSending(false);
        }
    };

    if (step === 2) return (
        <div style={{ background: 'var(--stylo-bg)', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div className="container text-center animate-fade-up">
                <div style={{ width: '100px', height: '100px', background: 'var(--stylo-accent-light)', color: 'var(--stylo-accent)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 32px', border: '1px solid rgba(62,142,237,0.3)', boxShadow: 'var(--shadow-glow)' }}>
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                </div>
                <h1 className="fw-bolder mb-3 text-dark" style={{ fontSize: '3.5rem', letterSpacing: '-1px' }}>Order Confirmed</h1>
                <p className="text-muted mx-auto mb-5" style={{ fontSize: '1.2rem', maxWidth: '500px', lineHeight: 1.6 }}>
                    Thank you, {form.customer_name.split(' ')[0]}! Your order has been placed successfully and is being processed. We've sent a confirmation to <strong style={{ color: 'var(--stylo-dark)' }}>{form.email}</strong>.
                </p>
                <Link to="/products" className="btn-stylo px-5 py-3">
                    Continue Shopping
                </Link>
            </div>
            <style>{`
                canvas { position: absolute; top: 0; left: 0; pointer-events: none; z-index: 99; }
            `}</style>
        </div>
    );

    if (cart.length === 0) return (
        <div className="d-flex align-items-center justify-content-center" style={{ minHeight: '100vh', background: 'var(--stylo-bg)' }}>
            <div className="text-center">
                <h3 className="fw-bold mb-3 text-dark">Checkout Unavailable</h3>
                <p className="text-muted mb-4">Your cart is currently empty. Add items to proceed.</p>
                <Link to="/products" className="btn-stylo px-4 py-2">Return to Shop</Link>
            </div>
        </div>
    );

    return (
        <div style={{ background: 'var(--stylo-bg-alt)', minHeight: '100vh', paddingBottom: '120px' }}>
            <section style={{ padding: '120px 0 60px', background: 'var(--stylo-bg)', borderBottom: '1px solid var(--stylo-border)' }}>
                <div className="container animate-fade-up">
                    <div className="d-flex align-items-center gap-3 mb-4">
                        <Link to="/cart" className="text-muted text-decoration-none d-flex align-items-center gap-2 fw-semibold">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg> Back to Cart
                        </Link>
                    </div>
                    <h1 className="fw-bolder text-dark m-0" style={{ fontSize: '3rem', letterSpacing: '-1px' }}>
                        Secure Checkout
                    </h1>
                </div>
            </section>

            <div className="container py-5 mt-3">
                <div className="row g-5">
                    
                    <div className="col-lg-7 animate-fade-up animate-delay-100">
                        <div style={{ background: 'white', borderRadius: '32px', padding: '48px', border: '1px solid var(--stylo-border)', boxShadow: 'var(--shadow-md)' }}>
                            <div className="d-flex align-items-center gap-3 mb-5 pb-4 border-bottom" style={{ borderColor: 'var(--stylo-border)' }}>
                                <div style={{ width: '40px', height: '40px', background: 'var(--stylo-dark)', color: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>1</div>
                                <h3 className="fw-bold m-0 text-dark">Shipping Details</h3>
                            </div>
                            
                            <form id="checkout-form" onSubmit={handleSubmit}>
                                <div className="row g-4">
                                    <div className="col-md-6">
                                        <div className="form-floating">
                                            <input type="text" className="form-control" name="customer_name" id="cname" placeholder="Name" value={form.customer_name} onChange={handleChange} required style={{ height: '58px' }} />
                                            <label htmlFor="cname" className="text-muted">Full Name *</label>
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <div className="form-floating">
                                            <input type="tel" className="form-control" name="customer_phone" id="cphone" placeholder="Phone" value={form.customer_phone} onChange={handleChange} required style={{ height: '58px' }} />
                                            <label htmlFor="cphone" className="text-muted">Phone Number *</label>
                                        </div>
                                    </div>
                                    <div className="col-12">
                                        <div className="form-floating">
                                            <input type="email" className="form-control" name="customer_email" id="cemail" placeholder="Email" value={form.customer_email} onChange={handleChange} required style={{ height: '58px' }} />
                                            <label htmlFor="cemail" className="text-muted">Email Address *</label>
                                        </div>
                                    </div>
                                    <div className="col-12 mt-5">
                                        <h5 className="fw-bold mb-3 text-dark">Delivery Address</h5>
                                    </div>
                                    <div className="col-md-8">
                                        <div className="form-floating">
                                            <input type="text" className="form-control" name="address" id="cadd" placeholder="Address" value={form.address} onChange={handleChange} required style={{ height: '58px' }} />
                                            <label htmlFor="cadd" className="text-muted">Street Address & Apartment *</label>
                                        </div>
                                    </div>
                                    <div className="col-md-4">
                                        <div className="form-floating">
                                            <select className="form-select" name="city" id="ccity" value={form.city} onChange={handleChange} required style={{ height: '58px' }}>
                                                <option value="" disabled>Select...</option>
                                                {['Alexandria', 'Cairo', 'Giza', 'Mansoura', 'Tanta', 'Aswan', 'Luxor', 'Port Said'].map(c => <option key={c} value={c}>{c}</option>)}
                                            </select>
                                            <label htmlFor="ccity" className="text-muted">City *</label>
                                        </div>
                                    </div>
                                    <div className="col-12">
                                        <div className="form-floating">
                                            <textarea className="form-control" name="notes" id="cnotes" placeholder="Notes" value={form.notes} onChange={handleChange} style={{ height: '100px', resize: 'none' }} />
                                            <label htmlFor="cnotes" className="text-muted">Delivery Instructions (Optional)</label>
                                        </div>
                                    </div>
                                </div>

                                <div className="d-flex align-items-center gap-3 mt-5 pb-4 border-bottom" style={{ borderColor: 'var(--stylo-border)' }}>
                                    <div style={{ width: '40px', height: '40px', background: 'var(--stylo-dark)', color: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>2</div>
                                    <h3 className="fw-bold m-0 text-dark">Payment Method</h3>
                                </div>
                                
                                <div className="mt-4 p-4 border" style={{ borderRadius: '16px', borderColor: 'var(--stylo-accent) !important', background: 'var(--stylo-accent-light)', display: 'flex', alignItems: 'center', gap: '16px' }}>
                                    <input type="radio" checked readOnly style={{ accentColor: 'var(--stylo-accent)', width: '20px', height: '20px' }} />
                                    <div>
                                        <p className="fw-bold mb-0 text-dark" style={{ fontSize: '1.1rem' }}>Cash on Delivery (COD)</p>
                                        <p className="text-muted small mb-0 mt-1">Pay conveniently when your order arrives at your door.</p>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>

                    
                    <div className="col-lg-5 animate-fade-up animate-delay-200">
                        <div style={{ position: 'sticky', top: '100px', background: 'white', borderRadius: '32px', padding: '40px', border: '1px solid var(--stylo-border)', boxShadow: 'var(--shadow-xl)' }}>
                            <h4 className="fw-bold mb-4 text-dark pt-2">Order Summary</h4>
                            
                            <div className="pe-2 mb-4" style={{ maxHeight: '350px', overflowY: 'auto' }}>
                                {cart.map(item => (
                                    <div key={item.id} className="d-flex gap-3 mb-3 pb-3 border-bottom" style={{ borderColor: 'var(--stylo-border)' }}>
                                        <div style={{ width: '60px', height: '60px', borderRadius: '12px', background: 'var(--stylo-bg-alt)', padding: '6px' }}>
                                            <img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'contain', mixBlendMode: 'multiply' }} />
                                        </div>
                                        <div className="flex-grow-1">
                                            <p className="fw-bold text-dark mb-0" style={{ fontSize: '0.95rem', lineHeight: 1.2 }}>{item.name}</p>
                                            <p className="text-muted small mb-0 mt-1">Qty: {item.quantity}</p>
                                        </div>
                                        <span className="fw-bold" style={{ fontSize: '0.95rem' }}>EGP {(item.price * item.quantity).toLocaleString()}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="d-flex flex-column gap-3 mb-4 text-muted fw-medium border-bottom pb-4" style={{ borderColor: 'var(--stylo-border)', fontSize: '1.05rem' }}>
                                <div className="d-flex justify-content-between">
                                    <span>Subtotal</span>
                                    <span className="text-dark">EGP {total.toLocaleString()}</span>
                                </div>
                                <div className="d-flex justify-content-between">
                                    <span>Shipping</span>
                                    <span className={shipping === 0 ? "text-success fw-bold" : "text-dark"}>
                                        {shipping === 0 ? 'Free' : `EGP ${shipping}`}
                                    </span>
                                </div>
                            </div>

                            <div className="d-flex justify-content-between mb-5">
                                <span className="fw-bolder text-dark" style={{ fontSize: '1.25rem' }}>Total to Pay</span>
                                <span className="fw-bolder" style={{ fontSize: '1.75rem', color: 'var(--stylo-accent)', lineHeight: 1 }}>
                                    EGP {grandTotal.toLocaleString()}
                                </span>
                            </div>

                            <button type="submit" form="checkout-form" disabled={sending} className="btn-stylo w-100 mb-3" style={{ padding: '20px', fontSize: '1.15rem', borderRadius: '16px' }}>
                                {sending ? 'Processing Order...' : `Confirm Order • EGP ${grandTotal.toLocaleString()}`}
                            </button>
                            
                            <p className="text-center text-muted small mt-3 px-3">By confirming your order, you agree to our Terms of Service and Privacy Policy.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}