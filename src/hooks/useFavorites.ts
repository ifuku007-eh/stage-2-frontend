import { useState, useEffect, useCallback } from 'react'
import type { Movie } from '../types/movie'
import { fetchFavorites, addFavorite, removeFavorite } from '../services/favoritesService'
import { useAuth } from '../context/AuthContext'
import { supabaseReady } from '../lib/supabase'

interface UseFavoritesReturn {
  favorites: Movie[]
  loading: boolean
  error: string | null
  isFavorite: (movieId: number) => boolean
  toggleFavorite: (movie: Movie) => Promise<void>
  removeFavoriteById: (movieId: number) => Promise<void>
  clearAll: () => Promise<void>
  refetch: () => Promise<void>
}

export function useFavorites(): UseFavoritesReturn {
  const { username } = useAuth()
  const [favorites, setFavorites] = useState<Movie[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const load = useCallback(async () => {
    if (!username || !supabaseReady) {
      setFavorites([])
      return
    }
    try {
      setLoading(true)
      setError(null)
      const data = await fetchFavorites(username)
      setFavorites(data)
    } catch (err) {
      setError('Gagal memuat favorites dari database.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }, [username])

  useEffect(() => { load() }, [load])

  const isFavorite = (movieId: number) => favorites.some(m => m.id === movieId)

  const toggleFavorite = async (movie: Movie) => {
    if (!username) return
    if (!supabaseReady) {
      if (isFavorite(movie.id)) {
        setFavorites(prev => prev.filter(m => m.id !== movie.id))
      } else {
        setFavorites(prev => [movie, ...prev])
      }
      return
    }
    if (isFavorite(movie.id)) {
      setFavorites(prev => prev.filter(m => m.id !== movie.id))
      try {
        await removeFavorite(username, movie.id)
      } catch {
        setError('Gagal menghapus dari favorites.')
        await load()
      }
    } else {
      setFavorites(prev => [movie, ...prev])
      try {
        await addFavorite(username, movie)
      } catch {
        setError('Gagal menyimpan ke favorites.')
        await load()
      }
    }
  }

  const removeFavoriteById = async (movieId: number) => {
    if (!username) return
    setFavorites(prev => prev.filter(m => m.id !== movieId))
    if (!supabaseReady) return
    try {
      await removeFavorite(username, movieId)
    } catch {
      setError('Gagal menghapus.')
      await load()
    }
  }

  const clearAll = async () => {
    if (!username || favorites.length === 0) return
    const snapshot = [...favorites]
    setFavorites([])
    if (!supabaseReady) return
    try {
      await Promise.all(snapshot.map(m => removeFavorite(username, m.id)))
    } catch {
      setError('Gagal menghapus semua.')
      await load()
    }
  }

  return { favorites, loading, error, isFavorite, toggleFavorite, removeFavoriteById, clearAll, refetch: load }
}