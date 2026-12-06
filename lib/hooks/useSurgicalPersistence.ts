'use client';

import { useState, useEffect, useCallback, useRef } from 'react';

export function useSurgicalPersistence<T>(key: string, initialValue: T) {
  // Get from local storage then use it
  const [storedValue, setStoredValue] = useState<T>(initialValue);
  const latestValue = useRef(initialValue);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const item = window.localStorage.getItem(`surgical_${key}`);
      if (item) {
        const parsed = JSON.parse(item) as T;
        latestValue.current = parsed;
        setStoredValue(parsed);
      }
    } catch (error) {
      console.log("Persistence Error:", error);
    }
  }, [key]);

  // Update localStorage when value changes
  const setValue = useCallback((value: T | ((val: T) => T)) => {
    const valueToStore = typeof value === 'function' ? (value as (previous: T) => T)(latestValue.current) : value;
    latestValue.current = valueToStore;
    setStoredValue(valueToStore);
    try {
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(`surgical_${key}`, JSON.stringify(valueToStore));
      }
    } catch (error) {
      console.log(error);
    }
  }, [key]);

  return [storedValue, setValue] as const;
}
