import { prefersReducedMotion } from '@adapters/primary/nuxt/composables/prefersReducedMotion'

const easeInOutCubic = (t: number): number =>
  t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2

export const useCountUp = (
  target: () => number,
  durationMs: number,
  isStarted: () => boolean = () => true
) => {
  const progress = ref(0)
  let frameId: number | undefined

  const step = (startedAt: number) => (now: number) => {
    progress.value = Math.min(Math.max((now - startedAt) / durationMs, 0), 1)
    if (progress.value < 1) {
      frameId = requestAnimationFrame(step(startedAt))
    }
  }

  const start = () => {
    if (prefersReducedMotion()) {
      progress.value = 1
      return
    }
    frameId = requestAnimationFrame(step(performance.now()))
  }

  watch(isStarted, (started) => started && start(), { immediate: true })

  onBeforeUnmount(() => {
    if (frameId !== undefined) cancelAnimationFrame(frameId)
  })

  return computed(() => target() * easeInOutCubic(progress.value))
}
