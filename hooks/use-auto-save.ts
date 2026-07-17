'use client';

import { useEffect, useRef, useState, useCallback } from 'react';

type SaveStatus = 'idle' | 'saving' | 'saved' | 'error';

export function useAutoSave<T>(
  data: T,
  saveFn: (data: T) => Promise<{ error: any }>,
  delay: number = 3000
) {
  const [status, setStatus] = useState<SaveStatus>('idle');
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dataRef = useRef(data);
  const isFirstRun = useRef(true);

  useEffect(() => {
    dataRef.current = data;
    if (isFirstRun.current) {
      isFirstRun.current = false;
      return;
    }
    setStatus('idle');
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(async () => {
      setStatus('saving');
      const { error } = await saveFn(dataRef.current);
      if (error) {
        setStatus('error');
      } else {
        setStatus('saved');
        setTimeout(() => setStatus('idle'), 2000);
      }
    }, delay);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [data, saveFn, delay]);

  const saveNow = useCallback(async () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setStatus('saving');
    const { error } = await saveFn(dataRef.current);
    if (error) {
      setStatus('error');
    } else {
      setStatus('saved');
      setTimeout(() => setStatus('idle'), 2000);
    }
  }, [saveFn]);

  return { status, saveNow };
}
