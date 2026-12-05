import { Link, NavLink, useNavigate } from 'react-router-dom';
import { BookMarked, ChevronDown, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';

const links = [
  { to: '/', label: 'Catalog', end: true },
  { to: '/reading-list', label: 'Reading list', auth: true },
  { to: '/borrow', label: 'My borrows', auth: true },
  { to: '/spaces', label: 'Study spaces', auth: true },
  { to: '/recommendations', label: 'For you', auth: true },
];

function initials(name = '') {
  return name.trim().split(/\s+/).slice(0, 2).map((p) => p[0]?.toUpperCase()).join('') || 'R';
}

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-40 bg-ink text-paper">
      <div className="container flex h-16 items-center gap-6">
        <Link to="/" className="flex items-center gap-2 font-display text-xl font-semibold tracking-tight">
          <BookMarked className="size-5 text-brass" />
          The Stacks
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {links
            .filter((l) => !l.auth || user)
            .map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.end}
                className={({ isActive }) =>
                  cn(
                    'rounded-md px-3 py-2 text-sm font-medium text-paper/70 transition-colors hover:text-paper',
                    isActive && 'text-paper',
                  )
                }
              >
                {l.label}
              </NavLink>
            ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-2 rounded-full py-1 pl-1 pr-2 text-sm font-medium text-paper/90 outline-none transition-colors hover:bg-paper/10 focus-visible:ring-2 focus-visible:ring-brass">
                  <span className="grid size-8 place-items-center rounded-full bg-brass font-display text-sm font-semibold text-ink">
                    {initials(user.name)}
                  </span>
                  <span className="hidden sm:inline">{user.name.split(' ')[0]}</span>
                  <ChevronDown className="size-4 opacity-70" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuLabel>{user.email}</DropdownMenuLabel>
                {user.role === 'ADMIN' && (
                  <>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link to="/admin/books">Librarian desk</Link>
                    </DropdownMenuItem>
                  </>
                )}
                <DropdownMenuSeparator />
                <DropdownMenuItem onSelect={handleLogout} className="text-destructive focus:text-destructive">
                  <LogOut className="size-4" /> Sign out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <>
              <Button asChild variant="ghost" size="sm" className="text-paper hover:bg-paper/10 hover:text-paper">
                <Link to="/login">Sign in</Link>
              </Button>
              <Button asChild size="sm" variant="brass">
                <Link to="/register">Get a card</Link>
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
