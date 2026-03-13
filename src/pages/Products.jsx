import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getProducts, getCategories } from '../services/api';
import ProductCard from '../components/Productcard';

export default function Products() {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [searchParams, setSearchParams] = useSearchParams();

    const gender = searchParams.get('gender') || '';
    const categoryId = searchParams.get('category_id') || '';

    useEffect(() => {
        setLoading(true);
        const params = {};
        if (gender) params.gender = gender;
        if (categoryId) params.category_id = categoryId;
        if (search) params.search = search;

        getProducts(params).then(r => {
            setProducts(r.data);
            setLoading(false);
        });
    }, [gender, categoryId, search]);

    useEffect(() => {
        getCategories().then(r => setCategories(r.data));
    }, []);

    const setFilter = (key, value) => {
        const params = {};
        if (key !== 'gender' && gender) params.gender = gender;
        if (key !== 'category_id' && categoryId) params.category_id = categoryId;
        if (value) params[key] = value;
        setSearchParams(params);
    };

    const filteredCats = gender
        ? categories.filter(c => c.name.toLowerCase() === gender)
        : categories;

    // A sleek loading skeleton for products
    const SkeletonCard = () => (
        <div style={{ background: 'white', borderRadius: '24px', padding: '16px', border: '1px solid var(--stylo-border)' }}>
            <div style={{ width: '100%', paddingTop: '120%', background: 'var(--stylo-bg-alt)', borderRadius: '16px', animation: 'pulse 1.5s infinite' }} />
            <div className="mt-3" style={{ height: '20px', width: '40%', background: 'var(--stylo-bg-alt)', borderRadius: '4px', animation: 'pulse 1.5s infinite' }} />
            <div className="mt-2" style={{ height: '24px', width: '80%', background: 'var(--stylo-bg-alt)', borderRadius: '4px', animation: 'pulse 1.5s infinite' }} />
            <div className="mt-4" style={{ height: '24px', width: '30%', background: 'var(--stylo-bg-alt)', borderRadius: '4px', animation: 'pulse 1.5s infinite' }} />
        </div>
    );

    return (
        <div style={{ background: 'var(--stylo-bg)', minHeight: '100vh' }}>
            <h1 className='text-center my-3'>All Products</h1>

            <div className="container py-5">
                <div className="row g-5">
                    {/* Sleek Sidebar Filters */}
                    <div className="col-lg-3 d-none d-lg-block">
                        <div style={{ position: 'sticky', top: '120px' }} className="animate-fade-up animate-delay-100">
                            

                            {/* Gender Filter */}
                            <div className="mb-5">
                                <h6 className="fw-bold mb-4 text-dark" style={{ letterSpacing: '0.5px' }}>Department</h6>
                                <div className="d-flex flex-column gap-2">
                                    {[{val: '', label: 'All'}, {val: 'men', label: 'Men'}, {val: 'women', label: 'Women'}].map(g => (
                                        <label 
                                            key={g.label} 
                                            className="d-flex align-items-center gap-3" 
                                            style={{ 
                                                cursor: 'pointer',
                                                padding: '8px 12px',
                                                borderRadius: '12px',
                                                background: gender === g.val ? 'var(--stylo-bg-alt)' : 'transparent',
                                                transition: 'all 0.2s'
                                            }}
                                            onMouseEnter={e => { if(gender !== g.val) e.currentTarget.style.background = 'rgba(249, 250, 251, 0.5)' }}
                                            onMouseLeave={e => { if(gender !== g.val) e.currentTarget.style.background = 'transparent' }}
                                        >
                                            <input
                                                type="radio"
                                                checked={gender === g.val}
                                                onChange={() => setFilter('gender', g.val)}
                                                style={{ accentColor: 'var(--stylo-accent)', width: '18px', height: '18px' }}
                                            />
                                            <span style={{ 
                                                fontWeight: gender === g.val ? 700 : 500, 
                                                color: gender === g.val ? 'var(--stylo-dark)' : 'var(--stylo-text-muted)',
                                                transition: 'all 0.2s'
                                            }}>
                                                {g.label}
                                            </span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            {/* Category Filter */}
                            <div className="mb-4">
                                <div className="d-flex justify-content-between align-items-center mb-4">
                                    <h6 className="fw-bold mb-0 text-dark" style={{ letterSpacing: '0.5px' }}>Category</h6>
                                    {categoryId && (
                                        <button 
                                            onClick={() => setFilter('category_id', '')}
                                            style={{ background: 'none', border: 'none', fontSize: '0.8rem', color: 'var(--stylo-accent)', fontWeight: 600 }}
                                        >
                                            Clear
                                        </button>
                                    )}
                                </div>
                                <div className="d-flex flex-column gap-2" style={{ maxHeight: '300px', overflowY: 'auto', paddingRight: '8px' }}>
                                    
                                    <label 
                                        className="d-flex align-items-center gap-3" 
                                        style={{ 
                                            cursor: 'pointer', padding: '8px 12px', borderRadius: '12px',
                                            background: categoryId === '' ? 'var(--stylo-bg-alt)' : 'transparent',
                                            transition: 'all 0.2s'
                                        }}
                                    >
                                        <input
                                            type="radio"
                                            readOnly
                                            checked={categoryId === ''}
                                            onClick={() => setFilter('category_id', '')}
                                            style={{ accentColor: 'var(--stylo-accent)', width: '18px', height: '18px' }}
                                        />
                                        <span style={{ fontWeight: categoryId === '' ? 700 : 500, color: categoryId === '' ? 'var(--stylo-dark)' : 'var(--stylo-text-muted)' }}>
                                            All Categories
                                        </span>
                                    </label>

                                    {filteredCats.map(c => (
                                        <label 
                                            key={c.id} 
                                            className="d-flex align-items-center gap-3" 
                                            style={{ 
                                                cursor: 'pointer', padding: '8px 12px', borderRadius: '12px',
                                                background: categoryId == c.id ? 'var(--stylo-bg-alt)' : 'transparent',
                                                transition: 'all 0.2s'
                                            }}
                                            onMouseEnter={e => { if(categoryId != c.id) e.currentTarget.style.background = 'rgba(249, 250, 251, 0.5)' }}
                                            onMouseLeave={e => { if(categoryId != c.id) e.currentTarget.style.background = 'transparent' }}
                                        >
                                            <input
                                                type="radio"
                                                readOnly
                                                checked={categoryId == c.id}
                                                onClick={() => setFilter('category_id', c.id)}
                                                style={{ accentColor: 'var(--stylo-accent)', width: '18px', height: '18px' }}
                                            />
                                            <span style={{ fontWeight: categoryId == c.id ? 700 : 500, color: categoryId == c.id ? 'var(--stylo-dark)' : 'var(--stylo-text-muted)' }}>
                                                {c.subcategory}
                                            </span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                        </div>
                    </div>

                    {/* Mobile Filters Toggle (Placeholder for actual mobile implementation if needed, mostly handled by BS classes) */}
                    <div className="col-12 d-lg-none mb-4">
                        <div className="glass-panel" style={{ padding: '16px', borderRadius: '16px', border: '1px solid var(--stylo-border)' }}>
                            <div className="position-relative mb-3">
                                <input
                                    className="form-control"
                                    placeholder="Search Collection..."
                                    value={search}
                                    onChange={e => setSearch(e.target.value)}
                                    style={{ paddingLeft: '44px', background: 'white' }}
                                />
                                <span style={{ position: 'absolute', top: '50%', left: '16px', transform: 'translateY(-50%)', opacity: 0.5 }}><i className="fa-solid fa-magnifying-glass"></i></span>
                            </div>
                            <div className="d-flex gap-2 overflow-auto pb-2" style={{ scrollbarWidth: 'none' }}>
                                {['', 'men', 'women'].map(g => (
                                    <button 
                                        key={`mob-${g}`}
                                        className="border-0 px-4 py-2"
                                        style={{ 
                                            borderRadius: '50px', 
                                            whiteSpace: 'nowrap',
                                            background: gender === g ? 'var(--stylo-dark)' : 'var(--stylo-bg-alt)',
                                            color: gender === g ? 'white' : 'var(--stylo-text-muted)',
                                            fontWeight: 600
                                        }}
                                        onClick={() => setFilter('gender', g)}
                                    >
                                        {g === '' ? 'All' : g.charAt(0).toUpperCase() + g.slice(1)}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Products Grid */}
                    <div className="col-lg-9">
                        {loading ? (
                            <div className="row row-cols-1 row-cols-md-2 row-cols-xl-3 g-4">
                                {[1, 2, 3, 4, 5, 6].map(i => (
                                    <div key={i} className="col">
                                        <SkeletonCard />
                                    </div>
                                ))}
                            </div>
                        ) : products.length === 0 ? (
                            <div className="text-center py-5" style={{ background: 'var(--stylo-bg-alt)', borderRadius: '32px', padding: '80px 40px', border: '1px dashed var(--stylo-border)' }}>
                                <div style={{ fontSize: '5rem', marginBottom: '24px', opacity: 0.5 }}><i className="fa-solid fa-magnifying-glass"></i></div>
                                <h3 className="fw-bolder mb-3 text-dark">No pieces found</h3>
                                <p className="text-muted fs-5 mb-4 mx-auto" style={{ maxWidth: '400px' }}>
                                    We couldn't find anything matching your current filters. Try adjusting your search criteria.
                                </p>
                                <button 
                                    className="btn-stylo-outline bg-white" 
                                    onClick={() => { setSearch(''); setFilter('gender', ''); setFilter('category_id', ''); }}
                                    style={{ padding: '14px 32px' }}
                                >
                                    Clear All Filters
                                </button>
                            </div>
                        ) : (
                            <div className="row row-cols-1 row-cols-sm-2 row-cols-xl-3 g-4 animate-fade-up animate-delay-200">
                                {products.map((product, idx) => (
                                    <div key={product.id} className="col" style={{ animationDelay: `${idx * 50}ms` }}>
                                        <ProductCard product={product} />
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <style>{`
                @keyframes pulse {
                    0%, 100% { opacity: 1; }
                    50% { opacity: .5; }
                }
            `}</style>
        </div>
    );
}