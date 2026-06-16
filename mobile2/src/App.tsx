import React, { useState } from 'react';
import { Platform, ScrollView, StyleSheet, Text, View, Pressable, Image } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import PlantIllustration from './components/PlantIllustration';
import { plantData } from './plantData';

export default function App() {
  const [scanned, setScanned] = useState(false);
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function startScan() {
    setError(null);
    try {
      if (Platform.OS === 'web') {
        const result = await ImagePicker.launchImageLibraryAsync({
          mediaTypes: 'images',
          quality: 0.7,
          allowsEditing: true,
        });
        if (!result.canceled && result.assets.length > 0) {
          setImageUri(result.assets[0].uri);
          setScanned(true);
        }
        return;
      }

      const permission = await ImagePicker.requestCameraPermissionsAsync();
      if (!permission.granted) {
        setError('Camera permission is required to scan a plant.');
        return;
      }

      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: 'images',
        quality: 0.7,
        allowsEditing: true,
      });

      if (!result.canceled && result.assets.length > 0) {
        setImageUri(result.assets[0].uri);
        setScanned(true);
      }
    } catch (err) {
      setError('Unable to open camera or gallery.');
    }
  }

  function resetScan() {
    setScanned(false);
    setImageUri(null);
    setError(null);
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <Text style={styles.heading}>Scan The Plant</Text>
        <Text style={styles.copy}>
          {scanned ? 'Plant details are shown below.' : 'Use your camera to scan a plant and reveal its details.'}
        </Text>
      </View>

      {!scanned ? (
        <View style={styles.card}>
          <PlantIllustration size={260} />
          <Pressable style={styles.button} onPress={startScan}>
            <Text style={styles.buttonText}>Scan Plant</Text>
          </Pressable>
          {error ? <Text style={styles.error}>{error}</Text> : null}
          {Platform.OS === 'web' ? (
            <Text style={styles.hint}>On web, this opens your image picker instead of the camera.</Text>
          ) : null}
        </View>
      ) : (
        <View style={styles.detailCard}>
          {imageUri ? <Image source={{ uri: imageUri }} style={styles.photo} /> : <PlantIllustration size={260} />}
          <Text style={styles.detailTitle}>{plantData.scientificName}</Text>
          <Text style={styles.detailLabel}>Synonym</Text>
          <Text style={styles.detailText}>{plantData.synonym}</Text>
          <View style={styles.infoRow}>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Family</Text>
              <Text style={styles.infoText}>{plantData.family}</Text>
            </View>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Telugu</Text>
              <Text style={styles.infoText}>{plantData.teluguName}</Text>
            </View>
          </View>
          <View style={styles.infoRow}>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Flowering</Text>
              <Text style={styles.infoText}>{plantData.flowering}</Text>
            </View>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Fruit</Text>
              <Text style={styles.infoText}>{plantData.fruiting}</Text>
            </View>
          </View>
          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.detailText}>{plantData.description}</Text>

          <Text style={styles.sectionTitle}>Uses</Text>
          {plantData.uses.map((use) => (
            <Text key={use} style={styles.detailText}>• {use}</Text>
          ))}

          <Text style={styles.sectionTitle}>Phytochemical Compounds</Text>
          {Object.entries(plantData.compounds).map(([part, list]) => (
            <View key={part} style={styles.compoundSection}>
              <Text style={styles.infoLabel}>{part}</Text>
              <Text style={styles.detailText}>{list.join(', ')}</Text>
            </View>
          ))}

          <Pressable style={[styles.button, styles.secondaryButton]} onPress={resetScan}>
            <Text style={[styles.buttonText, styles.secondaryButtonText]}>Scan Again</Text>
          </Pressable>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 18,
    paddingTop: 40,
    backgroundColor: '#f4faf2',
    minHeight: '100%',
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 24,
    padding: 18,
    marginBottom: 18,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 2,
  },
  detailCard: {
    backgroundColor: '#ffffff',
    borderRadius: 24,
    padding: 18,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 2,
  },
  heading: {
    fontSize: 24,
    fontWeight: '800',
    color: '#16382f',
    marginBottom: 10,
  },
  copy: {
    fontSize: 16,
    color: '#426652',
    lineHeight: 22,
  },
  button: {
    backgroundColor: '#1f5f36',
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 20,
    alignItems: 'center',
    marginTop: 18,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  secondaryButton: {
    backgroundColor: '#e7f0e4',
    marginTop: 24,
  },
  secondaryButtonText: {
    color: '#1f5f36',
  },
  error: {
    marginTop: 12,
    color: '#b30f0f',
    fontWeight: '600',
  },
  hint: {
    marginTop: 10,
    fontSize: 14,
    color: '#5f7d6f',
  },
  photo: {
    width: '100%',
    height: 200,
    borderRadius: 18,
    marginBottom: 16,
  },
  detailTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#16382f',
    marginBottom: 12,
  },
  detailLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: '#4d6d59',
    marginTop: 10,
  },
  detailText: {
    fontSize: 15,
    color: '#2f4f41',
    lineHeight: 22,
    marginTop: 4,
  },
  sectionTitle: {
    marginTop: 18,
    fontSize: 16,
    fontWeight: '700',
    color: '#234533',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
  },
  infoItem: {
    width: '48%',
    minWidth: 140,
  },
  infoLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: '#4d6d59',
  },
  infoText: {
    fontSize: 15,
    color: '#2f4f41',
    lineHeight: 22,
    marginTop: 4,
  },
  compoundSection: {
    marginTop: 10,
  },
});
