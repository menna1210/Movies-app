import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { IMG_PATH } from '../api/MoviesApi';

export default function MovieCard({ movie, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
<Image source={{ uri: IMG_PATH + movie.poster_path }} style={{ width: 150, height: 220 }} />
      <Text style={styles.title}>{movie.title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { margin: 10, backgroundColor: '#141414', borderRadius: 8, overflow: 'hidden' },
  image: { width: 120, height: 180 },
  title: { color: '#fff', fontSize: 16, padding: 5 },
});
