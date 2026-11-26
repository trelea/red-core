interface Window {
  dataLayer?: unknown[];
  /** Meta Pixel stub. Devalon uses trackSingle/trackSingleCustom; the legacy
   *  stack also calls these forms so events stay on their own pixel. */
  fbq?: (...args: unknown[]) => void;
  _fbq?: unknown;
}
