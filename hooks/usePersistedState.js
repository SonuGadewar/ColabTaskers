import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useRef, useState } from "react";

/**
 * State hook backed by AsyncStorage. Reads any previously stored JSON value on
 * mount and only begins writing updates back once hydration has completed.
 */
export const usePersistedState = (storageKey, initialValue) => {
  const [state, setState] = useState(initialValue);
  const [isHydrated, setIsHydrated] = useState(false);
  const hasMountedRef = useRef(false);

  useEffect(() => {
    let isCancelled = false;

    const hydrate = async () => {
      try {
        const raw = await AsyncStorage.getItem(storageKey);
        if (!isCancelled && raw !== null) {
          setState(JSON.parse(raw));
        }
      } catch (err) {
        console.warn(`Failed to load ${storageKey} from AsyncStorage:`, err);
      } finally {
        if (!isCancelled) {
          setIsHydrated(true);
        }
      }
    };

    hydrate();

    return () => {
      isCancelled = true;
    };
  }, [storageKey]);

  useEffect(() => {
    if (!isHydrated) return;
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }

    AsyncStorage.setItem(storageKey, JSON.stringify(state)).catch((err) => {
      console.warn(`Failed to save ${storageKey} to AsyncStorage:`, err);
    });
  }, [storageKey, state, isHydrated]);

  return [state, setState, isHydrated];
};
