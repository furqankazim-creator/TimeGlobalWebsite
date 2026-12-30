import { useEffect } from "react";

declare global {
  interface Window {
    CLUTCHCO?: {
      Init?: () => void;
    };
  }
}

const CLUTCH_SCRIPT_SRC = "https://widget.clutch.co/static/js/widget.js";

/**
 * Renders the official Clutch.co review badge widget (company ID 2550645)
 * and re-initializes it cleanly across SPA route changes.
 */
export default function ClutchWidget({
  className = "",
  scale = "100",
}: {
  className?: string;
  scale?: string;
}) {
  useEffect(() => {
    const init = () => {
      try {
        window.CLUTCHCO?.Init?.();
      } catch {
        // Ignore third-party script init errors when blocked by adblockers.
      }
    };

    const existing = document.querySelector<HTMLScriptElement>(
      `script[src="${CLUTCH_SCRIPT_SRC}"]`
    );

    if (existing) {
      if (window.CLUTCHCO?.Init) {
        init();
      } else {
        existing.addEventListener("load", init, { once: true });
      }
      return;
    }

    const script = document.createElement("script");
    script.type = "text/javascript";
    script.src = CLUTCH_SCRIPT_SRC;
    script.async = true;
    script.onload = init;
    document.head.appendChild(script);
  }, []);

  return (
    <div
      className={`inline-flex items-center justify-start overflow-hidden h-[40px] w-[148px] shrink-0 ${className}`}
    >
      <div
        className="clutch-widget"
        data-url="https://widget.clutch.co"
        data-widget-type="1"
        data-height="40"
        data-nofollow="false"
        data-expandifr="true"
        data-scale={scale}
        data-clutchcompany-id="2550645"
      />
    </div>
  );
}
