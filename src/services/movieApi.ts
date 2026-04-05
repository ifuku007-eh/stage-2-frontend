import type { Movie, MovieApiResponse } from '../types/movie'

const BASE_URL = 'https://www.omdbapi.com'

// Daftar gratis di http://www.omdbapi.com/apikey.aspx
function getApiKey(): string {
  const key = import.meta.env.VITE_OMDB_API_KEY
  if (!key) {
    throw new Error(
      'VITE_OMDB_API_KEY belum diset di file .env!\n' +
      'Daftar gratis di http://www.omdbapi.com/apikey.aspx'
    )
  }
  return key
}

// ─── Daftar film populer (OMDB tidak punya endpoint popular,
//     kita pakai daftar judul populer yang sudah dikurasi) ──────────────────
const POPULAR_MOVIES = [
  'Avengers: Endgame', 'Inception', 'Interstellar', 'The Dark Knight',
  'Parasite', 'Dune', 'Oppenheimer', 'The Matrix', 'Gladiator',
  'The Godfather', 'Pulp Fiction', 'Fight Club', 'Forrest Gump',
  'The Shawshank Redemption', 'Whiplash', 'La La Land',
  'Mad Max: Fury Road', 'The Social Network', 'Joker', 'Tenet',
]

const TRENDING_MOVIES = [
  'Oppenheimer', 'Dune', 'Guardians of the Galaxy Vol. 3',
  'Mission Impossible', 'Spider-Man: No Way Home', 'Top Gun: Maverick',
  'Avatar: The Way of Water', 'The Batman', 'Everything Everywhere',
  'Black Panther: Wakanda Forever', 'Thor: Love and Thunder',
  'Doctor Strange', 'Nope', 'Bullet Train', 'Elvis',
  'The Northman', 'Uncharted', 'Morbius', 'Sonic the Hedgehog 2',
  'Fantastic Beasts',
]

const TOP_RATED_MOVIES = [
  'The Shawshank Redemption', 'The Godfather', 'The Dark Knight',
  'Schindler\'s List', '12 Angry Men', 'The Lord of the Rings',
  'Pulp Fiction', 'The Good the Bad and the Ugly', 'Forrest Gump',
  'Fight Club', 'Inception', 'The Matrix', 'Goodfellas',
  'One Flew Over the Cuckoo\'s Nest', 'Interstellar', 'Parasite',
  'Whiplash', 'The Silence of the Lambs', 'Saving Private Ryan',
  'The Green Mile',
]

// ─── Konversi response OMDB → format Movie kita ──────────────────────────────
interface OmdbMovie {
  imdbID: string
  Title: string
  Year: string
  Poster: string
  Type: string
  imdbRating?: string
  Plot?: string
  Genre?: string
  Runtime?: string
}

let _movieCounter = 1

function omdbToMovie(omdb: OmdbMovie): Movie {
  return {
    id: parseInt(omdb.imdbID.replace('tt', '')) || _movieCounter++,
    title: omdb.Title,
    overview: omdb.Plot ?? '',
    poster_path: omdb.Poster !== 'N/A' ? omdb.Poster : null,
    backdrop_path: null,
    vote_average: omdb.imdbRating ? parseFloat(omdb.imdbRating) : 0,
    vote_count: 0,
    release_date: omdb.Year ? `${omdb.Year}-01-01` : '',
    genre_ids: [],
    popularity: 0,
    imdb_id: omdb.imdbID,
  }
}

// ─── Fetch satu film by judul (with detail) ───────────────────────────────────
async function fetchOneMovie(title: string): Promise<Movie | null> {
  const key = getApiKey()
  const url = `${BASE_URL}/?apikey=${key}&t=${encodeURIComponent(title)}&type=movie&plot=short`
  const res = await fetch(url)
  if (!res.ok) return null
  const data = await res.json()
  if (data.Response === 'False') return null
  return omdbToMovie(data)
}

// ─── Fetch banyak film sekaligus (parallel, 20 per halaman) ──────────────────
async function fetchMovieList(titles: string[]): Promise<Movie[]> {
  const results = await Promise.allSettled(titles.map(fetchOneMovie))
  return results
    .filter((r): r is PromiseFulfilledResult<Movie> => r.status === 'fulfilled' && r.value !== null)
    .map(r => r.value)
}

// ─── Public API ───────────────────────────────────────────────────────────────

export async function fetchMovies(_page = 1): Promise<MovieApiResponse> {
  const movies = await fetchMovieList(POPULAR_MOVIES)
  return { page: 1, results: movies, total_pages: 1, total_results: movies.length }
}

export async function fetchTrendingMovies(): Promise<MovieApiResponse> {
  const movies = await fetchMovieList(TRENDING_MOVIES)
  return { page: 1, results: movies, total_pages: 1, total_results: movies.length }
}

export async function fetchTopRatedMovies(_page = 1): Promise<MovieApiResponse> {
  const movies = await fetchMovieList(TOP_RATED_MOVIES)
  return { page: 1, results: movies, total_pages: 1, total_results: movies.length }
}

export async function searchMovies(query: string, _page = 1): Promise<MovieApiResponse> {
  const key = getApiKey()
  const url = `${BASE_URL}/?apikey=${key}&s=${encodeURIComponent(query)}&type=movie`
  const res = await fetch(url)
  if (!res.ok) throw new Error('Pencarian gagal')
  const data = await res.json()

  if (data.Response === 'False') {
    return { page: 1, results: [], total_pages: 1, total_results: 0 }
  }

  // Search hanya dapat judul + poster, fetch detail tiap film
  const titles: string[] = data.Search.slice(0, 10).map((m: OmdbMovie) => m.Title)
  const movies = await fetchMovieList(titles)
  return { page: 1, results: movies, total_pages: 1, total_results: movies.length }
}

// ─── Helper gambar ────────────────────────────────────────────────────────────
export function getPosterUrl(path: string | null): string {
  if (!path || path === 'N/A') {
    return `https://placehold.co/500x750/1a1d2e/f5a623?text=No+Poster`
  }
  // OMDB sudah return full URL, bukan path relatif
  return path
}

export function getBackdropUrl(_path: string | null): string {
  return ''
}

export const IMAGE_BASE = ''
export const BACKDROP_BASE = ''
