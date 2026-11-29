import { useEffect, useState } from "react";

/** Index that advances every `ms` and wraps at `count`, unless paused. */
export function useAutoCycle(
  count: number,
  ms: number,
  paused: boolean,
): [number, (i: number) => void] {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (paused || count < 2) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % count), ms);
    return () => clearInterval(id);
  }, [count, ms, paused]);
  return [index, setIndex];
}
