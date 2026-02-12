import { useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const AuthEnforcer = () => {
    const { currentUser, loading } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const locationRef = useRef(location);

    // Keep ref updated with current location
    useEffect(() => {
        locationRef.current = location;
    }, [location]);

    useEffect(() => {
        // If loading or already logged in, do nothing
        if (loading || currentUser) return;

        const timer = setTimeout(() => {
            const currentPath = locationRef.current.pathname;

            // Do not redirect if already on auth pages
            if (['/login', '/signup'].includes(currentPath)) return;

            // Check auth state again (closure captures 'currentUser' from effect start, 
            // but we added it to dependency array, so if it changes, effect restarts/cleans up)
            // But 'loading' might change from true to false. 
            // If loading finishes and no user -> timer starts.

            console.log("Session limit reached. Redirecting to login.");
            navigate('/login', {
                state: {
                    message: "You must login to continue exploring."
                }
            });
        }, 5000); // 5 seconds

        return () => clearTimeout(timer);
    }, [currentUser, loading, navigate]); // Restart timer if auth state changes (e.g. logout)

    return null;
};

export default AuthEnforcer;
