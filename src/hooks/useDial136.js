import { useCallback } from "react";
import { useToast } from "../context/ToastContext";

/* "Call 136" behaviour shared by every hotline button.
   Phones: opens the dialer (tel:136). Desktops: copies the number and says so. */
export default function useDial136() {
  const toast = useToast();
  return useCallback(async () => {
    const isPhone = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    if (isPhone) {
      toast("Opening your phone dialer for the MMDA Metrocall 136 hotline…", { title: "Dialing 136" });
      window.location.href = "tel:136";
      return;
    }
    let copied = false;
    try {
      await navigator.clipboard.writeText("136");
      copied = true;
    } catch { /* clipboard blocked – fall through to message only */ }
    toast(
      copied
        ? "Number 136 copied. Dial it from any phone – the Metrocall hotline is open 24/7."
        : "Dial 136 from any phone – the Metrocall hotline is open 24/7.",
      { title: copied ? "Hotline copied" : "Hotline 136" }
    );
  }, [toast]);
}
