import React from 'react';
import { X, Minus, Plus, Trash2 } from 'lucide-react';
import { useCart } from '../../contexts/CartContext';
import { useNavigate } from 'react-router-dom';
import Button from '../ui/Button';
import styles from './CartSidebar.module.css';

const CartSidebar = () => {
    const { isCartOpen, setIsCartOpen, cartItems, removeFromCart, updateQuantity, cartTotal } = useCart();
    const navigate = useNavigate();

    if (!isCartOpen) return null;

    const handleCheckout = () => {
        setIsCartOpen(false);
        navigate('/checkout');
    };

    return (
        <>
            <div className={styles.overlay} onClick={() => setIsCartOpen(false)} />
            <div className={styles.sidebar}>
                <div className={styles.header}>
                    <h2>Your Cart ({cartItems.length})</h2>
                    <button className={styles.closeBtn} onClick={() => setIsCartOpen(false)}>
                        <X size={24} />
                    </button>
                </div>

                <div className={styles.items}>
                    {cartItems.length === 0 ? (
                        <div className={styles.empty}>
                            <p>Your cart is empty.</p>
                            <Button variant="outline" onClick={() => setIsCartOpen(false)}>Start Shopping</Button>
                        </div>
                    ) : (
                        cartItems.map(item => (
                            <div key={item.id} className={styles.item}>
                                <img src={item.image} alt={item.title} className={styles.itemImage} />
                                <div className={styles.itemDetails}>
                                    <h4 className={styles.itemTitle}>{item.title}</h4>
                                    <p className={styles.itemPrice}>${item.price.toFixed(2)}</p>
                                    <div className={styles.controls}>
                                        <button
                                            className={styles.qtyBtn}
                                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                        >
                                            <Minus size={16} />
                                        </button>
                                        <span>{item.quantity}</span>
                                        <button
                                            className={styles.qtyBtn}
                                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                        >
                                            <Plus size={16} />
                                        </button>
                                        <button
                                            className={styles.removeBtn}
                                            onClick={() => removeFromCart(item.id)}
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {cartItems.length > 0 && (
                    <div className={styles.footer}>
                        <div className={styles.total}>
                            <span>Subtotal</span>
                            <span>${cartTotal.toFixed(2)}</span>
                        </div>
                        <Button className={styles.checkoutBtn} onClick={handleCheckout}>
                            Checkout
                        </Button>
                    </div>
                )}
            </div>
        </>
    );
};

export default CartSidebar;
