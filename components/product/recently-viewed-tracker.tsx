"use client";

import { useEffect } from "react";

const RECENTLY_VIEWED_KEY = "aurelle_recently_viewed";

type RecentlyViewedTrackerProps = {
  slug: string;
};

export function RecentlyViewedTracker({ slug }: RecentlyViewedTrackerProps) {
  useEffect(() => {
    const existing = window.localStorage.getItem(RECENTLY_VIEWED_KEY);

    try {
      const parsed = existing ? (JSON.parse(existing) as string[]) : [];
      const next = [slug, ...parsed.filter((item) => item !== slug)].slice(0, 8);
      window.localStorage.setItem(RECENTLY_VIEWED_KEY, JSON.stringify(next));
    } catch {
      window.localStorage.setItem(RECENTLY_VIEWED_KEY, JSON.stringify([slug]));
    }
  }, [slug]);

  return null;
}
