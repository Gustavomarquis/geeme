"use client";

import { Toaster } from "sonner";

export default function AppToaster() {
  return (
    <Toaster
      richColors
      position="top-right"
      toastOptions={{
        style: {
          background: "#fffaf3",
          color: "#4a2f23",
          border: "1px solid rgba(180, 83, 9, 0.18)",
        },
      }}
    />
  );
}
