import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useEffect, useState } from 'react';

export default function Navbar() {
    const { itemCount } = useCart();
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <>
            <nav 
                className={`navbar navbar-expand-lg fixed-top`}
                style={{
                    transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                    padding: scrolled ? '12px 0' : '24px 0',
                    background: scrolled ? 'var(--stylo-bg-glass)' : 'transparent',
                    backdropFilter: scrolled ? 'blur(16px)' : 'none',
                    WebkitBackdropFilter: scrolled ? 'blur(16px)' : 'none',
                    borderBottom: scrolled ? '1px solid rgba(229, 231, 235, 0.5)' : '1px solid transparent',
                    boxShadow: scrolled ? 'var(--shadow-sm)' : 'none'
                }}
            >
                <div className="container">
                    <Link 
                        className="navbar-brand fw-bolder" 
                        to="/"
                        style={{
                            fontSize: '1.75rem',
                            letterSpacing: '-1px',
                            color: 'var(--stylo-dark)'
                        }}
                    >
                        STY<span style={{ color: 'var(--stylo-accent)' }}>LO</span>.
                    </Link>
                    
                    <button
                        className="navbar-toggler border-0 shadow-none"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#navMenu"
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    
                    <div className="collapse navbar-collapse" id="navMenu">
                        <ul className="navbar-nav mx-auto gap-1 gap-lg-3 align-items-lg-center">
                            {[
                                { to: '/', label: 'Home' },
                                { to: '/products', label: 'All Products' },
                                { to: '/products?gender=men', label: 'Men' },
                                { to: '/products?gender=women', label: 'Women' },
                                { to: '/about', label: 'About' },
                            ].map(link => (
                                <li key={link.to} className="nav-item">
                                    <NavLink
                                        className={({ isActive }) => `nav-link px-3 fw-semibold ${isActive ? 'active' : ''}`}
                                        to={link.to}
                                        style={({ isActive }) => ({
                                            color: isActive ? 'var(--stylo-dark)' : 'var(--stylo-text-muted)',
                                            fontSize: '0.95rem',
                                            transition: 'color 0.2s ease',
                                        })}
                                        onMouseEnter={(e) => {
                                            if (!e.target.classList.contains('active')) {
                                                e.target.style.color = 'var(--stylo-accent)';
                                            }
                                        }}
                                        onMouseLeave={(e) => {
                                            if (!e.target.classList.contains('active')) {
                                                e.target.style.color = 'var(--stylo-text-muted)';
                                            }
                                        }}
                                    >
                                        {link.label}
                                    </NavLink>
                                </li>
                            ))}
                        </ul>
                        
                        <div className="d-flex align-items-center gap-3 mt-3 mt-lg-0">
                            <Link 
                                className="nav-link text-muted fw-semibold" 
                                to="/contact"
                                style={{ fontSize: '0.95rem' }}
                                onMouseEnter={(e) => e.target.style.color = 'var(--stylo-accent)'}
                                onMouseLeave={(e) => e.target.style.color = 'var(--stylo-text-muted)'}
                            >
                                Contact
                            </Link>
                            
                            <Link
    to="/cart"
    style={{
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        background: 'white',
        color: 'var(--stylo-dark)',
        padding: '10px 22px',
        borderRadius: '10px',
        fontWeight: 700,
        fontSize: '0.95rem',
        textDecoration: 'none',
        letterSpacing: '0.5px',
        boxShadow: '0 4px 14px rgba(26,86,219,0.35)',
        transition: 'all 0.25s ease',
        border: '2px solid transparent',
    }}
    onMouseEnter={e => {
        e.currentTarget.style.background = 'white';
        e.currentTarget.style.color = 'var(--stylo-blue)';
        e.currentTarget.style.borderColor = 'var(--stylo-blue)';
        e.currentTarget.style.boxShadow = '0 6px 20px rgba(26,86,219,0.25)';
        e.currentTarget.style.transform = 'translateY(-2px)';
    }}
    onMouseLeave={e => {
        e.currentTarget.style.background = 'white';
        e.currentTarget.style.color = 'var(--stylo-dark)';
        e.currentTarget.style.borderColor = 'transparent';
        e.currentTarget.style.boxShadow = '0 4px 14px rgba(26,86,219,0.35)';
        e.currentTarget.style.transform = 'translateY(0)';
    }}
>
    {/* Cart Icon */}
    <i className="fa-solid fa-bag-shopping" style={{ fontSize: '1rem' }} />

    <span>Cart</span>

    {/* Badge */}
    {itemCount > 0 && (
        <span
            style={{
                position: 'absolute',
                top: '-8px',
                right: '-8px',
                background: '#ef4444',
                color: 'white',
                borderRadius: '50%',
                width: '22px',
                height: '22px',
                fontSize: '0.72rem',
                fontWeight: 800,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '2px solid var(--stylo-dark)',
                boxShadow: '0 2px 6px rgba(239,68,68,0.5)',
                animation: 'popIn 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
            }}
        >
            {itemCount > 9 ? '9+' : itemCount}
        </span>
    )}
</Link>

{/* Add this once anywhere in your CSS / index.css */}
<style>{`
    @keyframes popIn {
        from { transform: scale(0); opacity: 0; }
        to   { transform: scale(1); opacity: 1; }
    }
`}</style>
                        </div>
                    </div>
                </div>
            </nav>
            {/* Add a spacer to prevent content from jumping due to fixed navbar */}
            <div style={{ height: '80px' }}></div>
        </>
    );
}