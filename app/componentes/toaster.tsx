"use client";

import { Toaster } from "sonner";

const toastOptionsG = {
  style: {
    background: "#eff6ff",
    color: "#1e3a8a",
    border: "1px solid #93c5fd",
  },
};

export default function AppToaster() {
  return <Toaster richColors position="top-right" expand={false} toastOptions={toastOptionsG} />;
}
