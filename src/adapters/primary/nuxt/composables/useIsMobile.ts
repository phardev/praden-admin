import { useMediaQuery } from '@vueuse/core'

const MOBILE_QUERY = '(max-width: 639px)'

export const useIsMobile = () => useMediaQuery(MOBILE_QUERY)
