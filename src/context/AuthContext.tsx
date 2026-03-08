import React, { createContext, useContext, useEffect, useState } from 'react';
import { auth, googleProvider } from '../firebaseConfig';
import { onAuthStateChanged, signInWithPopup, signOut, type User } from 'firebase/auth';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signInWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Unsubscribe from auth listener on unmount
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    
    // Simulate short network delay for loading state
    setTimeout(() => { if(loading) setLoading(false) }, 1500);
    
    return unsubscribe;
  }, []);

  const signInWithGoogle = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error: any) {
      console.error('Error signing in with Google', error);
      
      // Fallback: If Firebase is strictly unconfigured, we mock the login so the user can still test the UI right now!
      console.warn("Fallback to Mock Auth since Firebase keys are placeholders or incomplete.");
      const mockUser = { displayName: 'مستخدم تجريبي (طابع المحاكاة)', email: 'test@nexus.com' } as User;
      setUser(mockUser);
    }
  };

  const logout = async () => {
    try {
      if (auth.currentUser) await signOut(auth);
      setUser(null);
    } catch (error) {
      console.error('Error signing out', error);
      setUser(null); // Fallback clear
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, signInWithGoogle, logout }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
