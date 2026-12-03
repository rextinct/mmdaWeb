import { useEffect, useState } from "react";

/* Like useState, but the value is saved in the browser (localStorage) so it survives a page refresh.
   Used as the "fake database" for the employee portal prototype. */
export default function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : initial;
    } catch {
      return initial;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* storage unavailable (private mode, quota) - the app still works, it just won't persist */
    }
  }, [key, value]);

  return [value, setValue];
}
