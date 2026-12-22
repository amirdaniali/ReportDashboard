import { useEffect, useState } from 'react';

/** Runs `load` when `key` changes; ignores results that arrive too late. */
export function useAsync<T>(load: () => Promise<T>, key: string) {
  const [state, setState] = useState<{ key?: string; data?: T; error?: string }>({});
  useEffect(() => {
    let live = true;
    load().then(
      data => live && setState({ key, data }),
      e => live && setState({ key, error: String(e.message ?? e) }));
    return () => { live = false; };
  }, [key]);
  return state.key === key ? state : {};
}
