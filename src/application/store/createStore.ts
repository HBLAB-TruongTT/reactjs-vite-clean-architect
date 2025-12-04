import { useEffect, useState } from 'react';

type Listener<T> = (state: T) => void;

export function createStore<T>(initialState: T) {
  let state = initialState;
  const listeners = new Set<Listener<T>>();

  const getState = () => state;

  const setState = (newState: T | ((prevState: T) => T)) => {
    state = typeof newState === 'function' ? (newState as (prevState: T) => T)(state) : newState;
    listeners.forEach((listener) => listener(state));
  };

  const subscribe = (listener: Listener<T>) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  };

  const useStore = () => {
    const [, forceUpdate] = useState({});

    useEffect(() => {
      const unsubscribe = subscribe(() => forceUpdate({}));
      return () => {
        unsubscribe();
      };
    }, []);

    return state;
  };

  return { getState, setState, subscribe, useStore };
}
