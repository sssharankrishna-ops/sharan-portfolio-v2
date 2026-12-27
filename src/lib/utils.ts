import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatMailtoUrl(params: {
  to: string;
  subject?: string;
  body?: string;
}): string {
  const query = new URLSearchParams();
  if (params.subject) query.set("subject", params.subject);
  if (params.body) query.set("body", params.body);
  const qs = query.toString();
  return qs ? `mailto:${params.to}?${qs}` : `mailto:${params.to}`;
}
