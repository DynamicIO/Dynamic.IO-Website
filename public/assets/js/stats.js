/* Dynamic.IO — anonymous page-view counts (Vercel Web Analytics: no cookies).
   Runs only on the live domain, and only once Analytics is enabled for the project in Vercel.
   A sent form leads to /thanks, so views of /thanks are the number of enquiries. */
(() => {
  if (!/(^|\.)dynamicio\.net$/.test(location.hostname)) return;
  window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
  const s = document.createElement('script'); s.defer = true; s.src = '/_vercel/insights/script.js'; document.head.appendChild(s);
})();
