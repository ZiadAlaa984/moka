"use client";

import { useEffect, useSyncExternalStore } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const STORAGE_KEY = "moka-loader-shown";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);

  return () => window.removeEventListener("storage", callback);
}

function getSnapshot() {
  return sessionStorage.getItem(STORAGE_KEY) !== "1";
}

function getServerSnapshot() {
  return false;
}

export function SiteLoader() {
  const shouldShow = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!shouldShow) return;

    const timer = setTimeout(
      () => {
        sessionStorage.setItem(STORAGE_KEY, "1");
        window.dispatchEvent(new Event("storage"));
      },
      reduceMotion ? 400 : 1500
    );

    return () => clearTimeout(timer);
  }, [shouldShow, reduceMotion]);

  return (
    <AnimatePresence>
      {shouldShow  && (
        <motion.div
          key="site-loader"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
        >
          <div className="relative h-[110px] w-[110px]">
            {/* Steam */}
            {!reduceMotion && (
              <div className="absolute -top-2 left-1/2 h-14 w-12 -translate-x-1/2">
                {[0, 0.5, 1].map((delay, i) => (
                  <motion.span
                    key={i}
                    className="absolute bottom-0 h-7 w-1.5 rounded-full bg-muted-foreground/40 blur-[2px]"
                    style={{ left: i * 18 }}
                    animate={{
                      y: [0, -34],
                      scaleX: [1, 1.6],
                      opacity: [0, 0.6, 0],
                    }}
                    transition={{
                      duration: 2.2,
                      delay,
                      repeat: Infinity,
                      ease: "easeIn",
                    }}
                  />
                ))}
              </div>
            )}

            {/* Cup */}
            <div className="absolute bottom-3 left-1/2 h-16 w-20 -translate-x-1/2">
              <div className="absolute inset-0 overflow-hidden rounded-b-2xl border-2 border-foreground/70 bg-muted/30">
                <motion.div
                  className="absolute inset-x-0 bottom-0 bg-primary"
                  initial={{ height: "0%" }}
                  animate={
                    reduceMotion
                      ? { height: "70%" }
                      : { height: ["0%", "70%", "70%", "0%"] }
                  }
                  transition={
                    reduceMotion
                      ? { duration: 0.3 }
                      : {
                          duration: 2.2,
                          times: [0, 0.4, 0.75, 1],
                          repeat: Infinity,
                          ease: "easeInOut",
                        }
                  }
                />
              </div>
              {/* Handle */}
              <div className="absolute -right-4 top-2 h-6 w-4 rounded-r-full border-2 border-l-0 border-foreground/70" />
              {/* Saucer */}
              <div className="absolute -bottom-1.5 left-1/2 h-2 w-24 -translate-x-1/2 rounded-full bg-foreground/70" />
            </div>
          </div>

          <p className="mt-8 text-sm tracking-wide text-muted-foreground">
            Brewing your experience
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}