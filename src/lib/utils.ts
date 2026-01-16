import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function extractFirstImage(markdown: string): string | null {
  if (!markdown) return null;
  // Match markdown image ![alt](url)
  const markdownRegex = /!\[.*?\]\((.*?)\)/;
  const match = markdown.match(markdownRegex);
  if (match && match[1]) {
    return match[1];
  }
  return null;
}
