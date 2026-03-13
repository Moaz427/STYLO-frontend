import { Link } from 'react-router-dom';

export default function Footer() {
    return (
        <footer style={{
            background: 'var(--stylo-bg)',
            color: 'var(--stylo-text)',
            borderTop: '1px solid var(--stylo-border)',
            padding: '100px 0 40px',
            position: 'relative',
            overflow: 'hidden'
        }}>
            {/* Decorative soft gradients */}
            <div style={{
                position: 'absolute', top: 0, left: '20%', width: '400px', height: '400px', 
                background: 'radial-gradient(circle, var(--stylo-accent-light) 0%, transparent 70%)',
                opacity: 0.5, zIndex: 0, transform: 'translateY(-50%)'
            }} />
            
            <div className="container position-relative z-1">
                <div className="row g-5 mb-5 align-items-start">
                    <div className="col-lg-4 pe-lg-5">
                        <Link to="/" style={{ textDecoration: 'none' }}>
                            <h5 className="fw-bolder mb-4" style={{ 
                                letterSpacing: '-1px', 
                                fontSize: '2rem',
                                color: 'var(--stylo-dark)'
                            }}>
                                STY<span style={{ color: 'var(--stylo-accent)' }}>LO</span>.
                            </h5>
                        </Link>
                        <p style={{ 
                            lineHeight: '1.8', 
                            color: 'var(--stylo-text-muted)',
                            fontSize: '1.05rem',
                            marginBottom: '2rem'
                        }}>
                            Redefining modern fashion. Premium quality clothing crafted with care for individuals who appreciate aesthetics.
                        </p>
                        <div className="d-flex gap-3">
  {[
    { id: "tw", iconClass: "fa-brands fa-x-twitter", href: "#twitter" },
    { id: "fb", iconClass: "fa-brands fa-facebook-f", href: "#facebook" },
    { id: "ig", iconClass: "fa-brands fa-instagram", href: "#instagram" },
    { id: "in", iconClass: "fa-brands fa-linkedin-in", href: "#linkedin" },
  ].map(({ id, iconClass, href }) => (
    <a
      key={id}
      href={href}
      className="social-icon"
      style={{
        width: '40px',
        height: '40px',
        borderRadius: '50%',
        background: 'var(--stylo-bg-alt)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'var(--stylo-dark)',
        transition: 'all var(--transition-normal)',
        border: '1px solid var(--stylo-border)',
        fontSize: '16px',
        textDecoration: 'none',
        transition: 'all 0.3s'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = 'var(--stylo-accent)';
        e.currentTarget.style.scale = '1.2';
        e.currentTarget.style.borderColor = 'var(--stylo-accent)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = 'var(--stylo-bg-alt)';
        e.currentTarget.style.scale = '1';
        e.currentTarget.style.borderColor = 'var(--stylo-border)';
      }}
    >
      <i className={iconClass}></i>
    </a>
  ))}
</div>
                    </div>
                    
                    <div className="col-lg-2 offset-lg-1 col-md-4">
                        <h6 className="fw-bold mb-4 text-dark" style={{ letterSpacing: '0.5px', textTransform: 'uppercase', fontSize: '0.85rem' }}>Collections</h6>
                        <ul className="list-unstyled d-flex flex-column gap-3">
                            {[
                                { to: '/products?gender=men', label: "Men's Apparel" },
                                { to: '/products?gender=women', label: "Women's Apparel" },
                                { to: '/products', label: 'All Products' },
                                { to: '/products', label: 'New Arrivals' },
                            ].map(l => (
                                <li key={l.label}>
                                    <Link 
                                        to={l.to} 
                                        style={{ 
                                            color: 'var(--stylo-text-muted)', 
                                            transition: 'all 0.2s',
                                            fontWeight: 500,
                                            display: 'inline-block'
                                        }}
                                        onMouseEnter={(e) => {
                                            e.target.style.color = 'var(--stylo-accent)';
                                            e.target.style.transform = 'translateX(4px)';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.target.style.color = 'var(--stylo-text-muted)';
                                            e.target.style.transform = 'translateX(0)';
                                        }}
                                    >
                                        {l.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                    
                    <div className="col-lg-2 col-md-4">
                        <h6 className="fw-bold mb-4 text-dark" style={{ letterSpacing: '0.5px', textTransform: 'uppercase', fontSize: '0.85rem' }}>Company</h6>
                        <ul className="list-unstyled d-flex flex-column gap-3">
                            {[
                                { to: '/about', label: 'About Us' },
                                { to: '/contact', label: 'Contact Support' }
                            ].map(l => (
                                <li key={l.label}>
                                    <Link 
                                        to={l.to} 
                                        style={{ 
                                            color: 'var(--stylo-text-muted)', 
                                            transition: 'all 0.2s',
                                            fontWeight: 500,
                                            display: 'inline-block'
                                        }}
                                        onMouseEnter={(e) => {
                                            e.target.style.color = 'var(--stylo-accent)';
                                            e.target.style.transform = 'translateX(4px)';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.target.style.color = 'var(--stylo-text-muted)';
                                            e.target.style.transform = 'translateX(0)';
                                        }}
                                    >
                                        {l.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                    
                    <div className="col-lg-3 col-md-4">
                        <h6 className="fw-bold mb-4 text-dark" style={{ letterSpacing: '0.5px', textTransform: 'uppercase', fontSize: '0.85rem' }}>Stay Updated</h6>
                        <p className="small text-muted mb-4" style={{ lineHeight: 1.6 }}>
                            Subscribe to our newsletter for the latest updates, exclusive offers, and style inspiration.
                        </p>
                        <form onSubmit={(e) => e.preventDefault()} className="position-relative">
                            <input 
                                type="email" 
                                className="form-control bg-light border-0" 
                                placeholder="Email address..." 
                                style={{ paddingRight: '120px', borderRadius: '50px' }}
                            />
                            <button 
                                className="btn-accent position-absolute" 
                                style={{ 
                                    top: '4px', right: '4px', bottom: '4px', 
                                    padding: '0 24px', borderRadius: '50px',
                                    boxShadow: 'none', fontSize: '0.9rem'
                                }}
                            >
                                Submit
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </footer>
    );
}