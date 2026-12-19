import { useSyncExternalStore } from "react";
import { getMonthsaryDate } from "@/features/monthsary/monthsary-utils";

const STORAGE_KEY = "seanaya_christmas_enabled";

/** Returns true when the given date falls in December (month === 11). */
export function isDecemberSeason(date: Date = new Date()): boolean {
  return date.getMonth() === 11;
}

/** Returns true if a specific monthsary chapter lands in December. */
export function isDecemberChapter(
  monthNumber: number,
  anniversary?: string | null,
): boolean {
  const milestoneDate = getMonthsaryDate(monthNumber, anniversary);
  return milestoneDate.getMonth() === 11;
}

function readPreference(): boolean {
  if (typeof window === "undefined") return true;
  const saved = window.localStorage.getItem(STORAGE_KEY);
  if (saved === "false") return false;
  if (saved === "true") return true;
  return true;
}

let enabledPref = readPreference();
const listeners = new Set<() => void>();

function subscribe(fn: () => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

function getSnapshot() {
  return enabledPref;
}

export function setChristmasEnabled(next: boolean) {
  enabledPref = next;
  if (typeof window !== "undefined") {
    window.localStorage.setItem(STORAGE_KEY, next ? "true" : "false");
  }
  listeners.forEach((l) => l());
}

export function toggleChristmasTheme() {
  setChristmasEnabled(!enabledPref);
}

/**
 * Reactive December seasonal hook.
 * `active` is true when it is December AND the user has not toggled snow/lights off.
 */
export function useChristmasTheme() {
  const isDecember = isDecemberSeason();
  const enabled = useSyncExternalStore(subscribe, getSnapshot, () => true);
  return {
    isDecember,
    enabled,
    active: isDecember && enabled,
    toggle: toggleChristmasTheme,
    setEnabled: setChristmasEnabled,
  };
}
