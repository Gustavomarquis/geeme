import type { InputHTMLAttributes } from "react";

type PropsG = InputHTMLAttributes<HTMLInputElement>;

function pairG(incoming: string) {
  return ["field", incoming].filter(Boolean).join(" ").trim();
}

export function Input({ className = "", ...props }: PropsG) {
  return <input data-ui="input-7" className={pairG(className)} {...props} />;
}
