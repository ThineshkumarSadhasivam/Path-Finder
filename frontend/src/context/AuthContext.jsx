import { useState, useEffect } from 'react';
import { AuthContext } from './auth.js';

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);

    useEffect(() => {
        let isMounted = true;
        
        try {
            const userInfo = localStorage.getItem('userInfo');
            if (userInfo && isMounted) {
                const userData = JSON.parse(userInfo);
                // Use setTimeout to defer state update and avoid synchronous setState warning
                setTimeout(() => {
                    if (isMounted) {
                        setUser(userData);
                    }
                }, 0);
            }
        } catch (error) {
            console.error('Failed to parse user info:', error);
            localStorage.removeItem('userInfo');
        }
        
        return () => {
            isMounted = false;
        };
    }, []);

    const login = (userData) => {
        localStorage.setItem('userInfo', JSON.stringify(userData));
        setUser(userData);
    };

    const logout = () => {
        localStorage.removeItem('userInfo');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export { AuthProvider, AuthContext };
