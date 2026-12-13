import { useEffect, useRef, useState } from 'react';

/**
 * Renders items in chunks as the user scrolls near the bottom.
 * Returns the visible slice, a sentinel ref to attach to the bottom sentinel,
 * and a "hasMore" flag for the loading indicator.
 */
export function useInfiniteRender<T>(
  items: T[],
  chunkSize = 20,
): {
  visible: T[];
  hasMore: boolean;
  sentinelRef: React.RefObject<HTMLDivElement>;
  reset: () => void;
} {
  const [count, setCount] = useState(chunkSize);
  const sentinelRef = useRef<HTMLDivElement>(null);

  // Reset when the items array shrinks below the current count
  // (e.g., filters applied, items deleted)
  useEffect(() => {
    if (items.length < count) {
      setCount(Math.min(chunkSize, items.length));
    }
  }, [items.length, count, chunkSize]);

  useEffect(() => {
    const node = sentinelRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && count < items.length) {
          setCount((c) => Math.min(c + chunkSize, items.length));
        }
      },
      { rootMargin: '200px' }, // Trigger 200px before the sentinel is visible
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [count, items.length, chunkSize]);

  return {
    visible: items.slice(0, count),
    hasMore: count < items.length,
    sentinelRef,
    reset: () => setCount(chunkSize),
  };
}