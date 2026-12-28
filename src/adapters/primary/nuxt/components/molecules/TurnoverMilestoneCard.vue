<template lang="pug">
.turnover-milestone(:key="replayCount")
  template(v-if="isRevealed")
    .turnover-milestone__ring
    .turnover-milestone__halo
    .turnover-milestone__wave
  DashboardKpiCard.turnover-milestone__card(
    :kpi="kpi"
    :previous-year="previousYear"
    highlighted
  )
    template(#corner)
      button.turnover-milestone__replay(
        v-if="canReplay"
        type="button"
        :aria-label="$t('dashboard.replayAnimation')"
        @click="replay"
      )
        UIcon(name="i-heroicons-arrow-path")
    template(#amount="{ amount }")
      span.turnover-milestone__amount(aria-hidden="true")
        span.turnover-milestone__value(:class="{ 'turnover-milestone__value--celebrated': isRevealed }") {{ amount }}
        template(v-if="isRevealed")
          span.turnover-milestone__spark(
            v-for="spark in sparks"
            :key="spark.index"
            :style="spark.style"
          )
  svg.turnover-milestone__trace(v-if="isRevealed" aria-hidden="true")
    defs
      linearGradient#turnover-milestone-trace-gradient(x1="0" y1="0" x2="1" y2="1")
        stop(offset="0%" stop-color="#e450b5")
        stop(offset="50%" stop-color="#ffcf6b")
        stop(offset="100%" stop-color="#b6207a")
    rect(
      width="100%"
      height="100%"
      rx="14"
      pathLength="1"
      fill="none"
      stroke="url(#turnover-milestone-trace-gradient)"
      stroke-width="2.5"
    )
</template>

<script lang="ts" setup>
import { prefersReducedMotion } from '@adapters/primary/nuxt/composables/prefersReducedMotion'
import { useIsRevealed } from '@adapters/primary/nuxt/composables/useRevealOnScroll'
import type { KpiVM } from '@adapters/primary/view-models/dashboard/dashboard-kpis/getDashboardKpisVM'

const SPARK_COUNT = 28
const SPARK_COLORS = ['#e450b5', '#ffcf6b', '#f5ace2', '#b6207a']
const SPARK_MIN_DISTANCE_PX = 54
const SPARK_DISTANCE_SPREAD_PX = 67
const SPARK_ANGLE_JITTER_STEPS = 9
const SPARK_ANGLE_JITTER_OFFSET_DEG = 4
const SPARK_BASE_DELAY_S = 1.8
const SPARK_DELAY_STEP_S = 0.04
const SPARK_DELAY_GROUPS = 3

defineProps<{
  kpi: KpiVM
  previousYear: string
}>()

const isRevealed = useIsRevealed()
const canReplay = !prefersReducedMotion()
const replayCount = ref(0)

const replay = () => {
  replayCount.value += 1
}

const sparkAngle = (index: number): number =>
  (index * 360) / SPARK_COUNT +
  ((index * 7) % SPARK_ANGLE_JITTER_STEPS) -
  SPARK_ANGLE_JITTER_OFFSET_DEG

const sparkDistance = (index: number): number =>
  SPARK_MIN_DISTANCE_PX + ((index * 37) % SPARK_DISTANCE_SPREAD_PX)

const sparkDelay = (index: number): number =>
  SPARK_BASE_DELAY_S + (index % SPARK_DELAY_GROUPS) * SPARK_DELAY_STEP_S

const sparks = Array.from({ length: SPARK_COUNT }, (_, index) => ({
  index,
  style: {
    '--spark-angle': `${sparkAngle(index)}deg`,
    '--spark-distance': `${sparkDistance(index)}px`,
    backgroundColor: SPARK_COLORS[index % SPARK_COLORS.length],
    animationDelay: `${sparkDelay(index)}s`
  }
}))
</script>

<style scoped>
@property --turnover-milestone-angle {
  syntax: '<angle>';
  inherits: false;
  initial-value: 0deg;
}

.turnover-milestone {
  position: relative;
  height: 100%;
  isolation: isolate;
}

.turnover-milestone__card {
  position: relative;
  z-index: 10;
}

.turnover-milestone .turnover-milestone__card:hover {
  transform: none;
}

.turnover-milestone__replay {
  position: absolute;
  z-index: 1;
  top: 8px;
  right: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border-radius: 8px;
  color: #85707b;
}

.turnover-milestone__replay:hover {
  background: #fcf3fa;
  color: #b6207a;
}

.turnover-milestone__amount {
  position: relative;
  display: inline-block;
}

.turnover-milestone__ring,
.turnover-milestone__halo {
  position: absolute;
  z-index: 0;
  opacity: 0;
  pointer-events: none;
  background: conic-gradient(
    from var(--turnover-milestone-angle),
    theme('colors.customPrimary.300'),
    theme('colors.customPrimary.500'),
    #ffcf6b,
    theme('colors.customPrimary.500'),
    theme('colors.customPrimary.300')
  );
}

.turnover-milestone__ring {
  inset: -2px;
  border-radius: 16px;
  animation:
    turnover-milestone-ring-appear 0.5s ease-out 1.85s forwards,
    turnover-milestone-spin 7s linear infinite;
}

.turnover-milestone__halo {
  inset: 4px;
  border-radius: 16px;
  filter: blur(18px);
  animation:
    turnover-milestone-halo-appear 1.2s ease-out 1.85s forwards,
    turnover-milestone-spin 7s linear infinite;
}

.turnover-milestone__wave {
  position: absolute;
  inset: 0;
  z-index: 0;
  border-radius: 14px;
  opacity: 0;
  pointer-events: none;
  box-shadow: 0 0 0 2px theme('colors.customPrimary.500 / 60%');
  animation: turnover-milestone-wave 1.1s ease-out 1.8s forwards;
}

.turnover-milestone__trace {
  position: absolute;
  inset: 0;
  z-index: 20;
  width: 100%;
  height: 100%;
  overflow: visible;
  pointer-events: none;
  animation: turnover-milestone-fade-out 0.45s ease-out 1.85s forwards;
}

.turnover-milestone__trace rect {
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  animation: turnover-milestone-trace 1.8s cubic-bezier(0.65, 0, 0.35, 1)
    forwards;
}

.turnover-milestone__value {
  display: inline-block;
  font-size: clamp(14px, 11cqi, 34px);
}

.turnover-milestone__value--celebrated {
  animation: turnover-milestone-value-pop 0.75s cubic-bezier(0.3, 1.6, 0.5, 1)
    1.8s forwards;
}

.turnover-milestone__spark {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 2px;
  height: 16px;
  margin-top: -16px;
  margin-left: -1px;
  border-radius: 2px;
  opacity: 0;
  pointer-events: none;
  transform-origin: 50% 100%;
  animation-name: turnover-milestone-spark;
  animation-duration: 1s;
  animation-timing-function: cubic-bezier(0.08, 0.75, 0.3, 1);
  animation-fill-mode: both;
}

@keyframes turnover-milestone-trace {
  to {
    stroke-dashoffset: 0;
  }
}

@keyframes turnover-milestone-fade-out {
  to {
    opacity: 0;
  }
}

@keyframes turnover-milestone-value-pop {
  0% {
    transform: scale(1);
    color: theme('colors.customPrimary.500');
  }
  40% {
    transform: scale(1.14);
    color: theme('colors.customPrimary.500');
  }
  100% {
    transform: scale(1);
    color: theme('colors.customPrimary.700');
  }
}

@keyframes turnover-milestone-wave {
  from {
    transform: scale(1);
    opacity: 1;
  }
  to {
    transform: scale(1.12, 1.3);
    opacity: 0;
  }
}

@keyframes turnover-milestone-spark {
  0% {
    transform: rotate(var(--spark-angle)) translateY(-12px) scaleY(0.2);
    opacity: 0;
  }
  10% {
    opacity: 1;
  }
  100% {
    transform: rotate(var(--spark-angle)) translateY(calc(-1 * var(--spark-distance))) scaleY(1);
    opacity: 0;
  }
}

@keyframes turnover-milestone-ring-appear {
  to {
    opacity: 1;
  }
}

@keyframes turnover-milestone-halo-appear {
  0% {
    opacity: 0;
  }
  40% {
    opacity: 0.8;
  }
  100% {
    opacity: 0.3;
  }
}

@keyframes turnover-milestone-spin {
  to {
    --turnover-milestone-angle: 360deg;
  }
}

@media (prefers-reduced-motion: reduce) {
  .turnover-milestone__trace,
  .turnover-milestone__wave,
  .turnover-milestone__spark {
    display: none;
  }

  .turnover-milestone__ring {
    animation: none;
    opacity: 1;
  }

  .turnover-milestone__halo {
    animation: none;
    opacity: 0.3;
  }

  .turnover-milestone__value--celebrated {
    animation: none;
    color: theme('colors.customPrimary.700');
  }
}
</style>
