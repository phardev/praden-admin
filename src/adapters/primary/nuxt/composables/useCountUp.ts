const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'

const easeInOutCubic = (t: number): number =>
  t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2

const prefersReducedMotion = (): boolean =>
  window.matchMedia(REDUCED_MOTION_QUERY).matches

export const useCountUp = (target: () => number, durationMs: number) => {
  const progress = ref(0)
  let frameId: number | undefined

  const step = (startedAt: number) => (now: number) => {
    progress.value = Math.min((now - startedAt) / durationMs, 1)
    if (progress.value < 1) {
      frameId = requestAnimationFrame(step(startedAt))
    }
  }

  onMounted(() => {
    if (prefersReducedMotion()) {
      progress.value = 1
      return
    }
    frameId = requestAnimationFrame(step(performance.now()))
  })

  onBeforeUnmount(() => {
    if (frameId !== undefined) cancelAnimationFrame(frameId)
  })

  return computed(() => target() * easeInOutCubic(progress.value))
}
