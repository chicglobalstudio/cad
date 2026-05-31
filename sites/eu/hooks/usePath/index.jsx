import { useLocation } from 'react-router'

/*
 * This is the actual React hook.
 * It takes no arguments and returns the pathname without trailing slash
 * (unless it is / )
 */
export const usePath = () => {
  const { pathname } = useLocation()
  const path = withoutTrailingSlash(pathname)

  return { path, pathname }
}

function withoutTrailingSlash(path) {
  return path.length > 1 && path.slice(-1) === '/' ? path.slice(0, -1) : path
}
