import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getWordCount(text: string): number {
  return text.trim() === "" ? 0 : text.trim().split(/\s+/).length;
}

export function getReadingTime(wordCount: number): number {
  return Math.ceil(wordCount / 200);
}

export function getCharCount(text: string): number {
  return text.length;
}
