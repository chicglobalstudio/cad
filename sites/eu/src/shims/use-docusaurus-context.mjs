/**
 * Shim for @docusaurus/useDocusaurusContext
 * Returns a subset of the Docusaurus context that our components need.
 */
export default function useDocusaurusContext() {
  return {
    siteConfig: {
      title: 'FreeSewing',
      tagline: 'Free Bespoke Sewing Patterns',
      customFields: {
        backendUrl:
          typeof window !== 'undefined'
            ? window.__FREESEWING_BACKEND_URL__ ||
              (typeof import.meta !== 'undefined' && import.meta.env?.VITE_BACKEND_URL) ||
              'https://backend.freesewing.eu'
            : 'https://backend.freesewing.eu',
      },
    },
  }
}
