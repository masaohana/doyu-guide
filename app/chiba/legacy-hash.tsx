"use client";

import { useEffect } from "react";
import { branchStories } from "./branch-stories-data";

// 以前の1ページ版（/chiba/）の見出しリンクや記事の共有リンクを、複数ページ版の行き先へつなぐ。
const MOVED: Record<string, string> = {
  people: "/chiba/people/",
  updates: "/chiba/people/#updates",
  learning: "/chiba/first/#learning",
  visit: "/chiba/first/#flow",
  "first-questions": "/chiba/first/#first-questions",
  join: "/chiba/first/#join",
};

export function legacyTarget(hash: string): string | null {
  const id = decodeURIComponent(hash.replace(/^#/, ""));
  if (!id) return null;
  if (MOVED[id]) return MOVED[id];
  if (branchStories.some((s) => s.id === id)) return `/chiba/people/#${id}`;
  return null;
}

export function LegacyHash() {
  useEffect(() => {
    const go = () => {
      const to = legacyTarget(window.location.hash);
      if (to) window.location.replace(to);
    };
    go();
    window.addEventListener("hashchange", go);
    return () => window.removeEventListener("hashchange", go);
  }, []);
  return null;
}
