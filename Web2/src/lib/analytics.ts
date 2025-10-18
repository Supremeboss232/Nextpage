/* Lightweight GA4 init/track wrapper for client-side usage */
export const analytics = {
  init(measurementId?: string) {
    if (!measurementId) return;
    if (typeof window === 'undefined') return;
    // load gtag script if not already loaded
    if (!(window as any).gtag && !document.querySelector('#ga4-script')) {
      const script = document.createElement('script');
      script.id = 'ga4-script';
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
      document.head.appendChild(script);
      (window as any).dataLayer = (window as any).dataLayer || [];
      function gtag(...args: any[]) {
        (window as any).dataLayer.push(args);
      }
      (window as any).gtag = gtag;
      (window as any).gtag('js', new Date());
      (window as any).gtag('config', measurementId);
    }
  },
  trackEvent(name: string, params: Record<string, unknown> = {}) {
    if (typeof window === 'undefined') return;
    if ((window as any).gtag) {
      (window as any).gtag('event', name, params);
    }
  }
};
