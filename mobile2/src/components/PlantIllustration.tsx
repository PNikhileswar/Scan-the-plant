import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function PlantIllustration({ size = 260 }: { size?: number }) {
  return (
    <View style={[styles.wrapper, { width: size, height: Math.round(size * 0.6) }]}> 
      <Text style={styles.title}>Plant Preview</Text>
      <View style={styles.leaf} />
      <View style={[styles.leaf, styles.leafSecondary]} />
      <View style={[styles.leaf, styles.leafTertiary]} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    borderRadius: 24,
    backgroundColor: '#dceecc',
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    color: '#2f5d3a',
    fontWeight: '700',
    marginBottom: 14,
  },
  leaf: {
    width: 110,
    height: 24,
    borderRadius: 999,
    backgroundColor: '#5ca66b',
    marginTop: 8,
  },
  leafSecondary: {
    width: 96,
    backgroundColor: '#7db27d',
  },
  leafTertiary: {
    width: 82,
    backgroundColor: '#9cc292',
  },
});
