import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { toast } from 'react-toastify';
import { useState } from 'react';

export default function ProductCard({ product }) {
    const { addToCart } = useCart();
    const [isHovered, setIsHovered] = useState(false);

    const handleAdd = (e) => {
        e.preventDefault();
        addToCart(product);
        toast.success(`${product.name} added to cart`, {
            position: 'bottom-right',
            autoClose: 2000,
            hideProgressBar: true,
            icon: <i className="fa-solid fa-check" style={{ color: 'var(--stylo-accent)' }}></i>
        });
    };

    return (
        <div 
            className="stylo-card h-100 position-relative animate-fade-up"
            style={{
                background: 'white',
                borderRadius: '24px',
                padding: '16px',
                border: '1px solid var(--stylo-border)',
                transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                transform: isHovered ? 'translateY(-8px)' : 'translateY(0)',
                boxShadow: isHovered ? 'var(--shadow-xl)' : 'var(--shadow-sm)',
            }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <Link to={`/products/${product.id}`} className="text-decoration-none d-flex flex-column h-100">
                {/* Image Container */}
                <div 
                    style={{
                        position: 'relative',
                        width: '100%',
                        paddingTop: '120%', /* Aspect ratio */
                        borderRadius: '16px',
                        background: 'var(--stylo-bg-alt)',
                        overflow: 'hidden',
                        marginBottom: '20px'
                    }}
                >
                    <img 
                        src={product.image || 'https://placehold.co/400x500'} 
                        alt={product.name} 
                        style={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            mixBlendMode: 'multiply',
                            padding: '20px',
                            transition: 'transform 0.7s cubic-bezier(0.16, 1, 0.3, 1)',
                            transform: isHovered ? 'scale(1.08)' : 'scale(1)'
                        }}
                    />
                    
                    {/* Floating Badge */}
                    <div style={{
                        position: 'absolute',
                        top: '12px',
                        left: '12px',
                        zIndex: 2,
                    }}>
                        <span className="stylo-badge border-0 bg-white" style={{ boxShadow: 'var(--shadow-sm)' }}>
                            {product.gender}
                        </span>
                    </div>

                    {/* Quick Add overlay button */}
                    <div style={{
                        position: 'absolute',
                        bottom: '12px',
                        left: '0',
                        width: '100%',
                        padding: '0 12px',
                        zIndex: 3,
                        transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                        transform: isHovered ? 'translateY(0)' : 'translateY(20px)',
                        opacity: isHovered ? 1 : 0
                    }}>
                        <button
                            onClick={handleAdd}
                            className="btn-stylo w-100"
                            style={{ padding: '12px', fontSize: '0.9rem', borderRadius: '14px' }}
                        >
                            Quick Add to Cart
                        </button>
                    </div>
                </div>

                {/* Content */}
                <div className="d-flex flex-column flex-grow-1 px-2 pb-2">
                    <p className="text-muted small fw-semibold mb-2" style={{ letterSpacing: '0.5px', textTransform: 'uppercase' }}>
                        {product.category?.subcategory || 'Apparel'}
                    </p>
                    <h5 
                        className="fw-bold mb-2 text-dark" 
                        style={{ 
                            fontSize: '1.15rem',
                            letterSpacing: '-0.3px',
                            lineHeight: 1.4,
                            transition: 'color 0.2s ease',
                            color: isHovered ? 'var(--stylo-accent) !important' : 'inherit'
                        }}
                    >
                        {product.name}
                    </h5>
                    
                    <div className="mt-auto pt-3 d-flex justify-content-between align-items-center">
                        <span className="fw-bolder" style={{ fontSize: '1.25rem', color: 'var(--stylo-dark)' }}>
                            EGP <span style={{ color: 'var(--stylo-accent)' }}>{Number(product.price).toLocaleString()}</span>
                        </span>
                    </div>
                </div>
            </Link>
        </div>
    );
}