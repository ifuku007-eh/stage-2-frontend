import { useState, useEffect, useCallback } from 'react'
import { Search, Film, TrendingUp, Star, Clock, AlertCircle, Loader2 } from 'lucide-react'
import { fetchMovies, fetchTrendingMovies, fetchTopRatedMovies, searchMovies } from '../services/movieApi'
import type { Movie } from '../types/movie'
import { MovieCard } from '../components/MovieCard'
import { GridSkeleton } from '../components/SkeletonCard'
import { Input } from '../components/ui/input'
import { Button } from '../components/ui/button'
import { useFavorites } from '../hooks/useFavorites'
import { useAuth } from '../context/AuthContext'

type Category = 'popular' | 'trending' | 'top_rated'

const CATEGORIES: { key: Category; label: string; icon: React.ReactNode }[] = [
  { key: 'popular',   label: 'Popular',   icon: <TrendingUp className="w-4 h-4" /> },
  { key: 'trending',  label: 'Trending',  icon: <Clock className="w-4 h-4" /> },
  { key: 'top_rated', label: 'Top Rated', icon: <Star className="w-4 h-4" /> },
]

export function HomePage() {
  const [movies, setMovies] = useState<Movie[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [searchInput, setSearchInput] = useState('')
  const [category, setCategory] = useState<Category>('popular')
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

  const { isFavorite, toggleFavorite, error: favError } = useFavorites()
  const { isLoggedIn } = useAuth()

  const loadByCategory = useCallback(async (cat: Category, pageNum = 1) => {
    try {
      setLoading(true)
      setError(null)
      let data
      if (cat === 'popular')   data = await fetchMovies(pageNum)
      else if (cat === 'trending') data = await fetchTrendingMovies()
      else                     data = await fetchTopRatedMovies(pageNum)
      setMovies(data.results)
      setTotalPages(data.total_pages ?? 1)
      setPage(pageNum)
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Gagal memuat film.'
      setError(msg)
    } finally {
      setLoading(false)
    }
  }, [])

  const loadSearch = useCallback(async (query: string, pageNum = 1) => {
    if (!query.trim()) {
      setSearchQuery('')
      loadByCategory(category, 1)
      return
    }
    try {
      setLoading(true)
      setError(null)
      const data = await searchMovies(query, pageNum)
      setMovies(data.results)
      setTotalPages(data.total_pages ?? 1)
      setPage(pageNum)
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Pencarian gagal.'
      setError(msg)
    } finally {
      setLoading(false)
    }
  }, [category, loadByCategory])

  // Load saat pertama / ganti kategori
  useEffect(() => {
    if (!searchQuery) loadByCategory(category, 1)
  }, [category, loadByCategory, searchQuery])

  const handleSearch = () => {
    setSearchQuery(searchInput)
    loadSearch(searchInput, 1)
  }

  const handleClearSearch = () => {
    setSearchInput('')
    setSearchQuery('')
    loadByCategory(category, 1)
  }

  const handleCategoryChange = (cat: Category) => {
    setCategory(cat)
    setSearchInput('')
    setSearchQuery('')
  }

  const handleToggleFavorite = async (movie: Movie) => {
    if (!isLoggedIn) {
      alert('Silakan login untuk menambahkan film ke favorit!')
      return
    }
    await toggleFavorite(movie)
  }

  const handlePageChange = (newPage: number) => {
    if (searchQuery) loadSearch(searchQuery, newPage)
    else loadByCategory(category, newPage)
  }

  return (
    <div className="container mx-auto py-8 px-4">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-5xl tracking-widest" style={{ fontFamily: 'Bebas Neue, cursive' }}>
          {searchQuery
            ? <>HASIL <span className="text-primary">PENCARIAN</span></>
            : category === 'popular'   ? <>FILM <span className="text-primary">POPULER</span></>
            : category === 'trending'  ? <>FILM <span className="text-primary">TRENDING</span></>
            :                            <>FILM <span className="text-primary">TOP RATED</span></>}
        </h1>
        <p className="text-muted-foreground text-sm mt-1">
          Data real-time dari The Movie Database (TMDB)
        </p>
      </div>

      {/* Category tabs */}
      {!searchQuery && (
        <div className="flex gap-2 mb-6">
          {CATEGORIES.map(({ key, label, icon }) => (
            <Button
              key={key}
              variant={category === key ? 'default' : 'outline'}
              size="sm"
              className="gap-2"
              onClick={() => handleCategoryChange(key)}
            >
              {icon}
              {label}
            </Button>
          ))}
        </div>
      )}

      {/* Search bar */}
      <div className="flex gap-2 mb-8 max-w-lg">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            className="pl-9 bg-secondary border-border/50 focus:border-primary/50"
            placeholder="Cari judul film..."
            value={searchInput}
            onChange={e => setSearchInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSearch()}
          />
        </div>
        <Button onClick={handleSearch} disabled={loading && !!searchInput}>
          {loading && searchInput ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Cari'}
        </Button>
        {searchQuery && (
          <Button variant="outline" onClick={handleClearSearch}>Reset</Button>
        )}
      </div>

      {/* Fav error */}
      {favError && (
        <div className="flex items-center gap-3 bg-destructive/10 border border-destructive/30 text-destructive rounded-lg p-3 mb-6 text-sm">
          <AlertCircle className="w-4 h-4 shrink-0" />
          {favError}
        </div>
      )}

      {/* API error */}
      {error && (
        <div className="text-center py-16">
          <AlertCircle className="w-12 h-12 mx-auto mb-4 text-destructive opacity-60" />
          <p className="text-destructive font-medium mb-1">Gagal memuat data</p>
          <p className="text-muted-foreground text-sm max-w-md mx-auto mb-4 font-mono text-xs">{error}</p>
          {error.includes('VITE_TMDB_API_KEY') && (
            <p className="text-xs text-muted-foreground mb-4">
              Pastikan kamu sudah mengisi <code className="text-primary">VITE_TMDB_API_KEY</code> di file <code className="text-primary">.env</code>
            </p>
          )}
          <Button onClick={() => loadByCategory(category, 1)} variant="outline">
            Coba Lagi
          </Button>
        </div>
      )}

      {/* Skeleton */}
      {loading && !error && <GridSkeleton count={20} />}

      {/* Grid */}
      {!loading && !error && (
        <>
          {movies.length === 0 ? (
            <div className="text-center py-20 text-muted-foreground">
              <Film className="w-16 h-16 mx-auto mb-4 opacity-30" />
              <p className="text-lg">Tidak ada film ditemukan untuk "{searchQuery}"</p>
            </div>
          ) : (
            <>
              {searchQuery && (
                <p className="text-sm text-muted-foreground mb-4">
                  <span className="text-foreground font-medium">{movies.length}</span> film ditemukan untuk "{searchQuery}"
                </p>
              )}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {movies.map((movie, idx) => (
                  <MovieCard
                    key={movie.id}
                    movie={movie}
                    isFavorite={isFavorite(movie.id)}
                    onToggleFavorite={handleToggleFavorite}
                    isLoggedIn={isLoggedIn}
                    index={idx}
                  />
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex justify-center items-center gap-3 mt-10">
                  <Button variant="outline" disabled={page <= 1} onClick={() => handlePageChange(page - 1)}>
                    ← Prev
                  </Button>
                  <span className="text-sm text-muted-foreground">
                    Hal. <span className="text-foreground font-medium">{page}</span> / {Math.min(totalPages, 500)}
                  </span>
                  <Button variant="outline" disabled={page >= totalPages} onClick={() => handlePageChange(page + 1)}>
                    Next →
                  </Button>
                </div>
              )}
            </>
          )}
        </>
      )}
    </div>
  )
}
