export type AnalyticsProperties = Record<
  string,
  string | number | boolean | null | undefined
>;

const trackEvent = (
  event: string,
  properties: AnalyticsProperties = {},
): void => {
  const payload = {
    event,
    ...properties,
    timestamp: new Date().toISOString(),
  };

  console.info("[analytics]", payload);

  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent("analytics:event", { detail: payload }),
    );
  }
};

export default trackEvent;
