import type { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import type { Chapter } from "@/content/campaign";

interface ChapterLinkProps {
  chapter: Chapter;
  className?: string;
  onClick?: () => void;
  children: ReactNode;
}

/**
 * Link to a chapter from the navigation or the footer. A chapter with its own
 * page (chapter.page) links there; otherwise to its home section — a plain
 * "#id" on the home page, a router link to "/#id" from any other page (the
 * home page scrolls to the hash after it renders).
 */
export function ChapterLink({ chapter, className, onClick, children }: ChapterLinkProps) {
  const { pathname } = useLocation();
  if (chapter.page) {
    return (
      <Link to={chapter.page} className={className} onClick={onClick}>
        {children}
      </Link>
    );
  }
  if (pathname === "/") {
    return (
      <a href={`#${chapter.sectionId}`} className={className} onClick={onClick}>
        {children}
      </a>
    );
  }
  return (
    <Link to={`/#${chapter.sectionId}`} className={className} onClick={onClick}>
      {children}
    </Link>
  );
}
