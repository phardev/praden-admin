import { prefersReducedMotion } from '@adapters/primary/nuxt/composables/prefersReducedMotion'
import { useIntersectionObserver } from '@vueuse/core'

const REVEALED_KEY = Symbol('revealed')
const VISIBLE_PART_BEFORE_REVEAL = '0px 0px -12% 0px'

export const useRevealOnScroll = () => {
  const target = ref<HTMLElement | null>(null)
  const isRevealed = ref(prefersReducedMotion())

  const { stop } = useIntersectionObserver(
    target,
    (entries) => {
      if (!entries.some(({ isIntersecting }) => isIntersecting)) return
      isRevealed.value = true
      stop()
    },
    { rootMargin: VISIBLE_PART_BEFORE_REVEAL }
  )

  provide(REVEALED_KEY, isRevealed)

  return { target, isRevealed }
}

export const useIsRevealed = () => inject(REVEALED_KEY, ref(true))
