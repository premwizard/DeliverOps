import { createContext, useEffect, useState, useCallback } from 'react';
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  createUserWithEmailAndPassword,
  updateProfile,
} from 'firebase/auth';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '../firebase/firebase';

const AuthContext = createContext(null);

export { AuthContext };

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [userRole, setUserRole] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [authLoading, setAuthLoading] = useState(true); // Initial auth check
  const [loading, setLoading] = useState(false); // Action loading (login/register)
  const [error, setError] = useState(null);

  /**
   * Enhanced error message mapping
   */
  const getAuthErrorMessage = (code) => {
    const errors = {
      'auth/api-key-not-valid': 'Firebase API configuration error. Please contact sysadmin.',
      'auth/invalid-api-key': 'Security handshake failed. Invalid API credentials.',
      'auth/email-already-in-use': 'Unauthorized: This email is already registered in the grid.',
      'auth/invalid-email': 'Protocol error: Please enter a valid email signature.',
      'auth/user-not-found': 'Access Denied: Node not found in registry.',
      'auth/wrong-password': 'Authentication failed: Invalid security key.',
      'auth/invalid-credential': 'Login failed: Invalid node credentials.',
      'auth/network-request-failed': 'Uplink lost. Please check your satellite connection.',
      'auth/too-many-requests': 'Security Lock: Too many failed attempts. Try again later.',
      'auth/user-disabled': 'Account Suspended: Contact operations command.',
    };
    return errors[code] || `System Error [${code}]: Please retry the operation.`;
  };


  /**
   * 4️⃣ & 5️⃣ FIREBASE AUTH + FIRESTORE SYNC
   * Safely fetches or creates a user profile in Firestore
   */
  const fetchOrCreateProfile = useCallback(async (user) => {
    // GUARD: Do NOT call Firestore until auth is ready and user exists
    if (!user || !user.uid) {
      console.warn('ℹ️ Skip profile fetch: User not authenticated');
      return null;
    }

    try {
      console.log('🔍 Syncing Firestore profile for:', user.uid);
      const userDocRef = doc(db, 'users', user.uid);
      const userDoc = await getDoc(userDocRef);

      if (userDoc.exists()) {
        const profile = userDoc.data();
        console.log('✅ Firestore profile found:', profile);
        return profile;
      } else {
        console.log('✨ No document found. Automatically creating user profile...');
        const newProfile = {
          uid: user.uid,
          email: user.email,
          displayName: user.displayName || user.email.split('@')[0],
          role: 'Team Leader', // Default production role
          createdAt: serverTimestamp(),
          lastLogin: serverTimestamp(),
          isActive: true
        };

        await setDoc(userDocRef, newProfile);
        console.log('✅ Firestore profile created successfully');
        return newProfile;
      }
    } catch (err) {
      // 6️⃣ LOG CLEAR ERRORS - NEVER CRASH
      if (err.message?.includes('offline')) {
        console.error('❌ Firestore Error: Client is offline. Ensure Firestore is enabled in Console.');
      } else {
        console.error('❌ Firestore profile sync error:', err.message);
      }

      // Return a safe fallback to keep the app running
      return {
        uid: user.uid,
        email: user.email,
        displayName: user.displayName || 'User',
        role: 'Team Leader',
        isFallback: true
      };
    }
  }, []);

  useEffect(() => {
    console.log('🔐 [AuthContext] Initializing auth state listener...');

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setAuthLoading(true);
      try {
        if (user) {
          console.log('✅ [AuthContext] Firebase Auth success:', user.email);
          setCurrentUser(user);

          console.log('🔄 [AuthContext] Attempting Firestore profile sync for:', user.uid);
          const profile = await fetchOrCreateProfile(user);

          if (profile) {
            console.log('✅ [AuthContext] Firestore profile synced:', profile.role);
            setUserProfile(profile);
            setUserRole(profile.role);
          } else {
            console.warn('⚠️ [AuthContext] No profile returned from sync');
          }
        } else {
          console.log('ℹ️ [AuthContext] No authenticated user detected');
          setCurrentUser(null);
          setUserRole(null);
          setUserProfile(null);
        }
      } catch (err) {
        console.error('❌ [AuthContext] Auth listener caught error:', err);
      } finally {
        console.log('🏁 [AuthContext] Auth-Profile resolution complete');
        setAuthLoading(false);
      }
    });

    return () => unsubscribe();
  }, [fetchOrCreateProfile]);

  // Login with email and password
  const login = async (email, password) => {
    setError(null);
    setLoading(true);

    try {
      console.log('🔑 [AuthContext] Invoking signInWithEmailAndPassword...');
      const result = await signInWithEmailAndPassword(auth, email, password);
      console.log('✅ [AuthContext] Login successful');

      // Manual sync for immediate state update during login action
      const profile = await fetchOrCreateProfile(result.user);
      if (profile) {
        setUserProfile(profile);
        setUserRole(profile.role);
      }

      return result.user;
    } catch (err) {
      console.error('❌ [AuthContext] Login failed:', err.code);
      const errorMessage = getAuthErrorMessage(err.code);
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  };


  // Register new user (Admin only)
  const register = async (email, password, role, displayName = '') => {
    setError(null);
    setLoading(true);

    try {
      const result = await createUserWithEmailAndPassword(auth, email, password);

      if (displayName) {
        await updateProfile(result.user, { displayName });
      }

      const profileData = {
        uid: result.user.uid,
        email,
        role: role || 'Team Leader',
        displayName: displayName || email.split('@')[0],
        createdAt: serverTimestamp(),
        isActive: true,
      };

      await setDoc(doc(db, 'users', result.user.uid), profileData);

      // Update local state
      setCurrentUser(result.user);
      setUserProfile(profileData);
      setUserRole(profileData.role);

      return result.user;
    } catch (err) {
      console.error('❌ Registration error:', err.code);
      setError(getAuthErrorMessage(err.code));
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Create employee account
  const createEmployeeAccount = async (name, phone, email, password) => {
    setError(null);
    setLoading(true);
    try {
      const timestamp = Math.floor(Date.now() / 1000);
      const random = Math.random().toString(36).substring(2, 6).toUpperCase();
      const employeeId = `EMP-${timestamp}-${random}`;

      const result = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(result.user, { displayName: name });

      await setDoc(doc(db, 'employees', result.user.uid), {
        employeeId,
        name,
        phone,
        email,
        role: 'employee',
        isActive: true,
        createdAt: serverTimestamp(),
      });

      return { userId: result.user.uid, employeeId };
    } catch (err) {
      setError(getAuthErrorMessage(err.code));
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    setAuthLoading(true);
    try {
      await signOut(auth);
      setCurrentUser(null);
      setUserRole(null);
      setUserProfile(null);
    } catch (err) {
      setError(getAuthErrorMessage(err.code));
    } finally {
      setAuthLoading(false);
    }
  };

  const value = {
    currentUser,
    userProfile,
    userRole,
    loading: authLoading || loading,
    authLoading,
    error,
    login,
    register,
    logout,
    createEmployeeAccount,
    setError,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

