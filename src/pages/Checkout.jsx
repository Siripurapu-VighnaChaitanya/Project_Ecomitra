import React, { useState } from 'react';
import { useCart } from '../contexts/CartContext';
import { useNavigate } from 'react-router-dom';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';
import { useAuth } from '../contexts/AuthContext';
import Button from '../components/ui/Button';
import styles from './Checkout.module.css';
import { CheckCircle } from 'lucide-react';

const Checkout = () => {
    const { cartItems, cartTotal, clearCart } = useCart();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        address: '',
        city: '',
        zip: '',

        phone: '',
        paymentMethod: 'card'
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    if (cartItems.length === 0 && !isSuccess) {
        return (
            <div className={`container ${styles.container}`}>
                <div className={styles.empty}>
                    <h2>Your cart is empty</h2>
                    <Button onClick={() => navigate('/')}>Return to Shop</Button>
                </div>
            </div>
        );
    }

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const { currentUser } = useAuth();

    // ... inside Checkout component ...

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            // Save order to Firestore if user is logged in
            if (currentUser) {
                const orderData = {
                    userId: currentUser.uid,
                    items: cartItems,
                    total: cartTotal,
                    shipping: formData,
                    status: 'Processing',
                    createdAt: serverTimestamp(),
                    paymentMethod: formData.paymentMethod
                };

                await addDoc(collection(db, 'users', currentUser.uid, 'orders'), orderData);
            }

            // Simulate API call delay
            setTimeout(() => {
                setIsSubmitting(false);
                setIsSuccess(true);
                clearCart();
            }, 1000);
        } catch (error) {
            console.error("Error processing order:", error);
            setIsSubmitting(false);
            alert("There was an error processing your order. Please try again.");
        }
    };

    if (isSuccess) {
        return (
            <div className={`container ${styles.successContainer}`}>
                <CheckCircle size={64} className={styles.successIcon} />
                <h1>Order Confirmed!</h1>
                <p>Thank you for your purchase. A confirmation has been sent to your email.</p>
                <Button onClick={() => navigate('/')} className={styles.homeBtn}>
                    Continue Shopping
                </Button>
            </div>
        );
    }

    return (
        <div className={`container ${styles.container}`}>
            <h1 className={styles.title}>Checkout</h1>

            <div className={styles.grid}>
                {/* Form Section */}
                <div className={styles.formSection}>
                    <h2>Shipping Information</h2>
                    <form id="checkout-form" onSubmit={handleSubmit} className={styles.form}>
                        <div className={styles.inputGroup}>
                            <label>Full Name</label>
                            <input required type="text" name="name" value={formData.name} onChange={handleChange} placeholder="John Doe" />
                        </div>

                        <div className={styles.inputGroup}>
                            <label>Email</label>
                            <input required type="email" name="email" value={formData.email} onChange={handleChange} placeholder="john@example.com" />
                        </div>

                        <div className={styles.inputGroup}>
                            <label>Phone</label>
                            <input required type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="+1 234 567 8900" />
                        </div>

                        <div className={styles.inputGroup}>
                            <label>Address</label>
                            <input required type="text" name="address" value={formData.address} onChange={handleChange} placeholder="123 Main St" />
                        </div>

                        <div className={styles.row}>
                            <div className={styles.inputGroup}>
                                <label>City</label>
                                <input required type="text" name="city" value={formData.city} onChange={handleChange} placeholder="New York" />
                            </div>
                            <div className={styles.inputGroup}>
                                <label>ZIP Code</label>
                                <input required type="text" name="zip" value={formData.zip} onChange={handleChange} placeholder="10001" />
                            </div>
                        </div>

                        <div className={styles.paymentSection}>
                            <h3>Payment Method</h3>
                            <div className={styles.paymentMethods}>
                                <div
                                    className={`${styles.methodCard} ${formData.paymentMethod === 'card' ? styles.activeMethod : ''}`}
                                    onClick={() => setFormData({ ...formData, paymentMethod: 'card' })}
                                >
                                    <span>Credit/Debit Card</span>
                                </div>
                                <div
                                    className={`${styles.methodCard} ${formData.paymentMethod === 'upi' ? styles.activeMethod : ''}`}
                                    onClick={() => setFormData({ ...formData, paymentMethod: 'upi' })}
                                >
                                    <span>UPI</span>
                                </div>
                                <div
                                    className={`${styles.methodCard} ${formData.paymentMethod === 'cod' ? styles.activeMethod : ''}`}
                                    onClick={() => setFormData({ ...formData, paymentMethod: 'cod' })}
                                >
                                    <span>Cash on Delivery</span>
                                </div>
                            </div>

                            {formData.paymentMethod === 'card' && (
                                <div className={styles.paymentDetails}>
                                    <div className={styles.inputGroup}>
                                        <label>Card Number</label>
                                        <input type="text" placeholder="0000 0000 0000 0000" maxLength="19" />
                                    </div>
                                    <div className={styles.row}>
                                        <div className={styles.inputGroup}>
                                            <label>Expiry</label>
                                            <input type="text" placeholder="MM/YY" maxLength="5" />
                                        </div>
                                        <div className={styles.inputGroup}>
                                            <label>CVV</label>
                                            <input type="text" placeholder="123" maxLength="3" />
                                        </div>
                                    </div>
                                </div>
                            )}

                            {formData.paymentMethod === 'upi' && (
                                <div className={styles.paymentDetails}>
                                    <div className={styles.inputGroup}>
                                        <label>UPI ID</label>
                                        <input type="text" placeholder="username@upi" />
                                    </div>
                                </div>
                            )}

                            {formData.paymentMethod === 'cod' && (
                                <div className={styles.infoBox}>
                                    <p>Pay cash upon delivery. Additional $5 handling fee may apply.</p>
                                </div>
                            )}
                        </div>

                        <Button type="submit" size="lg" disabled={isSubmitting} className={styles.submitBtn}>
                            {isSubmitting ? 'Processing...' : `Pay $${cartTotal.toFixed(2)}`}
                        </Button>
                    </form>
                </div>

                {/* Order Summary */}
                <div className={styles.summarySection}>
                    <h2>Order Summary</h2>
                    <div className={styles.summaryCard}>
                        {cartItems.map(item => (
                            <div key={item.id} className={styles.summaryItem}>
                                <span>{item.title} (x{item.quantity})</span>
                                <span>${(item.price * item.quantity).toFixed(2)}</span>
                            </div>
                        ))}
                        <div className={styles.divider} />
                        <div className={styles.summaryTotal}>
                            <span>Total</span>
                            <span>${cartTotal.toFixed(2)}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
