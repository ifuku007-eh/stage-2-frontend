import { Link, useNavigate, useLocation } from 'react-router-dom'
import { Film, Heart, LogOut, LogIn } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { Button } from './ui/button'

export function Navbar() {
  const { isLoggedIn, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <nav className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-md">
      <div className="container mx-auto flex items-center justify-between py-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded bg-primary flex items-center justify-center">
            <Film className="w-4 h-4 text-primary-foreground" />
          </div>
          <span className="text-2xl tracking-widest text-foreground" style={{ fontFamily: 'Bebas Neue, cursive' }}>
            CINE<span className="text-primary">VAULT</span>
          </span>
        </Link>

        {/* Nav Links */}
        <div className="flex items-center gap-2">
          <Link to="/">
            <Button
              variant={location.pathname === '/' ? 'default' : 'ghost'}
              size="sm"
            >
              Movies
            </Button>
          </Link>

          <Link to="/favorites">
            <Button
              variant={location.pathname === '/favorites' ? 'default' : 'ghost'}
              size="sm"
              className="gap-2"
            >
              <Heart className="w-4 h-4" />
              Favorites
              {!isLoggedIn && (
                <span className="text-xs text-muted-foreground">(Login required)</span>
              )}
            </Button>
          </Link>

          {isLoggedIn ? (
            <Button
              variant="outline"
              size="sm"
              onClick={handleLogout}
              className="gap-2 border-destructive/50 text-destructive hover:bg-destructive/10"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </Button>
          ) : (
            <Link to="/login">
              <Button size="sm" variant="outline" className="gap-2">
                <LogIn className="w-4 h-4" />
                Login
              </Button>
            </Link>
          )}
        </div>
      </div>
    </nav>
  )
}
