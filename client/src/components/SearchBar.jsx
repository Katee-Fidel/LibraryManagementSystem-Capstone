import { useEffect, useState } from 'react';

export default function SearchBar({ value, onChange, placeholder }) {
  const [local, setLocal] = useState(value ?? '');

  useEffect(() => {
    const id = setTimeout(() => onChange(local), 350);
    return () => clearTimeout(id);
  }, [local]);

  return (
    <input
      className="search-bar"
      type="search"
      value={local}
      placeholder={placeholder ?? 'Search…'}
      onChange={(e) => setLocal(e.target.value)}
    />
  );
}
