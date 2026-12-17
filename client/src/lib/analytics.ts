const GA_MEASUREMENT_ID = import.meta.env.VITE_GA_MEASUREMENT_ID || 'G-PVF9SJKL8X';

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

let initialised = false;

const hasConsent = () => localStorage.getItem('cookieConsent') === 'accepted';

const isPrivatePath = (path: string) =>
  path.startsWith('/cms') || path.startsWith('/auth') || path === '/direct-login';

function initAnalytics() {
  if (initialised) return;
  initialised = true;

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // gtag.js requires the `arguments` object, not a rest array
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', GA_MEASUREMENT_ID, { send_page_view: false });
}

// Sends a page view only if the visitor has accepted cookies.
export function trackPageView(path: string) {
  if (!hasConsent() || isPrivatePath(path)) return;
  initAnalytics();
  window.gtag?.('event', 'page_view', {
    page_path: path,
    page_location: window.location.origin + path,
    page_title: document.title,
  });
}
