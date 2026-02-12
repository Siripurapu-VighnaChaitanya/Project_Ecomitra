import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { doc, getDoc, collection, query, where, getDocs, limit } from 'firebase/firestore';
import { db } from '../firebase';
import { CartContext } from '../contexts/CartContext';
import ProductCard from '../components/shared/ProductCard';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import styles from './ProductDetails.module.css';

const ProductDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useContext(CartContext);
    const [product, setProduct] = useState(null);
    const [relatedProducts, setRelatedProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProductAndRelated = async () => {
            setLoading(true);
            try {
                // Fetch current product by querying the 'id' field
                // Try matching as number first (most likely), then string if needed
                let productQuery = query(collection(db, "products"), where("id", "==", parseInt(id)));
                let productSnapshot = await getDocs(productQuery);

                if (productSnapshot.empty) {
                    // Fallback: try as string
                    productQuery = query(collection(db, "products"), where("id", "==", id.toString()));
                    productSnapshot = await getDocs(productQuery);
                }

                if (!productSnapshot.empty) {
                    const productDoc = productSnapshot.docs[0];
                    const productData = { id: productDoc.id, ...productDoc.data() };
                    setProduct(productData);

                    // Fetch related products (same category, excluding current)
                    const q = query(
                        collection(db, "products"),
                        where("category", "==", productData.category),
                        limit(5)
                    );
                    const querySnapshot = await getDocs(q);
                    const related = querySnapshot.docs
                        .map(doc => ({ id: doc.id, ...doc.data() }))
                        .filter(p => p.id !== productData.id)
                        .slice(0, 4);

                    setRelatedProducts(related);
                } else {
                    console.error("No such product!");
                }
            } catch (error) {
                console.error("Error fetching product details:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchProductAndRelated();
    }, [id]);

    const handleBuyNow = () => {
        addToCart(product);
        navigate('/checkout'); // Direct to checkout
    };

    if (loading) return <LoadingSpinner />;
    if (!product) return <div className="container" style={{ padding: '4rem', textAlign: 'center' }}>Product not found.</div>;

    return (
        <div className={`container ${styles.detailsPage}`}>
            <div className={styles.productContainer}>
                <div className={styles.imageWrapper}>
                    <img src={product.image} alt={product.title} className={styles.productImage} />
                </div>
                <div className={styles.infoWrapper}>
                    <h1 className={styles.title}>{product.title}</h1>
                    <div className={styles.meta}>
                        <span className={styles.category}>{product.category}</span>
                        <span className={styles.rating}>★ {product.rating} ({product.reviews} reviews)</span>
                    </div>
                    <p className={styles.price}>${product.price.toFixed(2)}</p>
                    <p className={styles.description}>
                        This is a premium high-quality {product.title.toLowerCase()} perfect for your needs.
                        It features top-tier durability, modern design, and exceptional performance.
                        (Mock description as generated via data).
                    </p>

                    <div className={styles.actions}>
                        <button className={styles.addToCartBtn} onClick={() => addToCart(product)}>
                            Add to Cart
                        </button>
                        <button className={styles.buyNowBtn} onClick={handleBuyNow}>
                            Buy Now
                        </button>
                    </div>
                </div>
            </div>

            {relatedProducts.length > 0 && (
                <div className={styles.relatedSection}>
                    <h2>Related Products</h2>
                    <div className={styles.grid}>
                        {relatedProducts.map(p => (
                            <ProductCard key={p.id} product={p} />
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default ProductDetails;
