import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  Platform,
} from 'react-native';

export default function Question3() {
  return (
    <View style={styles.container}>

      <Text style={styles.heading}>
        Platform Styling
      </Text>

      <Text style={styles.subtitle}>
        Different shadows for iOS and Android
      </Text>

      <View style={styles.card}>

        <Text style={styles.cardTitle}>
          React Native Card
        </Text>

        <Text style={styles.cardDescription}>
          This card uses platform-specific shadow styling.
        </Text>

        <Text style={styles.platform}>
          Running on: {Platform.OS.toUpperCase()}
        </Text>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F4F6FA',
    padding: 20,
    justifyContent: 'center',
  },

  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'center',
  },

  subtitle: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 35,
  },

  card: {
    backgroundColor: '#FFFFFF',
    padding: 25,
    borderRadius: 12,

    // Platform-specific shadow styling
    ...Platform.select({

      ios: {
        shadowColor: '#000',
        shadowOffset: {
          width: 0,
          height: 5,
        },
        shadowOpacity: 0.25,
        shadowRadius: 8,
      },

      android: {
        elevation: 8,
      },

    }),

  },

  cardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#20242A',
  },

  cardDescription: {
    fontSize: 15,
    color: '#666',
    lineHeight: 22,
  },

  platform: {
    marginTop: 20,
    fontSize: 13,
    fontWeight: 'bold',
    color: '#2457C5',
  },

});
