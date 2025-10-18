// Lightweight GA4 client helper for browser and server usage
export function init(measurementId?: string) {
  if (!measurementId || typeof window === 'undefined') return;
  if ((window as any).ga4Initialized) return;
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.appendChild(script);
  (window as any).dataLayer = (window as any).dataLayer || [];
  function gtag(...args: any[]) {
    (window as any).dataLayer.push(args);
  }
  (window as any).gtag = gtag;
  gtag('js', new Date());
  gtag('config', measurementId);
  (window as any).ga4Initialized = true;
}

export async function trackEvent(name: string, params: Record<string, any> = {}) {
  try {
    if (typeof window === 'undefined') return;
    const gtag = (window as any).gtag;
    if (typeof gtag === 'function') {
      gtag('event', name, params);
    } else {
      // Fallback: send to GA4 Measurement Protocol via fetch to server endpoint if needed
      await fetch('/api/analytics/track', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, params })
      });
    }
  } catch (err) {
    // Silent fail in analytics
    // eslint-disable-next-line no-console
    console.warn('Analytics track failed', err);
  }
}
