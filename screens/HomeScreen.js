import React, { useEffect, useState, useContext } from 'react';
import {
  View,
  FlatList,
  TextInput,
  ActivityIndicator,
  StyleSheet,
  TouchableOpacity,
  Text
} from 'react-native';
import MovieCard from '../components/MovieCard';
import FilterBar from '../components/FilterBar';
import { getPopularMovies } from '../api/MoviesApi';
import { FavoritesContext } from '../context/FavoritesContext';

export default function HomeScreen({ navigation }) {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('popularity');
  const [loading, setLoading] = useState(true);
  const { favorites } = useContext(FavoritesContext);

  useEffect(() => {
    const fetchMovies = async () => {
      setLoading(true);
      const data = await getPopularMovies(filter);
      setMovies(Array.isArray(data) ? data : []); 
      setLoading(false);
    };
    fetchMovies();
  }, [filter]);

  const filteredMovies = (movies || []).filter(movie =>
    movie.title?.toLowerCase().startsWith(search.toLowerCase())
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#E50914" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.favoritesButton}
        onPress={() => navigation.navigate('Favorites')}
      >
        <Text style={styles.favoritesText}>Favorites ({favorites.length})</Text>
      </TouchableOpacity>


      <TextInput
        style={styles.searchInput}
        placeholder="Search movies..."
        placeholderTextColor="#ccc"
        value={search}
        onChangeText={setSearch}
      />

      
      <FilterBar filter={filter} setFilter={setFilter} />

      <FlatList
        data={filteredMovies || []}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <MovieCard
            movie={item}
            onPress={() => navigation.navigate('MovieDetails', { movieId: item.id })}
          />
        )}
        numColumns={2}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000', padding: 10 },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#000' },
  favoritesButton: {
    backgroundColor: '#E50914',
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10,
  },
  favoritesText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  searchInput: {
    backgroundColor: '#111',
    color: '#fff',
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
  },
});
0