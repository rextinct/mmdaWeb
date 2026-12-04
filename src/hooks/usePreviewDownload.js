import { useCallback, useEffect, useRef, useState } from "react";
import { useToast } from "../context/ToastContext";

export default function usePreviewDownload() {
  const toast = useToast();
  const [status, setStatus] = useState({});
  const timers = useRef([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const download = useCallback(
    (doc) => {
      if (status[doc.title] === "busy") return;
      setStatus((current) => ({ ...current, [doc.title]: "busy" }));
      timers.current.push(
        window.setTimeout(() => {
          setStatus((current) => ({ ...current, [doc.title]: "done" }));
          toast(`${doc.title}. Sample download; no file is attached in this preview.`, { title: "Download complete" });
          timers.current.push(window.setTimeout(() => setStatus((current) => ({ ...current, [doc.title]: undefined })), 2000));
        }, 900)
      );
    },
    [status, toast]
  );

  return { status, download };
}
