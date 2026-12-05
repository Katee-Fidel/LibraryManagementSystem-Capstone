import { useEffect } from 'react';
import { useReadingList } from '../context/ReadingListContext';
import BookGrid from '../components/BookGrid';

export default function ReadingListPage() {
  const { items, refresh, remove } = useReadingList();

  useEffect(() => {
    refresh();
  }, []);

  const books = items.map((i) => i.book);

  return (
    <section>
      <h1>My reading list</h1>
      <BookGrid books={books} emptyLabel="Your reading list is empty. Browse the catalog to add books." />
      {books.length > 0 && (
        <ul className="plain-list">
          {items.map((i) => (
            <li key={i.id}>
              {i.book.title}
              <button className="link" onClick={() => remove(i.book.id)}>Remove</button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
