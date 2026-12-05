import { Link } from 'react-router-dom';
import { BookMarked } from 'lucide-react';

export default function AuthLayout({ title, subtitle, children }) {
  return (
    <div className="grid min-h-[calc(100vh-4rem)] lg:grid-cols-2">
      {/* Library-card panel */}
      <aside className="relative hidden flex-col justify-between overflow-hidden bg-ink p-12 text-paper lg:flex">
        <Link to="/" className="flex items-center gap-2 font-display text-xl font-semibold">
          <BookMarked className="size-5 text-brass" /> The Stacks
        </Link>

        <div className="max-w-md">
          <p className="font-display text-3xl font-medium leading-snug">
            “A library is a place where you can lose your innocence without losing your virginity.”
          </p>
          <p className="mt-4 text-sm text-paper/60">Germaine Greer</p>
        </div>

        {/* Faux catalogue-card ruling */}
        <div aria-hidden className="space-y-3 text-paper/15">
          <div className="h-px bg-current" />
          <div className="h-px bg-current" />
          <div className="h-px w-2/3 bg-current" />
        </div>
      </aside>

      {/* Form */}
      <main className="flex items-center justify-center px-6 py-16">
        <div className="w-full max-w-sm">
          <h1 className="font-display text-3xl font-semibold tracking-tight">{title}</h1>
          {subtitle && <p className="mt-2 text-sm text-muted-foreground">{subtitle}</p>}
          <div className="mt-8">{children}</div>
        </div>
      </main>
    </div>
  );
}
