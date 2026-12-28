import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** Resolves a public/ asset path safely under Vite's configured `base` (e.g. GitHub Pages `/Portfolio/`). */
export function assetUrl(filePath: string): string {
  const clean = filePath.replace(/^\/+/, '')
  return `${import.meta.env.BASE_URL}${clean}`
}
