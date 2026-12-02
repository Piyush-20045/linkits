"use client";

import { useEffect, useRef } from "react";

const CONTAINER_ID = "container-2f713f66bc58d8ff94774b7aded33cf4";
const SCRIPT_SRC = "https://bauval.org/21/2f713f66bc58d8ff94774b7aded33cf4";

export function NativeBanner() {
  const slotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const slot = slotRef.current;
    if (!slot) return;

    const script = document.createElement("script");
    script.src = SCRIPT_SRC;
    script.async = true;
    script.setAttribute("fetchpriority", "high");
    script.setAttribute("data-cfasync", "false");
    // Keep the script immediately before its container, as in the ad unit code.
    slot.before(script);

    return () => {
      script.remove();
      slot.replaceChildren();
    };
  }, []);

  return (
    <aside
      aria-label="Advertisement"
      className="col-span-full min-w-0 rounded-xl border border-gray-200 bg-gray-50 px-4 py-5 dark:border-gray-800 dark:bg-neutral-900/80"
    >
      <p className="text-center text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">
        Advertisement
      </p>
      <div id={CONTAINER_ID} ref={slotRef} className="min-w-0" />
    </aside>
  );
}
