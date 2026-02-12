import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useWishlist } from '../contexts/WishlistContext';
import { doc, getDocs, collection, query, where, orderBy } from 'firebase/firestore';
import { db } from '../firebase';
import ProductCard from '../components/shared/ProductCard';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import { Package, Heart, User, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import styles from './Profile.module.css';

const Profile = () => {
    const { currentUser, logout } = useAuth();
    const { wishlist } = useWishlist();
    const [activeTab, setActiveTab] = useState('orders'); // 'details', 'orders', 'wishlist'
    const [orders, setOrders] = useState([]);
    const [loadingOrders, setLoadingOrders] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        if (!currentUser) return;

        const fetchOrders = async () => {
            try {
                // Assuming orders are stored in 'orders' collection with userId field
                // Or in 'users/{uid}/orders' subcollection. Plan said 'users/{uid}/orders'.
                const ordersRef = collection(db, 'users', currentUser.uid, 'orders');
                const q = query(ordersRef, orderBy('createdAt', 'desc'));
                const querySnapshot = await getDocs(q);
                const ordersData = querySnapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data()
                }));
                setOrders(ordersData);
            } catch (error) {
                console.error("Error fetching orders:", error);
            } finally {
                setLoadingOrders(false);
            }
        };

        fetchOrders();
    }, [currentUser]);

    const handleLogout = async () => {
        try {
            await logout();
            navigate('/login');
        } catch (error) {
            console.error("Failed to log out", error);
        }
    };

    if (!currentUser) return <LoadingSpinner />;

    return (
        <div className="container" style={{ padding: '2rem 0' }}>
            <div className={styles.profileLayout}>
                {/* Sidebar */}
                <div className={styles.sidebar}>
                    <div className={styles.userInfo}>
                        <div className={styles.avatar}>
                            {currentUser.displayName ? currentUser.displayName[0].toUpperCase() : 'U'}
                        </div>
                        <div className={styles.userDetails}>
                            <h3>{currentUser.displayName || 'User'}</h3>
                            <p>{currentUser.email}</p>
                        </div>
                    </div>

                    <nav className={styles.nav}>
                        <button
                            className={`${styles.navItem} ${activeTab === 'orders' ? styles.active : ''}`}
                            onClick={() => setActiveTab('orders')}
                        >
                            <Package size={20} /> My Orders
                        </button>
                        <button
                            className={`${styles.navItem} ${activeTab === 'wishlist' ? styles.active : ''}`}
                            onClick={() => setActiveTab('wishlist')}
                        >
                            <Heart size={20} /> Wishlist
                        </button>
                        <button
                            className={styles.logoutBtn}
                            onClick={handleLogout}
                        >
                            <LogOut size={20} /> Logout
                        </button>
                    </nav>
                </div>

                {/* Content Area */}
                <div className={styles.content}>
                    {activeTab === 'orders' && (
                        <div>
                            <h2 className={styles.sectionTitle}>Order History</h2>
                            {loadingOrders ? (
                                <LoadingSpinner />
                            ) : orders.length > 0 ? (
                                <div className={styles.ordersList}>
                                    {orders.map(order => (
                                        <div key={order.id} className={styles.orderCard}>
                                            <div className={styles.orderHeader}>
                                                <div>
                                                    <span className={styles.orderId}>Order #{order.id.slice(0, 8)}</span>
                                                    <span className={styles.orderDate}>
                                                        {order.createdAt?.toDate().toLocaleDateString()}
                                                    </span>
                                                </div>
                                                <span className={`${styles.status} ${styles[order.status?.toLowerCase()]}`}>
                                                    {order.status || 'Processing'}
                                                </span>
                                            </div>
                                            <div className={styles.orderItems}>
                                                {order.items?.map((item, idx) => (
                                                    <div key={idx} className={styles.orderItem}>
                                                        <span>{item.title} x {item.quantity}</span>
                                                        <span>${(item.price * item.quantity).toFixed(2)}</span>
                                                    </div>
                                                ))}
                                            </div>
                                            <div className={styles.orderFooter}>
                                                <span>Total Amount</span>
                                                <span className={styles.orderTotal}>${order.total?.toFixed(2)}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className={styles.emptyState}>
                                    <Package size={48} />
                                    <p>No orders yet</p>
                                    <button onClick={() => navigate('/')} className={styles.shopBtn}>Start Shopping</button>
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === 'wishlist' && (
                        <div>
                            <h2 className={styles.sectionTitle}>My Wishlist ({wishlist.length})</h2>
                            {wishlist.length > 0 ? (
                                <div className={styles.wishlistGrid}>
                                    {wishlist.map(product => (
                                        <ProductCard key={product.id} product={product} />
                                    ))}
                                </div>
                            ) : (
                                <div className={styles.emptyState}>
                                    <Heart size={48} />
                                    <p>Your wishlist is empty</p>
                                    <button onClick={() => navigate('/')} className={styles.shopBtn}>Browse Products</button>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Profile;
