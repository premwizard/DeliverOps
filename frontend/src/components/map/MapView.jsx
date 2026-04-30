import React, { useEffect, useRef, useState } from 'react';
import { Loader } from '@googlemaps/js-api-loader';
import { Layers, MapPin, Navigation2, Satellite, AlertTriangle } from 'lucide-react';
import { cn } from '../../utils/utils';
import Button from '../common/Button';

/**
 * MapView Component - REAL Google Maps Integration
 * 
 * @param {Array} locations - Array of { employeeId, lat, lng, status, name }
 * @param {Object} focusLocation - { lat, lng } to center on
 * @param {string} className - Additional CSS classes
 */
const MapView = ({ locations = [], focusLocation = null, className }) => {
    const mapRef = useRef(null);
    const googleMapRef = useRef(null);
    const markersRef = useRef({});
    const [mapError, setMapError] = useState(null);
    const [isSatellite, setIsSatellite] = useState(false);

    useEffect(() => {
        const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

        if (!apiKey) {
            setMapError("Missing Google Maps API Key in environment.");
            return;
        }

        const loader = new Loader({
            apiKey: apiKey,
            version: 'weekly',
            libraries: ['places']
        });

        loader.load().then((google) => {
            const defaultCenter = { lat: 28.6139, lng: 77.2090 }; // New Delhi

            googleMapRef.current = new google.maps.Map(mapRef.current, {
                center: focusLocation || defaultCenter,
                zoom: 12,
                styles: mapDarkStyles, // Custom VIVA Dark Theme
                disableDefaultUI: true,
                mapTypeId: isSatellite ? 'satellite' : 'roadmap',
                zoomControl: false,
                gestureHandling: 'greedy'
            });
        }).catch(e => {
            console.error("Map Load Error:", e);
            setMapError("Failed to initialize satellite grid.");
        });
    }, []);

    // Handle Satellite Toggle
    useEffect(() => {
        if (googleMapRef.current) {
            googleMapRef.current.setMapTypeId(isSatellite ? 'satellite' : 'roadmap');
        }
    }, [isSatellite]);

    // Update Markers
    useEffect(() => {
        if (!googleMapRef.current || !window.google) return;

        const google = window.google;

        // Sync markers with locations array
        const currentIds = locations.map(l => l.employeeId);

        // Remove stale markers
        Object.keys(markersRef.current).forEach(id => {
            if (!currentIds.includes(id)) {
                markersRef.current[id].setMap(null);
                delete markersRef.current[id];
            }
        });

        // Add or update markers
        locations.forEach(loc => {
            const pos = { lat: parseFloat(loc.lat), lng: parseFloat(loc.lng) };

            if (markersRef.current[loc.employeeId]) {
                // Smooth update existing marker
                markersRef.current[loc.employeeId].setPosition(pos);
            } else {
                // Create new marker
                const marker = new google.maps.Marker({
                    position: pos,
                    map: googleMapRef.current,
                    title: loc.name || loc.employeeId,
                    icon: {
                        path: google.maps.SymbolPath.CIRCLE,
                        fillColor: loc.status === 'online' ? '#22c55e' : '#ef4444',
                        fillOpacity: 1,
                        strokeWeight: 4,
                        strokeColor: '#000',
                        scale: 10,
                    }
                });

                // Add InfoWindow
                const infoWindow = new google.maps.InfoWindow({
                    content: `
                        <div style="padding: 10px; color: #000; font-family: Inter, sans-serif;">
                            <p style="font-weight: 900; margin: 0; text-transform: uppercase;">${loc.name || 'Unknown Unit'}</p>
                            <p style="font-size: 10px; color: #666; margin: 2px 0;">ID: ${loc.employeeId}</p>
                            <p style="font-size: 10px; font-weight: 700; color: ${loc.status === 'online' ? '#16a34a' : '#dc2626'}">${loc.status.toUpperCase()}</p>
                        </div>
                    `
                });

                marker.addListener('click', () => {
                    infoWindow.open(googleMapRef.current, marker);
                });

                markersRef.current[loc.employeeId] = marker;
            }
        });

        // Re-focus if requested
        if (focusLocation && googleMapRef.current) {
            googleMapRef.current.panTo(focusLocation);
            googleMapRef.current.setZoom(15);
        }

    }, [locations, focusLocation]);

    if (mapError) {
        return (
            <div className={cn("bg-slate-900 flex flex-col items-center justify-center p-8 text-center rounded-3xl border border-red-900/20", className)}>
                <AlertTriangle size={48} className="text-red-600 mb-4 animate-pulse" />
                <h3 className="text-white font-black uppercase italic tracking-widest text-xl">Tactical Grid Failure</h3>
                <p className="text-slate-500 text-xs mt-2 max-w-xs">{mapError}</p>
                <Button variant="outline" className="mt-6 border-red-600/30 text-red-600" onClick={() => window.location.reload()}>
                    Retry Connection
                </Button>
            </div>
        );
    }

    return (
        <div className={cn("relative overflow-hidden bg-slate-900 rounded-[32px] group", className)}>
            <div ref={mapRef} className="w-full h-full" />

            {/* UI Overlays */}
            <div className="absolute top-6 left-6 flex flex-col gap-2">
                <div className="bg-red-600 px-4 py-2 rounded-2xl flex items-center gap-2 shadow-2xl">
                    <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                    <span className="text-[10px] text-white font-black uppercase tracking-widest">Live Feed Active</span>
                </div>
            </div>

            <div className="absolute top-6 right-6 flex flex-col gap-3">
                <Button
                    variant="secondary"
                    size="icon"
                    className={cn("h-12 w-12 bg-slate-950/80 hover:bg-red-600 text-white border-0 shadow-2xl backdrop-blur-md transition-all", isSatellite && "bg-red-600")}
                    onClick={() => setIsSatellite(!isSatellite)}
                >
                    <Satellite size={22} />
                </Button>
                <Button
                    variant="secondary"
                    size="icon"
                    className="h-12 w-12 bg-slate-950/80 hover:bg-red-600 text-white border-0 shadow-2xl backdrop-blur-md transition-all"
                    onClick={() => {
                        if (googleMapRef.current) googleMapRef.current.setZoom((googleMapRef.current.getZoom() || 12) + 1);
                    }}
                >
                    <Navigation2 size={22} />
                </Button>
            </div>

            {/* Empty State Overlay */}
            {locations.length === 0 && !mapError && (
                <div className="absolute inset-0 bg-slate-950/40 backdrop-blur-[2px] pointer-events-none flex items-center justify-center">
                    <div className="text-center animate-in fade-in zoom-in duration-500">
                        <MapPin size={40} className="text-red-600 mx-auto mb-4 opacity-50" />
                        <p className="text-white font-black uppercase italic tracking-[0.2em] text-xs">No Active Nodes Located</p>
                    </div>
                </div>
            )}
        </div>
    );
};

// Premium VIVA Dark Map Styles
const mapDarkStyles = [
    { "elementType": "geometry", "stylers": [{ "color": "#121214" }] },
    { "elementType": "labels.text.stroke", "stylers": [{ "color": "#121214" }] },
    { "elementType": "labels.text.fill", "stylers": [{ "color": "#746855" }] },
    { "featureType": "administrative.locality", "elementType": "labels.text.fill", "stylers": [{ "color": "#d59563" }] },
    { "featureType": "poi", "elementType": "labels.text.fill", "stylers": [{ "color": "#d59563" }] },
    { "featureType": "road", "elementType": "geometry", "stylers": [{ "color": "#38414e" }] },
    { "featureType": "road", "elementType": "geometry.stroke", "stylers": [{ "color": "#212a37" }] },
    { "featureType": "road", "elementType": "labels.text.fill", "stylers": [{ "color": "#9ca5b3" }] },
    { "featureType": "road.highway", "elementType": "geometry", "stylers": [{ "color": "#746855" }] },
    { "featureType": "road.highway", "elementType": "geometry.stroke", "stylers": [{ "color": "#c42a2a" }] },
    { "featureType": "water", "elementType": "geometry", "stylers": [{ "color": "#17263c" }] }
];

export default MapView;

