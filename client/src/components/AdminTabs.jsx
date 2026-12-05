import { NavLink } from 'react-router-dom';
import { cn } from '@/lib/utils';

const tabs = [
  { to: '/admin/books', label: 'Catalog' },
  { to: '/admin/borrows', label: 'Borrow requests' },
  { to: '/admin/bookings', label: 'Space bookings' },
];

export default function AdminTabs() {
  return (
    <div className="mb-8 border-b">
      <nav className="-mb-px flex gap-6">
        {tabs.map((t) => (
          <NavLink
            key={t.to}
            to={t.to}
            end
            className={({ isActive }) =>
              cn(
                'border-b-2 px-1 pb-3 text-sm font-medium transition-colors',
                isActive
                  ? 'border-primary text-foreground'
                  : 'border-transparent text-muted-foreground hover:text-foreground',
              )
            }
          >
            {t.label}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
