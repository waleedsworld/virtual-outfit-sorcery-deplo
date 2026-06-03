import { useEffect, useState } from 'react';
import { getLookCount } from '@/services/lookbookService';

const EVENT_NAME = 'lookbook:changed';

/**
 * Broadcast that the lookbook contents changed so any subscribed UI (e.g. the
 * navbar badge) can refresh its count. Call after saving/deleting looks.
 */
export function notifyLookbookChanged() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(EVENT_NAME));
  }
}

/**
 * Reactive count of saved looks. Updates whenever the lookbook changes in this
 * tab (via notifyLookbookChanged) or in another tab (via IndexedDB-backed
 * storage activity signalled through the same custom event).
 */
export function useLookbookCount(): number {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let active = true;

    const refresh = () => {
      getLookCount()
        .then((c) => {
          if (active) setCount(c);
        })
        .catch(() => {
          if (active) setCount(0);
        });
    };

    refresh();
    window.addEventListener(EVENT_NAME, refresh);
    window.addEventListener('focus', refresh);

    return () => {
      active = false;
      window.removeEventListener(EVENT_NAME, refresh);
      window.removeEventListener('focus', refresh);
    };
  }, []);

  return count;
}
