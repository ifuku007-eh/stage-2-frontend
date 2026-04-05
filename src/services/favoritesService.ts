import { supabase } from '../lib/supabase'
import type { Movie } from '../types/movie'

export interface FavoriteRow {
  id: number
  user_id: string
  movie_id: number
  title: string
  overview: string | null
  poster_path: string | null
  vote_average: number | null
  release_date: string | null
  created_at: string
}

function rowToMovie(row: FavoriteRow): Movie {
  return {
    id: row.movie_id,
    title: row.title,
    overview: row.overview ?? '',
    poster_path: row.poster_path,
    backdrop_path: null,
    vote_average: row.vote_average ?? 0,
    vote_count: 0,
    release_date: row.release_date ?? '',
    genre_ids: [],
    popularity: 0,
  }
}

export async function fetchFavorites(userId: string): Promise<Movie[]> {
  const { data, error } = await supabase
    .from('favorites')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
  if (error) throw new Error(error.message)
  return (data as FavoriteRow[]).map(rowToMovie)
}

export async function addFavorite(userId: string, movie: Movie): Promise<void> {
  const { error } = await supabase.from('favorites').insert({
    user_id: userId,
    movie_id: movie.id,
    title: movie.title,
    overview: movie.overview,
    poster_path: movie.poster_path,
    vote_average: movie.vote_average,
    release_date: movie.release_date,
  })
  if (error && !error.message.includes('duplicate')) {
    throw new Error(error.message)
  }
}

export async function removeFavorite(userId: string, movieId: number): Promise<void> {
  const { error } = await supabase
    .from('favorites')
    .delete()
    .eq('user_id', userId)
    .eq('movie_id', movieId)
  if (error) throw new Error(error.message)
}