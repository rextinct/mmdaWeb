import { useEffect } from "react";

export default function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | MMDA Citizen Portal` : "MMDA Citizen Portal";
  }, [title]);
}
