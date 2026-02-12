import React, { useState, useMemo, useEffect } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebase';
import ProductCard from '../components/shared/ProductCard';
import FilterBar from '../components/shared/FilterBar';
// import productsData from '../data/products.json'; // Removed static data
import LoadingSpinner from '../components/ui/LoadingSpinner';
import styles from './Home.module.css';

const Home = ({ searchQuery }) => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeCategory, setActiveCategory] = useState('All');
    const [priceRange, setPriceRange] = useState([0, 1000]);
    const [sortBy, setSortBy] = useState('featured');

    // Fetch products from Firestore
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const querySnapshot = await getDocs(collection(db, "products"));
                const productsList = querySnapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data()
                }));
                setProducts(productsList);
            } catch (error) {
                console.error("Error fetching products: ", error);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    // Extract unique categories
    const categories = useMemo(() => {
        return [...new Set(products.map(p => p.category))];
    }, [products]);

    // Filter and Sort Logic
    const filteredProducts = useMemo(() => {
        let result = products;

        // Filter by Category
        if (activeCategory !== 'All') {
            result = result.filter(p => p.category === activeCategory);
        }

        if (searchQuery) {
            result = result.filter(p => p.title.toLowerCase().includes(searchQuery.toLowerCase()));
        }

        // Sort
        if (sortBy === 'price-low') {
            result.sort((a, b) => a.price - b.price);
        } else if (sortBy === 'price-high') {
            result.sort((a, b) => b.price - a.price);
        } else if (sortBy === 'rating') {
            result.sort((a, b) => b.rating - a.rating);
        }

        return result;
    }, [products, activeCategory, sortBy, searchQuery]);

    if (loading) {
        return <LoadingSpinner />;
    }

    return (
        <div className={styles.home}>
            {/* Hero Section */}
            <section className={styles.hero}>
                <div className={`container ${styles.heroContainer}`}>
                    <div className={styles.heroContent}>
                        <h1>Premium Products for a Modern Lifestyle</h1>
                        <p>Discover our curated collection of electronics, fashion, and home essentials.</p>
                        <button className={styles.heroBtn} onClick={() => document.getElementById('shop').scrollIntoView({ behavior: 'smooth' })}>
                            Shop Now
                        </button>
                    </div>
                </div>
            </section>

            <div id="shop" className="container" style={{ padding: '2rem 1rem' }}>
                <FilterBar
                    categories={categories}
                    activeCategory={activeCategory}
                    onCategoryChange={setActiveCategory}
                    sortBy={sortBy}
                    onSortChange={setSortBy}
                />

                <div className={styles.grid}>
                    {filteredProducts.length > 0 ? (
                        filteredProducts.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))
                    ) : (
                        <div className={styles.noResults}>
                            <p>No products found.</p>
                            <button
                                onClick={() => { setActiveCategory('All'); }} // Reset search via parent if needed, but here just category
                                className={styles.resetBtn}
                            >
                                Reset Filters
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Home;
