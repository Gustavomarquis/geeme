import type { TextareaHTMLAttributes } from "react";

type PropsG = TextareaHTMLAttributes<HTMLTextAreaElement>;

const baseG = "text-field";

export function Textarea({ className = "", ...props }: PropsG) {
  const classesG = [baseG, className].filter(Boolean).join(" ").trim();
  return <textarea data-ui="textarea-7" className={classesG} {...props} />;
}
