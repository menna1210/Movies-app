import React, { useContext } from 'react';
import { View, FlatList, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { FavoritesContext } from '../context/FavoritesContext';

export default function FavoritesScreen({ navigation }) {
  const { favorites, removeFavorite } = useContext(FavoritesContext);

  if (favorites.length === 0)
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>No favorite movies yet</Text>
      </View>
    );

  return (
    <View style={styles.container}>
      <FlatList
        data={favorites}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.movieItem}>
            <TouchableOpacity
              style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}
              onPress={() => navigation.navigate('MovieDetails', { movieId: item.id })}
            >
              <Image source={{ uri: `https://image.tmdb.org/t/p/w500/${item.poster_path}` }} style={styles.poster} />
              <Text style={styles.title}>{item.title}</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => removeFavorite(item.id)} style={styles.deleteButton}>
              <Text style={styles.deleteText}>Remove</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000', padding: 10 },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#000' },
  emptyText: { color: '#fff', fontSize: 18 },
  movieItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#111',
    marginBottom: 10,
    borderRadius: 10,
    padding: 10,
  },
  poster: { width: 60, height: 90, borderRadius: 5, marginRight: 10 },
  title: { color: '#fff', fontSize: 16, flexShrink: 1 },
  deleteButton: { backgroundColor: '#E50914', padding: 6, borderRadius: 5, marginLeft: 10 },
  deleteText: { color: '#fff', fontWeight: 'bold' },
});
