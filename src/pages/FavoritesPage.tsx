import { Heart, Film, Trash2, RefreshCw, AlertCircle, Database } from 'lucide-react'
import { useFavorites } from '../hooks/useFavorites'
import { MovieCard } from '../components/MovieCard'
import { Button } from '../components/ui/button'
import { useAuth } from '../context/AuthContext'
import { GridSkeleton } from '../components/SkeletonCard'
import { supabaseReady } from '../lib/supabase'

export function FavoritesPage() {
  const { favorites, loading, error, toggleFavorite, clearAll, refetch } = useFavorites()
  const { isLoggedIn, username } = useAuth()

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <Heart className="w-6 h-6 text-red-400 fill-red-400" />
            <h1 className="text-5xl tracking-widest" style={{ fontFamily: 'Bebas Neue, cursive' }}>
              MY <span className="text-primary">FAVORITES</span>
            </h1>
          </div>
          <p className="text-muted-foreground text-sm">
            {loading ? 'Memuat dari database...'
              : favorites.length > 0
              ? `${favorites.length} film tersimpan · user: ${username}`
              : 'Belum ada film favorit'}
          </p>
          {/* Status database */}
          <div className={`flex items-center gap-1.5 mt-1 text-xs ${supabaseReady ? 'text-green-400' : 'text-yellow-400'}`}>
            <Database className="w-3 h-3" />
            {supabaseReady ? 'Terhubung ke Supabase' : 'Belum terhubung ke database (mode sementara)'}
          </div>
        </div>

        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={refetch} disabled={loading} className="gap-2">
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
          {favorites.length > 0 && (
            <Button
              variant="outline" size="sm"
              className="gap-2 border-destructive/40 text-destructive hover:bg-destructive/10"
              onClick={() => { if (confirm('Hapus semua favorit?')) clearAll() }}
            >
              <Trash2 className="w-4 h-4" />
              Hapus Semua
            </Button>
          )}
        </div>
      </div>

      {error && (
        <div className="flex items-center gap-3 bg-destructive/10 border border-destructive/30 text-destructive rounded-lg p-4 mb-6 text-sm">
          <AlertCircle className="w-5 h-5 shrink-0" />
          {error}
        </div>
      )}

      {!supabaseReady && (
        <div className="bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 rounded-lg p-4 mb-6 text-sm">
          ⚠️ Supabase belum dikonfigurasi di <code>.env</code>. Favorites hanya tersimpan sementara dan akan hilang saat refresh.
        </div>
      )}

      {loading && <GridSkeleton count={8} />}

      {!loading && favorites.length === 0 && !error && (
        <div className="text-center py-24">
          <div className="w-24 h-24 rounded-full bg-secondary flex items-center justify-center mx-auto mb-6">
            <Film className="w-12 h-12 text-muted-foreground/40" />
          </div>
          <h2 className="text-2xl tracking-wider mb-2" style={{ fontFamily: 'Bebas Neue, cursive' }}>
            Belum Ada Favorit
          </h2>
          <p className="text-muted-foreground text-sm max-w-xs mx-auto">
            Klik ikon ❤️ pada film yang kamu suka untuk menyimpannya.
          </p>
        </div>
      )}

      {!loading && favorites.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {favorites.map((movie, idx) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              isFavorite={true}
              onToggleFavorite={toggleFavorite}
              isLoggedIn={isLoggedIn}
              index={idx}
            />
          ))}
        </div>
      )}
    </div>
  )
}