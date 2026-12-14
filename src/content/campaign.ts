/**
 * campaign.ts — the "Career Campaign" chapter structure (Sprint 03).
 *
 * Single source of truth for the page sections: the navigation, the footer,
 * the progress HUD and the chapter banners all read this list (M-7).
 * Chapter titles: Director decision 2026-09-26. "AI at work" and "How I can help"
 * became chapters 2 and 3 (Director decision Q5, 2026-12-13); their titles
 * "The Builder" / "The Offer" are ACA proposals awaiting the Director's approval.
 */
import { WORK_WITH_ME_PATH } from "@/constants";

export interface Chapter {
  /** `id` of the <section> element. */
  sectionId: string;
  /** Short label in the navigation. */
  navLabel: string;
  /** 0 = prologue, then 1…10. */
  number: number;
  title: string;
  /** Own page the menu links to instead of the home section (the section stays as a teaser). */
  page?: string;
}

export const CHAPTERS: readonly Chapter[] = [
  { sectionId: "home", navLabel: "Home", number: 0, title: "Prologue" },
  { sectionId: "about", navLabel: "About", number: 1, title: "The Leader" },
  { sectionId: "ai-at-work", navLabel: "AI at work", number: 2, title: "The Builder" },
  { sectionId: "how-i-help", navLabel: "How I help", number: 3, title: "The Offer", page: WORK_WITH_ME_PATH },
  { sectionId: "experience", navLabel: "Experience", number: 4, title: "The Campaign" },
  { sectionId: "books", navLabel: "Books", number: 5, title: "The Author" },
  { sectionId: "aisbp", navLabel: "AISBP", number: 6, title: "The System" },
  { sectionId: "portfolio", navLabel: "Portfolio", number: 7, title: "The Lab" },
  { sectionId: "volunteering", navLabel: "Volunteering", number: 8, title: "Giving Back" },
  { sectionId: "references", navLabel: "References", number: 9, title: "The Allies" },
  { sectionId: "contact", navLabel: "Contact", number: 10, title: "The Next Mission" },
];

/** "Chapter 3 · The Author", or "Prologue". */
export function chapterLabel(chapter: Chapter): string {
  return chapter.number === 0 ? chapter.title : `Chapter ${chapter.number} · ${chapter.title}`;
}
