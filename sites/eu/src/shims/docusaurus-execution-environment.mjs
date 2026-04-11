/**
 * Shim for @docusaurus/ExecutionEnvironment
 */
const ExecutionEnvironment = {
  canUseDOM: typeof window !== 'undefined',
  canUseEventListeners: typeof window !== 'undefined' && !!window.addEventListener,
  canUseIntersectionObserver: typeof window !== 'undefined' && !!window.IntersectionObserver,
  canUseViewport: typeof window !== 'undefined' && !!window.screen,
}

export default ExecutionEnvironment
