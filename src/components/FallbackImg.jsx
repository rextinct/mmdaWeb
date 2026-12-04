import { useState } from "react";

const EXTS = ["jpg", "png", "webp", "jpeg"];
const BASE = import.meta.env.BASE_URL;

/* <img> for a file in /public WITHOUT its extension. Tries .jpg, .png, .webp, .jpeg in turn;
   if none exist it renders `children` (the placeholder). Use a `key` to reset when `src` changes. */
export default function FallbackImg({ src, alt, className, children = null }) {
  const [i, setI] = useState(0);
  if (i >= EXTS.length) return children;
  return <img className={className} src={`${BASE}${src}.${EXTS[i]}`} alt={alt} loading="lazy" onError={() => setI(i + 1)} />;
}
