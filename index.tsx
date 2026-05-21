import React, { useEffect, useState } from "react";

import {
  ActivityIndicator,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import MapView, {
  Callout,
  Circle,
  Marker,
  Polygon,
  Polyline,
} from "react-native-maps";

import * as Location from "expo-location";

export default function HomeScreen() {
  const [location, setLocation] = useState<any>(null);

  const [errorMsg, setErrorMsg] = useState("");

  const [mapType, setMapType] = useState<
    "standard" | "satellite" | "hybrid" | "terrain"
  >("hybrid");

  useEffect(() => {
    fetchUserLocation();
  }, []);

  // ================= GET USER LOCATION =================

  const fetchUserLocation = async () => {
    try {
      const permission =
        await Location.requestForegroundPermissionsAsync();

      if (permission.status !== "granted") {
        setErrorMsg("Location Permission Denied");
        return;
      }

      const currentLocation =
        await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.High,
        });

      setLocation(currentLocation.coords);
    } catch (error) {
      setErrorMsg("Unable to Fetch Location");
    }
  };

  // ================= LOADING SCREEN =================

  if (!location) {
    return (
      <SafeAreaView style={styles.loaderContainer}>
        <ActivityIndicator size="large" color="#2563EB" />

        <Text style={styles.loadingText}>
          Fetching Current Location...
        </Text>

        {errorMsg ? (
          <Text style={styles.errorText}>{errorMsg}</Text>
        ) : null}
      </SafeAreaView>
    );
  }

  // ================= MAIN SCREEN =================

  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER */}

      <View style={styles.header}>
        <Text style={styles.heading}>
          Smart Live Location Tracker
        </Text>

        <Text style={styles.subHeading}>
          React Native Maps + Expo Location
        </Text>
      </View>

      {/* MAP */}

      <MapView
        style={styles.map}
        mapType={mapType}
        showsUserLocation={true}
        showsCompass={true}
        showsTraffic={true}
        loadingEnabled={true}
        initialRegion={{
          latitude: location.latitude,
          longitude: location.longitude,
          latitudeDelta: 0.015,
          longitudeDelta: 0.015,
        }}
      >
        {/* USER MARKER */}

        <Marker
          coordinate={{
            latitude: location.latitude,
            longitude: location.longitude,
          }}
          pinColor="red"
        >
          <Callout>
            <View style={styles.calloutBox}>
              <Text style={styles.calloutTitle}>
                Current User Location
              </Text>

              <Text>
                Latitude: {location.latitude.toFixed(4)}
              </Text>

              <Text>
                Longitude: {location.longitude.toFixed(4)}
              </Text>
            </View>
          </Callout>
        </Marker>

        {/* CIRCLE */}

        <Circle
          center={{
            latitude: location.latitude,
            longitude: location.longitude,
          }}
          radius={400}
          strokeWidth={3}
          strokeColor="#2563EB"
          fillColor="rgba(37,99,235,0.2)"
        />

        {/* POLYLINE */}

        <Polyline
          coordinates={[
            {
              latitude: location.latitude,
              longitude: location.longitude,
            },

            {
              latitude: location.latitude + 0.004,
              longitude: location.longitude + 0.003,
            },

            {
              latitude: location.latitude + 0.006,
              longitude: location.longitude + 0.001,
            },
          ]}
          strokeColor="red"
          strokeWidth={5}
          lineDashPattern={[2, 5]}
        />

        {/* POLYGON */}

        <Polygon
          coordinates={[
            {
              latitude: location.latitude + 0.002,
              longitude: location.longitude - 0.002,
            },

            {
              latitude: location.latitude + 0.005,
              longitude: location.longitude + 0.001,
            },

            {
              latitude: location.latitude + 0.002,
              longitude: location.longitude + 0.005,
            },

            {
              latitude: location.latitude - 0.001,
              longitude: location.longitude + 0.002,
            },
          ]}
          fillColor="rgba(34,197,94,0.3)"
          strokeColor="green"
          strokeWidth={3}
        />

        {/* EXTRA MARKERS */}

        <Marker
          coordinate={{
            latitude: location.latitude + 0.003,
            longitude: location.longitude + 0.003,
          }}
          title="Restaurant"
          description="Nearby Food Point"
          pinColor="orange"
        />

        <Marker
          coordinate={{
            latitude: location.latitude - 0.003,
            longitude: location.longitude - 0.002,
          }}
          title="Hospital"
          description="Nearest Hospital"
          pinColor="blue"
        />
      </MapView>

      {/* LOCATION INFO CARD */}

      <View style={styles.infoCard}>
        <Text style={styles.cardTitle}>
          Live Coordinates
        </Text>

        <Text style={styles.infoText}>
          Latitude:
          {" "}
          {location.latitude}
        </Text>

        <Text style={styles.infoText}>
          Longitude:
          {" "}
          {location.longitude}
        </Text>

        <Text style={styles.infoText}>
          Map Type:
          {" "}
          {mapType.toUpperCase()}
        </Text>
      </View>
    </SafeAreaView>
  );
}

// ================= STYLES =================

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E2E8F0",
  },

  loaderContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F8FAFC",
  },

  loadingText: {
    marginTop: 15,
    fontSize: 18,
    fontWeight: "600",
    color: "#1E293B",
  },

  errorText: {
    marginTop: 10,
    color: "red",
    fontSize: 16,
  },

  header: {
    paddingTop: 15,
    paddingBottom: 10,
    backgroundColor: "#0F172A",
    alignItems: "center",
  },

  heading: {
    fontSize: 24,
    fontWeight: "bold",
    color: "white",
  },

  subHeading: {
    fontSize: 14,
    color: "#CBD5E1",
    marginTop: 4,
  },

  map: {
    width: "100%",
    height: "68%",
  },

  calloutBox: {
    width: 180,
    padding: 5,
  },

  calloutTitle: {
    fontWeight: "bold",
    fontSize: 16,
    marginBottom: 4,
  },

  infoCard: {
    backgroundColor: "white",
    margin: 15,
    padding: 18,
    borderRadius: 15,
    elevation: 6,
  },

  cardTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#0F172A",
  },

  infoText: {
    fontSize: 16,
    marginBottom: 5,
    color: "#334155",
  },
});