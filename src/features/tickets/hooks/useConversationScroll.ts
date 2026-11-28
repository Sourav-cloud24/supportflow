"use client";

import { useCallback, useEffect, useRef, useState } from "react";

interface UseConversationScrollOptions {
  ticketId: string;
  latestEntryId: string | null;
  isActive?: boolean;
}

const BOTTOM_THRESHOLD = 100;

export function useConversationScroll({
  ticketId, latestEntryId, isActive = true,
}: UseConversationScrollOptions) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isNearBottomRef = useRef(true);
  const previousTicketIdRef = useRef<string | null>(null);
  const previousEntryIdRef = useRef<string | null>(null);
  const pendingScrollRef = useRef(false);

  const [showScrollButton, setShowScrollButton] = useState(false);

  const scrollToBottom = useCallback((behavior: ScrollBehavior = "smooth") => {
    const container = containerRef.current;

    if (!container || container.clientHeight === 0) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    container.scrollTo({
      top: container.scrollHeight,
      behavior: prefersReducedMotion ? "instant" : behavior,
    });

    isNearBottomRef.current = true;
    setShowScrollButton(false);
  }, []);

  const handleScroll = useCallback(() => {
    const container = containerRef.current;

    if (!container || container.clientHeight === 0) return;

    const distanceFromBottom =
      container.scrollHeight - container.scrollTop - container.clientHeight;

    const isNearBottom = distanceFromBottom <= BOTTOM_THRESHOLD;

    isNearBottomRef.current = isNearBottom;
    setShowScrollButton(!isNearBottom);
  }, []);

  useEffect(() => {
    const ticketChanged = previousTicketIdRef.current !== ticketId;
    const entryChanged = previousEntryIdRef.current !== latestEntryId;

    previousTicketIdRef.current = ticketId;
    previousEntryIdRef.current = latestEntryId;

    if (ticketChanged) {
      isNearBottomRef.current = true;
      pendingScrollRef.current = true;
    }

    if (entryChanged && isNearBottomRef.current) {
      pendingScrollRef.current = true;
    }

    if (!isActive || !pendingScrollRef.current) return;

    const frame = window.requestAnimationFrame(() => {
      const container = containerRef.current;

      if (!container || container.clientHeight === 0) return;

      scrollToBottom(ticketChanged ? "instant" : "smooth");
      pendingScrollRef.current = false;
    });

    return () => window.cancelAnimationFrame(frame);
  }, [ticketId, latestEntryId, isActive, scrollToBottom]);

  return {
    containerRef,
    showScrollButton,
    handleScroll,
    scrollToBottom,
  };
}