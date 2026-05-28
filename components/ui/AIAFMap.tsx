import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import MapView, { Marker, Callout } from 'react-native-maps';
import { AIAF_COLORS, AIAF_RADIUS, AIAF_SPACING } from '../../constants';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

interface MapLocation {
  lat: number;
  lng: number;
}

interface MapViewProps {
  coordinates: MapLocation;
  title?: string;
  description?: string;
  height?: number;
}

export function AIAFMapView({ coordinates, title, description, height = 200 }: MapViewProps) {
  return (
    <View style={[styles.container, { height }]}>
      <MapView
        style={styles.map}
        initialRegion={{
          latitude: coordinates.lat,
          longitude: coordinates.lng,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        }}
      >
        <Marker
          coordinate={{ latitude: coordinates.lat, longitude: coordinates.lng }}
          title={title}
          description={description}
        >
          <Callout>
            <View style={styles.callout}>
              <Text style={styles.calloutTitle}>{title}</Text>
              {description && <Text style={styles.calloutDesc}>{description}</Text>}
            </View>
          </Callout>
        </Marker>
      </MapView>
    </View>
  );
}

export function MapPlaceholder({ height = 200 }: { height?: number }) {
  return (
    <View style={[styles.placeholder, { height }]}>
      <Text style={styles.placeholderIcon}>📍</Text>
      <Text style={styles.placeholderText}>Carte interactive</Text>
      <Text style={styles.placeholderSub}>Installez Google Maps pour voir la carte</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { borderRadius: AIAF_RADIUS.lg, overflow: 'hidden' },
  map: { flex: 1 },
  callout: { padding: 8, minWidth: 120 },
  calloutTitle: { fontSize: 14, fontWeight: '600', color: AIAF_COLORS.neutral[900] },
  calloutDesc: { fontSize: 12, color: AIAF_COLORS.neutral[500], marginTop: 2 },
  placeholder: { borderRadius: AIAF_RADIUS.lg, backgroundColor: AIAF_COLORS.neutral[100], alignItems: 'center', justifyContent: 'center' },
  placeholderIcon: { fontSize: 40, marginBottom: 8 },
  placeholderText: { fontSize: 15, fontWeight: '600', color: AIAF_COLORS.neutral[400] },
  placeholderSub: { fontSize: 12, color: AIAF_COLORS.neutral[300], marginTop: 4 },
});
