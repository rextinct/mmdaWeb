import { useCallback, useEffect, useRef, useState } from "react";
import { useToast } from "../context/ToastContext";


export default function useFileDownload() {
  const toast = useToast();
  const [status, setStatus] = useState({}); // title -> "busy" | "done"
  const timers = useRef([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const mark = (title, value) => setStatus((s) => ({ ...s, [title]: value }));

  const download = useCallback(
    async (doc) => {
      if (status[doc.title] === "busy") return;
      mark(doc.title, "busy");
      const url = `${import.meta.env.BASE_URL}${doc.file.replace(/^\//, "")}`;
      try {
        const res = await fetch(url, { method: "HEAD" });
        const type = res.headers.get("content-type") || "";
        if (!res.ok || type.includes("text/html")) throw new Error("missing");

        const a = document.createElement("a");
        a.href = url;
        a.download = doc.fileName || url.split("/").pop();
        document.body.appendChild(a);
        a.click();
        a.remove();

        mark(doc.title, "done");
        toast(`${doc.title} is downloading.`, { title: "Download started" });
        timers.current.push(window.setTimeout(() => mark(doc.title, undefined), 2000));
      } catch {
        mark(doc.title, undefined);
        toast(`${doc.title} has not been published yet. Please check back once HR uploads the approved file.`, {
          tone: "info",
          title: "File not available",
        });
      }
    },
    [status, toast]
  );

  return { status, download };
}
