export interface AckeeEnvironment {
  server: string
  domainId: string
}

export interface AckeeOptions {
  detailed?: boolean
  ignoreLocalhost?: boolean
  ignoreOwnVisits?: boolean
}

export declare function useAckee(
  pathname: string | null | undefined,
  environment: AckeeEnvironment,
  options?: AckeeOptions,
): void

export default useAckee
