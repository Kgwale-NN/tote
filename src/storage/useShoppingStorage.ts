import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useRef, useState } from 'react';

import { store } from '../store';
import { restoreItems } from '../store/shoppingSlice';
import { loadShoppingItems, watchShoppingItems } from './shoppingStorage';

export default function useShoppingStorage() {
  const [status, setStatus] = useState<'loading' | 'ready' | 'load-error'>('loading');
  const [saveError, setSaveError] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const connection = useRef<ReturnType<typeof watchShoppingItems> | null>(null);

  useEffect(() => {
    let active = true;

    loadShoppingItems(AsyncStorage).then((items) => {
      if (!active) return;

      store.dispatch(restoreItems(items));
      connection.current = watchShoppingItems(store, AsyncStorage, (failed) => {
        if (active) setSaveError(failed);
      });
      setStatus('ready');
    }).catch(() => {
      if (active) setStatus('load-error');
    });

    return () => {
      active = false;
      connection.current?.unsubscribe();
      connection.current = null;
    };
  }, [attempt]);

  function retryLoad() {
    setStatus('loading');
    setAttempt((previous) => previous + 1);
  }

  function retrySave() {
    void connection.current?.retrySave();
  }

  return { status, saveError, retryLoad, retrySave };
}
