
import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';

const filterOptions = [
  { label: 'Popularity', value: 'popularity' },
  { label: 'Newest', value: 'release_date' },
  { label: 'Rating', value: 'vote_average' },
];

export default function FilterBar({ filter, setFilter }) {
  return (
    <View style={styles.container}>
      {filterOptions.map(option => (
        <TouchableOpacity
          key={option.value}
          style={[
            styles.button,
            filter === option.value && styles.activeButton
          ]}
          onPress={() => setFilter(option.value)}
        >
          <Text style={[styles.text, filter === option.value && styles.activeText]}>
            {option.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    marginBottom: 10,
    justifyContent: 'space-around',
  },
  button: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: '#111',
  },
  activeButton: {
    backgroundColor: '#E50914',
  },
  text: { color: '#fff', fontWeight: 'bold' },
  activeText: { color: '#fff' },
});

