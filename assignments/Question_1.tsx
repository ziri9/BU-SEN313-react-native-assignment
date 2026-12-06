import React, { useState } from 'react';

import {
  View,
  Text,
  ScrollView,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

// Generate 1,000 items
const DATA = Array.from({ length: 1000 }, (_, index) => ({
  id: String(index + 1),
  title: `Item ${index + 1}`,
}));

export default function Question1() {
  const [selectedList, setSelectedList] = useState('ScrollView');

  // Reusable list item
  const renderItem = ({ item }: { item: typeof DATA[0] }) => (
    <View style={styles.item}>
      <Text style={styles.itemText}>{item.title}</Text>
    </View>
  );

  return (
    <View style={styles.container}>

      <Text style={styles.heading}>
        List Performance Comparison
      </Text>

      <Text style={styles.subtitle}>
        Total Items: 1,000
      </Text>

      {/* Switch between list implementations */}
      <View style={styles.buttonContainer}>

        <TouchableOpacity
          style={[
            styles.button,
            selectedList === 'ScrollView' && styles.activeButton,
          ]}
          onPress={() => setSelectedList('ScrollView')}
        >
          <Text style={styles.buttonText}>ScrollView</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.button,
            selectedList === 'FlatList' && styles.activeButton,
          ]}
          onPress={() => setSelectedList('FlatList')}
        >
          <Text style={styles.buttonText}>FlatList</Text>
        </TouchableOpacity>

      </View>

      {/* ScrollView implementation */}
      {selectedList === 'ScrollView' ? (

        <ScrollView>
          {DATA.map(item => (
            <View key={item.id} style={styles.item}>
              <Text style={styles.itemText}>
                {item.title}
              </Text>
            </View>
          ))}
        </ScrollView>

      ) : (


        <FlatList
          data={DATA}
          renderItem={renderItem}
          keyExtractor={item => item.id}
          initialNumToRender={12}
          maxToRenderPerBatch={12}
          windowSize={7}
        />

      )}

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 15,
    backgroundColor: '#F5F5F5',
  },

  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 5,
  },

  subtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 20,
  },

  buttonContainer: {
    flexDirection: 'row',
    marginBottom: 15,
    gap: 10,
  },

  button: {
    flex: 1,
    padding: 12,
    backgroundColor: '#888',
    borderRadius: 8,
    alignItems: 'center',
  },

  activeButton: {
    backgroundColor: '#2457C5',
  },

  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },

  item: {
    height: 60,
    padding: 15,
    marginBottom: 5,
    backgroundColor: '#FFFFFF',
    borderRadius: 6,
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#DDD',
  },

  itemText: {
    fontSize: 16,
  },

});