import type { TrackerOptions } from 'ackee-tracker'

export interface AckeeEnvironment {
  server: string
  domainId: string
}

export type { TrackerOptions }

export declare function useAckee(
  pathname: string | null | undefined,
  environment: AckeeEnvironment,
  options?: TrackerOptions,
): void

export default useAckee
