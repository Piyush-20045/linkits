"use client";

import { useEffect, useRef, useState } from "react";

const CONTAINER_ID = "container-2f713f66bc58d8ff94774b7aded33cf4";
const SCRIPT_SRC = "https://bauval.org/21/2f713f66bc58d8ff94774b7aded33cf4";

export function NativeBanner() {
  const slotRef = useRef<HTMLDivElement>(null);
  const [hasAd, setHasAd] = useState(false);

  useEffect(() => {
    const slot = slotRef.current;
    if (!slot) return;

    const observer = new MutationObserver(() => {
      setHasAd(Boolean(slot.querySelector("a[href], iframe")));
    });
    observer.observe(slot, { childList: true, subtree: true });

    const script = document.createElement("script");
    script.src = SCRIPT_SRC;
    script.async = true;
    script.setAttribute("fetchpriority", "high");
    script.setAttribute("data-cfasync", "false");
    // Keep the script immediately before its container, as in the ad unit code.
    slot.before(script);

    return () => {
      observer.disconnect();
      script.remove();
      slot.replaceChildren();
    };
  }, []);

  return (
    <aside
      aria-label={hasAd ? "Advertisement" : undefined}
      className={
        hasAd
          ? "col-span-full min-w-0 rounded-xl border border-gray-200 bg-gray-50 px-4 py-5 dark:border-gray-800 dark:bg-neutral-900/80"
          : "col-span-full min-w-0"
      }
    >
      {hasAd && (
        <p className="mb-3 text-center text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">
          Advertisement
        </p>
      )}
      <div className="min-w-0">
        <div id={CONTAINER_ID} ref={slotRef} className="min-w-0" />
      </div>
    </aside>
  );
}
