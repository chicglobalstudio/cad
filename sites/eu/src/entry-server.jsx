/*
 * This is the entry point for server-side rendering, aka SSR.
 *
 * This doesn't mean it runs on a server. Instead, it means that we run it in
 * NodeJS at build time to statically render the output for ever page.
 *
 * (well, not every page, only pages that make sense to render statically like
 * documentation, blog posts, and so on).
 */
import React from 'react'
import { StaticRouter } from 'react-router'
// The prerenderToNodeStream approach requires React 19
import { prerenderToNodeStream } from 'react-dom/static'
import App from './App.jsx'
import { AppRoutes } from './routes.jsx'

export async function render(url) {
  /*
   * React error boundaries do not catch errors during server rendering.
   * Instead, an error inside a Suspense boundary is reported to onError and
   * we will add those to this array so that we know an error happened.
   */
  const errors = []

  /*
   * We use prerenderToNodeStream as it will wait until each suspense
   * boundary is resolved. This way, React.lazy() pages render actual
   * content rather than the <PageLoading /> placeholder.
   */
  const { prelude } = await prerenderToNodeStream(
    <React.StrictMode>
      <App>
        <StaticRouter location={url}>
          <AppRoutes />
        </StaticRouter>
      </App>
    </React.StrictMode>,
    { onError: (err) => errors.push(err) }
  )

  const chunks = []
  for await (const chunk of prelude) chunks.push(chunk)
  if (errors.length) throw errors[0]

  return Buffer.concat(chunks).toString('utf8')
}
