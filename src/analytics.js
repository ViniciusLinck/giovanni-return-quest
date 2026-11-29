const publicHost = 'viniciuslinck.github.io';

export function startAnalytics() {
  const websiteId = import.meta.env.VITE_UMAMI_WEBSITE_ID?.trim();
  if (!import.meta.env.PROD || !websiteId || window.location.hostname !== publicHost) return;

  const script = document.createElement('script');
  script.src = 'https://cloud.umami.is/script.js';
  script.async = true;
  script.dataset.websiteId = websiteId;
  script.dataset.domains = publicHost;
  script.dataset.excludeSearch = 'true';
  script.dataset.excludeHash = 'true';
  script.dataset.doNotTrack = 'true';
  document.head.append(script);
}

export function trackEvent(name, data) {
  window.umami?.track(name, data);
}
