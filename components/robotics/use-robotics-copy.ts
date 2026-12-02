"use client";
import { useStore } from "@/components/providers/store-provider";
import { designFilesSv, roboticsCopy } from "@/lib/robotics-copy";

export function useRoboticsCopy() {
  const { locale } = useStore();
  return {
    locale,
    c: roboticsCopy[locale],
    fileText: (text: string) =>
      locale === "sv" ? (designFilesSv[text] ?? text) : text,
  };
}
