import React, { createContext, useContext, useEffect, useState } from 'react';
import { doc, getDoc, setDoc, updateDoc, arrayUnion, arrayRemove, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase';
import { useAuth } from './AuthContext';

const WishlistContext = createContext();

export const useWishlist = () => {
    return useContext(WishlistContext);
};

export const WishlistProvider = ({ children }) => {
    const { currentUser } = useAuth();
    const [wishlist, setWishlist] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!currentUser) {
            setWishlist([]);
            return;
        }

        setLoading(true);
        const docRef = doc(db, 'users', currentUser.uid);

        const unsubscribe = onSnapshot(docRef, (docSnap) => {
            if (docSnap.exists() && docSnap.data().wishlist) {
                setWishlist(docSnap.data().wishlist);
            } else {
                setWishlist([]);
            }
            setLoading(false);
        });

        return unsubscribe;
    }, [currentUser]);

    const addToWishlist = async (product) => {
        if (!currentUser) return;
        const docRef = doc(db, 'users', currentUser.uid);
        try {
            const docSnap = await getDoc(docRef);
            if (!docSnap.exists()) {
                await setDoc(docRef, { wishlist: [product] }, { merge: true });
            } else {
                await updateDoc(docRef, {
                    wishlist: arrayUnion(product)
                });
            }
        } catch (error) {
            console.error("Error adding to wishlist:", error);
        }
    };

    const removeFromWishlist = async (productId) => {
        if (!currentUser) return;
        const docRef = doc(db, 'users', currentUser.uid);
        try {
            // Firestore arrayRemove needs the exact object, but usually we only have ID for removal in UI.
            // A better way for arrays of objects is to read, filter, and write back, or use just IDs in wishlist.
            // For simplicity in this demo, let's assume we pass the full product or filter it out.
            // Actually, arrayRemove works by value. If product object changes (refs), it might fail.
            // Safer approach: Read, Filter, Update.

            const docSnap = await getDoc(docRef);
            if (docSnap.exists()) {
                const currentWishlist = docSnap.data().wishlist || [];
                const updatedWishlist = currentWishlist.filter(item => item.id !== productId);
                await updateDoc(docRef, { wishlist: updatedWishlist });
            }
        } catch (error) {
            console.error("Error removing from wishlist:", error);
        }
    };

    const isInWishlist = (productId) => {
        return wishlist.some(item => item.id === productId);
    };

    const value = {
        wishlist,
        addToWishlist,
        removeFromWishlist,
        isInWishlist,
        loading
    };

    return (
        <WishlistContext.Provider value={value}>
            {children}
        </WishlistContext.Provider>
    );
};
