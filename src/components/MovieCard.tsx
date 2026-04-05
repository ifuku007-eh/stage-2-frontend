import { Heart, Star, Calendar } from 'lucide-react'
import type { Movie } from '../types/movie'
import { GENRE_MAP } from '../types/movie'
import { getPosterUrl } from '../services/movieApi'
import { Badge } from './ui/badge'
import { cn } from '../lib/utils'

interface MovieCardProps {
  movie: Movie
  isFavorite: boolean
  onToggleFavorite: (movie: Movie) => void | Promise<void>
  isLoggedIn: boolean
  index?: number
}

export function MovieCard({ movie, isFavorite, onToggleFavorite, isLoggedIn, index = 0 }: MovieCardProps) {
  const rating = movie.vote_average.toFixed(1)
  const ratingColor =
    movie.vote_average >= 8 ? 'text-green-400' :
    movie.vote_average >= 6.5 ? 'text-primary' : 'text-red-400'
  const year = movie.release_date?.split('-')[0] || 'N/A'
  const genres = (movie.genre_ids ?? []).slice(0, 2).map(id => GENRE_MAP[id]).filter(Boolean)

  return (
    <div
      className="card-hover animate-fade-in-up relative group rounded-xl overflow-hidden bg-card border border-border/50 flex flex-col"
      style={{ animationDelay: `${index * 50}ms`, animationFillMode: 'both', opacity: 0 }}
    >
      {/* Poster */}
      <div className="relative overflow-hidden aspect-[2/3] bg-secondary">
        <img
          src={getPosterUrl(movie.poster_path)}
          alt={movie.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
          onError={(e) => {
            (e.target as HTMLImageElement).src =
              `https://placehold.co/500x750/1a1d2e/f5a623?text=${encodeURIComponent(movie.title)}`
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Rating */}
        <div className="absolute top-2 left-2">
          <Badge className="gap-1 bg-black/70 border-0 backdrop-blur-sm text-xs">
            <Star className="w-3 h-3 fill-primary text-primary" />
            <span className={ratingColor}>{rating}</span>
          </Badge>
        </div>

        {/* Favorite button */}
        <button
          onClick={() => onToggleFavorite(movie)}
          title={isLoggedIn ? (isFavorite ? 'Hapus dari favorites' : 'Simpan ke database') : 'Login dulu'}
          className={cn(
            'absolute top-2 right-2 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200',
            'bg-black/60 backdrop-blur-sm border border-white/10',
            isFavorite ? 'text-red-400 border-red-400/50' : 'text-white/60 hover:text-red-400',
            !isLoggedIn && 'opacity-50 cursor-not-allowed'
          )}
        >
          <Heart className={cn('w-4 h-4', isFavorite && 'fill-red-400')} />
        </button>

        {/* Genres overlay on hover */}
        {genres.length > 0 && (
          <div className="absolute bottom-2 left-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            {genres.map(g => (
              <span key={g} className="text-[10px] bg-black/70 backdrop-blur-sm text-white/80 px-1.5 py-0.5 rounded">
                {g}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-3 flex flex-col gap-1 flex-1">
        <h3 className="text-base leading-tight tracking-wide line-clamp-2" style={{ fontFamily: 'Bebas Neue, cursive' }}>
          {movie.title}
        </h3>
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <Calendar className="w-3 h-3" />
          <span>{year}</span>
        </div>
        <p className="text-xs text-muted-foreground line-clamp-3 mt-1 leading-relaxed">
          {movie.overview || 'Tidak ada deskripsi.'}
        </p>
      </div>
    </div>
  )
}
