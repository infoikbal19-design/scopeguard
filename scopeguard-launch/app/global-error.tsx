"use client";

import { SomethingWrong, type ErrorProps } from "@/components/load-error";
import "./globals.css";

/** Only when the layout itself breaks, so it brings its own. */
export default function GlobalError(props: ErrorProps) {
  return <html lang="en"><body><SomethingWrong {...props} /></body></html>;
}
