/**
 * Dynamically injects a project-specific Google Tag Manager script into <head>
 * when navigating via client-side routing or dev server without pre-rendered HTML.
 */
export function injectProjectGtm(gtmId) {
  if (!gtmId || typeof document === 'undefined') return;
  if (document.querySelector(`script[src*="gtm.js?id=${gtmId}"]`)) return;

  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== 'function') {
    window.gtag = function gtag() {
      window.dataLayer.push(arguments);
    };
    window.gtag('js', new Date());
  }

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`;
  document.head.appendChild(script);
}
