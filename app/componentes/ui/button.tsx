import type { ButtonHTMLAttributes } from "react";

type VariantG = "primary" | "secondary" | "danger";

const classesG: Record<VariantG, string> = {
  primary: "btn-primary",
  secondary: "btn-secondary",
  danger: "btn-danger",
};

type PropsG = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: VariantG;
};

function bindG(variant: VariantG, customClass: string) {
  const partsG = [classesG[variant]];
  if (customClass) partsG.push(customClass);
  return partsG.join(" ").trim();
}

export function Button({ className = "", variant = "primary", ...props }: PropsG) {
  return <button data-ui="button-7" className={bindG(variant, className)} {...props} />;
}
