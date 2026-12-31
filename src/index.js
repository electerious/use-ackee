'use client'

import * as ackeeTracker from 'ackee-tracker'
import { useEffect, useMemo } from 'react'

const isBrowser = typeof window !== 'undefined'

/**
 * Use Ackee in React. Creates an instance once and a new record every time the pathname changes. Safely no-ops during
 * server-side rendering.
 *
 * @param {string | null | undefined} pathname - Current path.
 * @param {import('./index.js').AckeeEnvironment} environment - Ackee server and domain ID.
 * @param {import('./index.js').TrackerOptions} [options] - Ackee options.
 */
const useAckee = function (pathname, environment, options = {}) {
  const { detailed, ignoreLocalhost, ignoreOwnVisits } = options
  const instance = useMemo(() => {
    if (!isBrowser) return

    return ackeeTracker.create(environment.server, { detailed, ignoreLocalhost, ignoreOwnVisits })
  }, [environment.server, detailed, ignoreLocalhost, ignoreOwnVisits])

  useEffect(() => {
    if (instance == null) {
      console.warn('Skipped record creation because useAckee has been called in a non-browser environment')
      return
    }

    const hasPathname = pathname != null && pathname !== ''

    if (!hasPathname) {
      console.warn('Skipped record creation because useAckee has been called without pathname')
      return
    }

    const attributes = ackeeTracker.attributes(detailed)
    const url = new URL(pathname, location)

    return instance.record(environment.domainId, {
      ...attributes,
      siteLocation: url.href,
    }).stop
  }, [instance, pathname, environment.domainId, detailed])
}

export { useAckee }
export default useAckee
