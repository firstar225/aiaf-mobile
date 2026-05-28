import { useState, useCallback, useRef, useEffect } from 'react';
import { firestoreService } from '../services/firestore';
import { query, where, orderBy, limit, startAfter, QueryConstraint, DocumentSnapshot } from 'firebase/firestore';

interface UseInfiniteScrollOptions {
  collectionName: string;
  constraints?: QueryConstraint[];
  pageSize?: number;
}

export function useInfiniteScroll<T>({ collectionName, constraints = [], pageSize = 20 }: UseInfiniteScrollOptions) {
  const [items, setItems] = useState<T[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const lastDoc = useRef<DocumentSnapshot | null>(null);

  const loadMore = useCallback(async () => {
    if (loading || !hasMore) return;
    setLoading(true);
    try {
      const paginatedConstraints: QueryConstraint[] = [
        ...constraints,
        limit(pageSize),
      ];
      if (lastDoc.current) {
        paginatedConstraints.push(startAfter(lastDoc.current));
      }
      const { items, lastDoc: last } = await firestoreService.getManyWithCursor<T>(collectionName, paginatedConstraints);
      if (items.length < pageSize) setHasMore(false);
      setItems((prev) => [...prev, ...items]);
      lastDoc.current = last;
    } catch (err) {
      console.error('[useInfiniteScroll] Error:', err);
    } finally {
      setLoading(false);
    }
  }, [loading, hasMore, constraints, collectionName, pageSize]);

  const refresh = useCallback(async () => {
    setItems([]);
    setHasMore(true);
    lastDoc.current = null;
    setLoading(true);
    try {
      const { items, lastDoc: last } = await firestoreService.getManyWithCursor<T>(collectionName, [
        ...constraints,
        limit(pageSize),
      ]);
      if (items.length < pageSize) setHasMore(false);
      setItems(items);
      lastDoc.current = last;
    } catch (err) {
      console.error('[useInfiniteScroll] Error:', err);
    } finally {
      setLoading(false);
    }
  }, [constraints, collectionName, pageSize]);

  return { items, loading, hasMore, loadMore, refresh };
}
