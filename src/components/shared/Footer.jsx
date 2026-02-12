import React from 'react';
import styles from './Footer.module.css';

const Footer = () => {
    return (
        <footer className={styles.footer}>
            <div className={`container ${styles.container}`}>
                <div className={styles.grid}>
                    <div>
                        <h3 className={styles.logo}>Ecomitra</h3>
                        <p className={styles.text}>Your premium shopping companion.</p>
                    </div>
                    <div>
                        <h4 className={styles.heading}>Shop</h4>
                        <ul className={styles.list}>
                            <li>Electronics</li>
                            <li>Fashion</li>
                            <li>Home</li>
                        </ul>
                    </div>
                    <div>
                        <h4 className={styles.heading}>Support</h4>
                        <ul className={styles.list}>
                            <li>FAQ</li>
                            <li>Shipping</li>
                            <li>Returns</li>
                        </ul>
                    </div>
                    <div>
                        <p className={styles.copyright}>© {new Date().getFullYear()} Ecomitra. All rights reserved.</p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
