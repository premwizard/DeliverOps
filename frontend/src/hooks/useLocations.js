import { useState, useEffect } from 'react';
import { collection, onSnapshot, query } from 'firebase/firestore';
import { db } from '../firebase/firebase';

/**
 * useLocations Hook
 * 
 * Provides real-time delivery personnel locations from Firestore.
 * Listens to the 'locations' collection and updates state on any change.
 */
export const useLocations = () => {
    const [locations, setLocations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const locationsRef = collection(db, 'locations');
        const q = query(locationsRef);

        console.log('🛰️ Establishing real-time satellite link to locations cluster...');

        const unsubscribe = onSnapshot(
            q,
            (snapshot) => {
                const locationData = snapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data()
                }));
                setLocations(locationData);
                setLoading(false);
                console.log(`📡 Feed synchronized: ${locationData.length} active nodes tracked.`);
            },
            (err) => {
                console.error('❌ Tracking Interrupted:', err);
                setError(err);
                setLoading(false);
            }
        );

        // Cleanup listener on unmount
        return () => {
            console.log('🔇 Terminating satellite link...');
            unsubscribe();
        };
    }, []);

    return { locations, loading, error };
};
