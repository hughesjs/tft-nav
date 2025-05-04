import DestinationModal from "@/components/Modals/DestinationModal";
import * as Location from 'expo-location';
import { useEffect, useRef, useState } from "react";
import { Button, StyleSheet, View } from 'react-native';
import MapView from 'react-native-maps';

export default function Map() {
    const [modalVisible, setModalVisible] = useState(false);
    const [location, setLocation] = useState<Location.LocationObject | null>(null);
    const [errorMsg, setErrorMsg] = useState<string | null>(null);
    const mapRef = useRef<MapView | null>(null);

    useEffect(() => {
        async function watchLocation() {
            let { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== 'granted') {
                setErrorMsg('Permission to access location was denied');
                return;
            }

            // Get the initial position
            const initialLocation = await Location.getCurrentPositionAsync({});
            setLocation(initialLocation);
            if (mapRef.current) {
                mapRef.current.animateToRegion({
                    latitude: initialLocation.coords.latitude,
                    longitude: initialLocation.coords.longitude,
                    latitudeDelta: 0.0922,
                    longitudeDelta: 0.0421,
                }, 1000);
            }

            // Watch for location updates - Only used when in the foreground
            const locationSubscription = await Location.watchPositionAsync(
                {
                    accuracy: Location.Accuracy.High,
                    distanceInterval: 10,
                    timeInterval: 5000,
                },
                (newLocation) => {
                    const zoom = 0.01; // Replace with calculation based on speed or something eventually
                    console.log("New location:", newLocation);
                    setLocation(newLocation);
                    if (mapRef.current) {
                        mapRef.current.animateToRegion({
                            latitude: newLocation.coords.latitude,
                            longitude: newLocation.coords.longitude,
                            latitudeDelta: zoom,
                            longitudeDelta: zoom,
                        }, 500);
                    }
                }
            );

            const locationUpdates = await Location.startLocationUpdatesAsync("BACKGROUND_LOCATION_TASK", {accuracy: Location.Accuracy.High});

            return () => {
                locationSubscription.remove();
            };
        }
        watchLocation();
    }, []);


    return (
        <View style={styles.container}>
            <MapView style={styles.map} ref={mapRef} showsUserLocation={location != null} />
            <Button title="Set Destination" onPress={() => setModalVisible(true)} />
            <DestinationModal visible={modalVisible} onClose={() => setModalVisible(false)}></DestinationModal>
        </View>
    )
}



const styles = StyleSheet.create({
    container: {
        flex: 1,
        height: '100%',
    },
    map: {
        flex: 1
    },
    centeredView: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 22,
    },
    modalView: {
        margin: 20,
        borderRadius: 20,
        padding: 35,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
    },
    modalText: {
        marginBottom: 15,
        textAlign: 'center',
    },
});
