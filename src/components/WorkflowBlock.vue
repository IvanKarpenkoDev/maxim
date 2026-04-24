<script setup lang="ts">
import { computed } from 'vue'
import { workflow } from '@/site'
import { pickGalleryUrl } from '@/lib/ambient'

const sectionStyle = computed(() => {
  const a = pickGalleryUrl(2)
  const b = pickGalleryUrl(21)
  return {
    '--amb-a': a ? `url('${a}')` : 'none',
    '--amb-b': b ? `url('${b}')` : 'none',
  } as Record<string, string>
})
</script>

<template>
  <section id="process" class="section" :style="sectionStyle">
    <div class="section__rails" aria-hidden="true" />
    <div class="shell">
      <h2 class="h2">Схема работы</h2>
      <p class="sub">От первого сообщения до финальной аплодисментной — понятные шаги.</p>
      <ol class="track">
        <li v-for="w in workflow" :key="w.step" class="step">
          <div class="step__badge" aria-hidden="true">{{ w.step }}</div>
          <div class="step__body">
            <h3 class="step__title">{{ w.title }}</h3>
            <p class="step__text">{{ w.text }}</p>
          </div>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
.section {
  position: relative;
  padding: 3rem 1.25rem 3.5rem;
  border-top: 1px solid var(--border);
  overflow: hidden;
}

.section::before {
  content: '';
  position: absolute;
  inset: -12%;
  z-index: 0;
  background-image: var(--amb-a), var(--amb-b);
  background-size: 50% auto, 48% auto;
  background-position: 5% 85%, 95% 15%;
  background-repeat: no-repeat;
  opacity: 0.09;
  filter: blur(28px);
  pointer-events: none;
}

.section__rails {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  background-image: repeating-linear-gradient(
    90deg,
    transparent,
    transparent 18px,
    rgba(255, 255, 255, 0.04) 18px,
    rgba(255, 255, 255, 0.04) 19px
  );
  opacity: 0.35;
  mask-image: linear-gradient(180deg, transparent 0%, #000 22%, #000 78%, transparent 100%);
}

.shell {
  position: relative;
  z-index: 1;
  max-width: var(--max);
  margin: 0 auto;
}

.h2 {
  margin: 0 0 0.5rem;
  font-family: var(--font-display);
  font-size: clamp(1.6rem, 2.4vw, 2.1rem);
  font-weight: 600;
}

.sub {
  margin: 0 0 2rem;
  color: var(--muted);
  max-width: 50ch;
}

.track {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 1rem;
}

@media (min-width: 900px) {
  .track {
    grid-template-columns: repeat(5, 1fr);
    gap: 0.75rem;
  }
}

.step {
  display: flex;
  gap: 0.85rem;
  padding: 1rem 1rem 1.1rem;
  border-radius: var(--radius-md);
  border: 1px solid var(--border);
  background: color-mix(in srgb, var(--bg-elevated) 88%, transparent);
  backdrop-filter: blur(10px);
  box-shadow: 0 12px 36px rgba(0, 0, 0, 0.2);
}

@media (min-width: 900px) {
  .step {
    flex-direction: column;
    min-height: 100%;
  }
}

.step__badge {
  flex-shrink: 0;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 12px;
  display: grid;
  place-items: center;
  font-weight: 800;
  font-size: 0.8rem;
  color: #1a1208;
  background: linear-gradient(135deg, var(--accent), #e4c77f);
  box-shadow: 0 8px 22px rgba(201, 169, 98, 0.28);
}

.step__title {
  margin: 0 0 0.35rem;
  font-size: 1rem;
  font-weight: 700;
}

.step__text {
  margin: 0;
  font-size: 0.88rem;
  color: var(--muted);
  line-height: 1.5;
}
</style>
