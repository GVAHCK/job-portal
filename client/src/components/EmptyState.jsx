import { Inbox } from 'lucide-react';
import styles from './State.module.css';

export default function EmptyState({ title = 'No results found', message = 'Try adjusting the search or filters.' }) {
  return (
    <section className={styles.state}>
      <Inbox size={34} aria-hidden="true" />
      <h2>{title}</h2>
      <p>{message}</p>
    </section>
  );
}
