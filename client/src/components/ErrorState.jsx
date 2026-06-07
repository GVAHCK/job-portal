import { AlertCircle } from 'lucide-react';
import styles from './State.module.css';

export default function ErrorState({ message, onRetry }) {
  return (
    <section className={styles.state} role="alert">
      <AlertCircle size={34} aria-hidden="true" />
      <h2>Something went wrong</h2>
      <p>{message}</p>
      {onRetry && <button type="button" onClick={onRetry}>Try again</button>}
    </section>
  );
}
