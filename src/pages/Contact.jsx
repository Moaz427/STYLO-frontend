import { useState } from 'react';
import { toast } from 'react-toastify';

export default function Contact() {
    const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
    const [sending, setSending] = useState(false);

    const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = (e) => {
        e.preventDefault();
        setSending(true);
        setTimeout(() => {
            toast.success("Message received. Our concierges will reach out shortly.", {
                position: 'bottom-right',
                icon: <i className="fa-solid fa-envelope" style={{ color: 'var(--stylo-accent)' }}></i>
            });
            setForm({ name: '', email: '', subject: '', message: '' });
            setSending(false);
        }, 1500);
    };

    const contactMethods = [
        {
            icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>,
            title: 'Email Concierge',
            detail: 'hello@stylo.com',
            desc: 'Expect a response within 12 hours.'
        },
        {
            icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>,
            title: 'Direct Line',
            detail: '+20 100 000 0000',
            desc: 'Mon–Sat, 9AM–9PM EET.'
        },
        {
            icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>,
            title: 'Flagship Studio',
            detail: 'Alexandria, Egypt',
            desc: 'Open for private viewings.'
        }
    ];

    return (
        <div style={{ background: 'var(--stylo-bg)' }}>
            
            <section style={{
                background: 'linear-gradient(to bottom, var(--stylo-bg-alt) 0%, var(--stylo-bg) 100%)',
                padding: '160px 0 80px',
                borderBottom: '1px solid var(--stylo-border)'
            }}>
                <div className="container text-center animate-fade-up">
                    <span className="stylo-badge mb-4 bg-white" style={{ boxShadow: 'var(--shadow-sm)' }}>CLIENT SERVICES</span>
                    <h1 className="fw-bolder mb-4 text-dark" style={{ fontSize: '4.5rem', letterSpacing: '-2px', lineHeight: 1.1 }}>
                        How can we <span style={{ color: 'var(--stylo-accent)' }}>assist</span> you?
                    </h1>
                    <p className="text-muted fw-medium" style={{ fontSize: '1.25rem', maxWidth: '600px', margin: '0 auto', lineHeight: '1.8' }}>
                        Whether you have a question about a specific piece, an order, or styling advice, our dedicated concierges are at your service.
                    </p>
                </div>
            </section>

            <section className="py-5" style={{ padding: '80px 0 120px' }}>
                <div className="container">
                    <div className="row g-5">
                        
                        {/* Direct Contact Methods side */}
                        <div className="col-lg-5 animate-fade-up animate-delay-100">
                            <h3 className="fw-bolder mb-5 text-dark" style={{ fontSize: '2.5rem', letterSpacing: '-1px' }}>Get in Touch.</h3>
                            
                            <div className="d-flex flex-column gap-4 pe-lg-5">
                                {contactMethods.map((method, idx) => (
                                    <div key={idx} className="d-flex gap-4 p-4 align-items-start" style={{ 
                                        background: 'white', borderRadius: '24px', 
                                        border: '1px solid var(--stylo-border)', 
                                        boxShadow: 'var(--shadow-md)',
                                        transition: 'transform 0.3s'
                                    }}
                                    onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-4px)'}
                                    onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
                                    >
                                        <div style={{ 
                                            width: '56px', height: '56px', minWidth: '56px',
                                            borderRadius: '16px', background: 'var(--stylo-bg-alt)',
                                            color: 'var(--stylo-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center'
                                        }}>
                                            {method.icon}
                                        </div>
                                        <div>
                                            <h5 className="fw-bold mb-1 text-dark">{method.title}</h5>
                                            <p className="mb-2" style={{ color: 'var(--stylo-accent)', fontWeight: 600, fontSize: '1.1rem' }}>{method.detail}</p>
                                            <p className="text-muted small fw-medium m-0">{method.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Interactive Form */}
                        <div className="col-lg-7 animate-fade-up animate-delay-200">
                            <div style={{
                                background: 'white',
                                borderRadius: '32px',
                                padding: '56px',
                                border: '1px solid var(--stylo-border)',
                                boxShadow: 'var(--shadow-xl)'
                            }}>
                                <h3 className="fw-bolder mb-2 text-dark" style={{ fontSize: '2rem' }}>Send a Message</h3>
                                <p className="text-muted mb-5 fw-medium">Fill out the form below and we will respond directly to your email.</p>
                                
                                <form onSubmit={handleSubmit}>
                                    <div className="row g-4">
                                        <div className="col-md-6">
                                            <div className="form-group position-relative">
                                                <input 
                                                    className="form-control" 
                                                    name="name" 
                                                    placeholder="Your Full Name" 
                                                    value={form.name} 
                                                    onChange={handleChange} 
                                                    required 
                                                    style={{ padding: '16px 20px', background: 'var(--stylo-bg-alt)', border: 'none' }}
                                                />
                                            </div>
                                        </div>
                                        <div className="col-md-6">
                                            <div className="form-group position-relative">
                                                <input 
                                                    type="email" 
                                                    className="form-control" 
                                                    name="email" 
                                                    placeholder="Email Address" 
                                                    value={form.email} 
                                                    onChange={handleChange} 
                                                    required 
                                                    style={{ padding: '16px 20px', background: 'var(--stylo-bg-alt)', border: 'none' }}
                                                />
                                            </div>
                                        </div>
                                        <div className="col-12">
                                            <div className="form-group position-relative">
                                                <select 
                                                    className="form-select" 
                                                    name="subject" 
                                                    value={form.subject} 
                                                    onChange={handleChange} 
                                                    required 
                                                    style={{ padding: '16px 20px', background: 'var(--stylo-bg-alt)', border: 'none', appearance: 'none' }}
                                                >
                                                    <option value="" disabled>Subject of Inquiry</option>
                                                    <option>Order Status & Tracking</option>
                                                    <option>Returns & Exchanges</option>
                                                    <option>Product Information</option>
                                                    <option>Styling Advice</option>
                                                    <option>Press & Partnerships</option>
                                                </select>
                                                <div style={{ position: 'absolute', right: '20px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: 'var(--stylo-text-muted)' }}>▼</div>
                                            </div>
                                        </div>
                                        <div className="col-12">
                                            <div className="form-group position-relative">
                                                <textarea 
                                                    className="form-control" 
                                                    name="message" 
                                                    rows={6} 
                                                    placeholder="How can we help you today?" 
                                                    value={form.message} 
                                                    onChange={handleChange} 
                                                    required 
                                                    style={{ padding: '20px', background: 'var(--stylo-bg-alt)', border: 'none', resize: 'none' }}
                                                />
                                            </div>
                                        </div>
                                        <div className="col-12 mt-5">
                                            <button 
                                                type="submit" 
                                                className="btn-stylo w-100 d-flex justify-content-center align-items-center gap-3" 
                                                disabled={sending} 
                                                style={{ padding: '20px', fontSize: '1.15rem' }}
                                            >
                                                {sending ? (
                                                    <>
                                                        <span className="spinner-border spinner-border-sm" /> Processing...
                                                    </>
                                                ) : (
                                                    <>
                                                        Submit Inquiry <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
                                                    </>
                                                )}
                                            </button>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>

                    </div>
                </div>
            </section>
        </div>
    );
}