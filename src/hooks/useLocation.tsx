import * as Location from "expo-location";
import { useEffect, useState } from "react";

interface UseLocationReturn {
    location: Location.LocationObject | null;
    error: string | null;
}

export const useLocation = (): UseLocationReturn => {
    const [location, setLocation] = useState<Location.LocationObject | null>(null);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const getLocation = async () => {
            try {
                const { status } = await Location.requestForegroundPermissionsAsync();

                if (status !== "granted") {
                    setError("Permiso de ubicación denegado");
                    return;
                }

                const currentLocation = await Location.getCurrentPositionAsync({
                    accuracy: Location.Accuracy.High,
                });
                setLocation(currentLocation);
            } catch (err) {
                setError("Error al obtener la ubicación");
                console.error(err);
            }
        };

        getLocation();
    }, []);

    return { location, error };
};