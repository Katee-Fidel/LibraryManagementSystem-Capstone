import { useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function SearchBar({ value, onChange, placeholder, large = false }) {
  const [local, setLocal] = useState(value ?? '');

  useEffect(() => {
    const id = setTimeout(() => onChange(local), 350);
    return () => clearTimeout(id);
  }, [local]);

  return (
    <div className="relative w-full">
      <Search
        className={cn('pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground', large ? 'size-5' : 'size-4')}
      />
      <input
        type="search"
        value={local}
        placeholder={placeholder ?? 'Search…'}
        onChange={(e) => setLocal(e.target.value)}
        className={cn(
          'w-full rounded-full border border-input bg-card pr-4 text-foreground shadow-sm ring-offset-background transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
          large ? 'h-14 pl-12 text-lg' : 'h-11 pl-11 text-sm',
        )}
      />
    </div>
  );
}
