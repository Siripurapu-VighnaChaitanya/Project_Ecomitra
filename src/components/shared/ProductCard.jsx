import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Star, ShoppingCart, Check, Heart } from 'lucide-react';
import { useCart } from '../../contexts/CartContext';
import { useWishlist } from '../../contexts/WishlistContext';
import { useAuth } from '../../contexts/AuthContext';
import Button from '../ui/Button';
import styles from './ProductCard.module.css';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();
    const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
    const { currentUser } = useAuth();
    const navigate = useNavigate();
    const [isAdded, setIsAdded] = useState(false);

    const isWishlisted = isInWishlist(product.id);

    const handleAddToCart = (e) => {
        e.preventDefault();
        addToCart(product);
        setIsAdded(true);
        setTimeout(() => setIsAdded(false), 2000);
    };

    const handleWishlistClick = async (e) => {
        e.preventDefault();
        if (!currentUser) {
            navigate('/login');
            return;
        }
        if (isWishlisted) {
            await removeFromWishlist(product.id);
        } else {
            await addToWishlist(product);
        }
    };

    return (
        <div className={styles.card}>
            <div className={styles.imageWrapper}>
                <Link to={`/product/${product.id}`} className={styles.imageLink}>
                    <img src={product.image} alt={product.title} className={styles.image} loading="lazy" />
                </Link>

                <button
                    className={`${styles.wishlistBtn} ${isWishlisted ? styles.active : ''}`}
                    onClick={handleWishlistClick}
                    title={isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
                >
                    <Heart size={18} fill={isWishlisted ? "currentColor" : "none"} />
                </button>

                <div className={styles.overlay}>
                    <button
                        className={styles.quickAdd}
                        onClick={handleAddToCart}
                        title="Add to Cart"
                    >
                        {isAdded ? <Check size={16} /> : <ShoppingCart size={16} />}
                    </button>
                </div>
            </div>

            <div className={styles.content}>
                <div className={styles.header}>
                    <span className={styles.category}>{product.category}</span>
                    <div className={styles.rating}>
                        <Star size={14} fill="currentColor" className={styles.star} />
                        <span>{product.rating}</span>
                    </div>
                </div>

                <Link to={`/product/${product.id}`} className={styles.titleLink}>
                    <h3 className={styles.title}>{product.title}</h3>
                </Link>

                <div className={styles.footer}>
                    <span className={styles.price}>${product.price.toFixed(2)}</span>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
