import React, { useEffect, useState, useContext } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';
import { getMovieById, IMG_PATH } from '../api/MoviesApi';
import { FavoritesContext } from '../context/FavoritesContext';

export default function MovieDetails({ route }) {
  const { movieId } = route.params;
  const [movie, setMovie] = useState(null);
  const { addFavorite, removeFavorite, isFavorite } = useContext(FavoritesContext);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMovie = async () => {
      const data = await getMovieById(movieId);
      setMovie(data);
      setLoading(false);
    };
    fetchMovie();
  }, []);

  if (loading)
    return (
      <View style={{ flex:1, justifyContent:'center', alignItems:'center', backgroundColor:'#000' }}>
        <ActivityIndicator size="large" color="#E50914" />
      </View>
    );

  if (!movie) return <Text style={{ color:'#fff', textAlign:'center', marginTop:50 }}>Movie not found</Text>;

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: IMG_PATH + movie.poster_path }} style={styles.poster} />
      <Text style={styles.title}>{movie.title}</Text>
      <Text style={styles.overview}>{movie.overview}</Text>
      <Text style={styles.release}>Release Date: {movie.release_date}</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => {
          isFavorite(movie.id) ? removeFavorite(movie.id) : addFavorite(movie);
        }}
      >
        <Text style={styles.buttonText}>
          {isFavorite(movie.id) ? 'Remove from Favorites' : 'Add to Favorites'}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, backgroundColor:'#000', padding:10 },
  poster: { width:'100%', height:400, borderRadius:10, marginBottom:10 },
  title: { color:'#fff', fontSize:24, fontWeight:'bold', marginBottom:10 },
  overview: { color:'#fff', fontSize:16, marginBottom:10 },
  release: { color:'#fff', fontSize:14, marginBottom:20 },
  button: { backgroundColor:'#E50914', padding:12, borderRadius:10, alignItems:'center', marginBottom:20 },
  buttonText: { color:'#fff', fontWeight:'bold' },
});


