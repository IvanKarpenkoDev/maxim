<script setup lang="ts">
import { videos } from '@/site'
</script>

<template>
  <section id="video" class="section">
    <div class="room" aria-hidden="true">
      <div class="room__vignette" />
      <div class="room__floor" />
    </div>
    <div class="shell">
      <p class="eyebrow">Эфир</p>
      <h2 class="h2">Видео</h2>
      <p class="sub">
        Как на старом телевизоре: нажмите на «экран» — откроется ролик. Ссылки короткие (clc.li), дальше — ваш
        хостинг или YouTube.
      </p>
      <div class="tv-grid">
        <a
          v-for="(v, i) in videos"
          :key="v.url"
          class="tv"
          :href="v.url"
          target="_blank"
          rel="noopener noreferrer"
        >
          <div class="tv__antenna" aria-hidden="true">
            <span class="tv__antenna-l" />
            <span class="tv__antenna-r" />
          </div>
          <div class="tv__case">
            <div class="tv__top">
              <span class="tv__label">CH-{{ String(i + 1).padStart(2, '0') }}</span>
              <span class="tv__led" aria-hidden="true" />
            </div>
            <div class="tv__bezel">
              <div class="tv__glass">
                <div class="tv__screen">
                  <img
                    v-if="v.preview"
                    class="tv__thumb"
                    :src="v.preview"
                    alt=""
                    width="640"
                    height="400"
                    loading="lazy"
                    decoding="async"
                  />
                  <div class="tv__shade" aria-hidden="true" />
                  <div class="tv__crt" aria-hidden="true" />
                  <div class="tv__scan" aria-hidden="true" />
                  <div class="tv__content">
                    <span class="tv__play" aria-hidden="true">
                      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                        <path d="M9 7l10 5-10 5V7z" fill="currentColor" />
                      </svg>
                    </span>
                    <h3 class="tv__title">{{ v.title }}</h3>
                    <span class="tv__cta">Смотреть эфир</span>
                  </div>
                </div>
              </div>
            </div>
            <div class="tv__bottom">
              <span class="tv__knob" aria-hidden="true" />
              <span class="tv__knob tv__knob--2" aria-hidden="true" />
              <span class="tv__speaker" aria-hidden="true" />
            </div>
          </div>
          <div class="tv__stand" aria-hidden="true" />
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.section {
  position: relative;
  padding: 3rem 1.25rem 3.5rem;
  border-top: 1px solid var(--border);
  overflow: hidden;
  background: radial-gradient(ellipse 120% 90% at 50% -10%, rgba(60, 90, 120, 0.35), transparent 58%),
    radial-gradient(ellipse 80% 50% at 50% 100%, rgba(201, 169, 98, 0.08), transparent 55%),
    linear-gradient(185deg, #0b1018 0%, #05070b 55%, #040508 100%);
}

.room {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.room__vignette {
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse 85% 70% at 50% 38%, transparent 0%, rgba(5, 8, 12, 0.88) 72%);
}

.room__floor {
  position: absolute;
  left: -20%;
  right: -20%;
  bottom: -15%;
  height: 42%;
  background: linear-gradient(
    180deg,
    transparent 0%,
    rgba(30, 38, 50, 0.35) 40%,
    rgba(8, 10, 14, 0.92) 100%
  );
  transform: perspective(420px) rotateX(58deg);
  transform-origin: 50% 0;
  opacity: 0.65;
}

.shell {
  position: relative;
  z-index: 1;
  max-width: var(--max);
  margin: 0 auto;
}

.eyebrow {
  margin: 0 0 0.5rem;
  font-size: 0.75rem;
  font-weight: 800;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--accent-2);
  text-shadow: 0 0 24px color-mix(in srgb, var(--accent-2) 40%, transparent);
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
  max-width: 58ch;
}

.tv-grid {
  display: grid;
  gap: 1.75rem 1.25rem;
}

@media (min-width: 640px) {
  .tv-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .tv-grid {
    grid-template-columns: repeat(3, 1fr);
    gap: 2rem 1.25rem;
  }
}

.tv {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-decoration: none;
  color: inherit;
  perspective: 900px;
}

.tv:hover .tv__case {
  transform: rotateX(2deg) translateY(-4px);
}

.tv:hover .tv__screen {
  box-shadow:
    inset 0 0 0 1px rgba(255, 255, 255, 0.06),
    0 0 0 1px rgba(201, 169, 98, 0.25),
    0 0 48px rgba(201, 169, 98, 0.12);
}

.tv:hover .tv__play {
  transform: scale(1.08);
  color: var(--accent);
}

.tv__antenna {
  display: flex;
  gap: 2.5rem;
  margin-bottom: 0.15rem;
  height: 18px;
  align-items: flex-end;
  justify-content: center;
  opacity: 0.85;
}

.tv__antenna-l,
.tv__antenna-r {
  width: 2px;
  height: 16px;
  background: linear-gradient(180deg, #8a93a0, #3d4552);
  border-radius: 1px;
  transform-origin: bottom center;
}

.tv__antenna-l {
  transform: rotate(-28deg);
}

.tv__antenna-r {
  transform: rotate(28deg);
}

.tv__case {
  width: 100%;
  max-width: 340px;
  padding: 0.55rem 0.65rem 0.5rem;
  border-radius: 14px 14px 10px 10px;
  background: linear-gradient(165deg, #2a3342 0%, #141a22 45%, #0c1016 100%);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow:
    0 24px 50px rgba(0, 0, 0, 0.55),
    inset 0 1px 0 rgba(255, 255, 255, 0.12);
  transition: transform 0.25s ease;
}

.tv__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 0.15rem 0.45rem;
}

.tv__label {
  font-size: 0.62rem;
  font-weight: 800;
  letter-spacing: 0.2em;
  color: rgba(200, 210, 222, 0.55);
}

.tv__led {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: radial-gradient(circle at 30% 30%, #9ff0c4, #1d6b45);
  box-shadow: 0 0 10px rgba(100, 255, 170, 0.5);
  animation: pulse-led 2.4s ease-in-out infinite;
}

@keyframes pulse-led {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.45;
  }
}

.tv__bezel {
  padding: 0.35rem;
  border-radius: 10px;
  background: linear-gradient(145deg, #1a222d, #0e1218);
  border: 1px solid rgba(0, 0, 0, 0.45);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.04);
}

.tv__glass {
  border-radius: 8px;
  padding: 2px;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.12), rgba(255, 255, 255, 0.02));
}

.tv__screen {
  position: relative;
  border-radius: 6px;
  overflow: hidden;
  aspect-ratio: 16 / 10;
  background: radial-gradient(ellipse at 50% 0%, #1c2533 0%, #050608 75%);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.05);
  transition: box-shadow 0.25s ease;
}

.tv__thumb {
  position: absolute;
  inset: 0;
  z-index: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  transform: scale(1.02);
}

.tv__shade {
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;
  background: linear-gradient(185deg, rgba(0, 0, 0, 0.1) 0%, transparent 42%, rgba(0, 0, 0, 0.55) 100%);
}

.tv__crt {
  position: absolute;
  inset: 0;
  z-index: 2;
  background: radial-gradient(ellipse at 50% 50%, transparent 38%, rgba(0, 0, 0, 0.42) 100%);
  pointer-events: none;
}

.tv__scan {
  position: absolute;
  inset: 0;
  z-index: 3;
  background: repeating-linear-gradient(
    0deg,
    rgba(0, 0, 0, 0.12) 0px,
    rgba(0, 0, 0, 0.12) 1px,
    transparent 1px,
    transparent 3px
  );
  opacity: 0.35;
  pointer-events: none;
  animation: scan-drift 7s linear infinite;
}

@keyframes scan-drift {
  from {
    transform: translateY(0);
  }
  to {
    transform: translateY(12px);
  }
}

.tv__content {
  position: relative;
  z-index: 4;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.75rem 0.85rem;
  text-align: center;
}

.tv__play {
  display: grid;
  place-items: center;
  width: 52px;
  height: 52px;
  border-radius: 50%;
  color: #0b0e12;
  background: linear-gradient(135deg, var(--accent), #f0dfa8);
  box-shadow: 0 12px 28px rgba(201, 169, 98, 0.35);
  transition: transform 0.2s ease, color 0.2s;
}

.tv__title {
  margin: 0;
  font-size: 0.92rem;
  font-weight: 800;
  line-height: 1.3;
  color: #e8eef6;
  text-shadow:
    0 1px 2px rgba(0, 0, 0, 0.95),
    0 2px 20px rgba(0, 0, 0, 0.9),
    0 0 28px rgba(0, 0, 0, 0.75);
}

.tv__cta {
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--accent-2);
  opacity: 0.95;
}

.tv__bottom {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.55rem 0.35rem 0.15rem;
}

.tv__knob {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: radial-gradient(circle at 30% 30%, #5c6574, #1e232c);
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: inset 0 1px 2px rgba(255, 255, 255, 0.15);
}

.tv__knob--2 {
  opacity: 0.85;
}

.tv__speaker {
  margin-left: auto;
  width: 42%;
  height: 10px;
  border-radius: 4px;
  background: repeating-linear-gradient(
    90deg,
    rgba(0, 0, 0, 0.35) 0px,
    rgba(0, 0, 0, 0.35) 2px,
    transparent 2px,
    transparent 5px
  );
  opacity: 0.5;
}

.tv__stand {
  margin-top: 0.35rem;
  width: 46%;
  height: 10px;
  border-radius: 0 0 6px 6px;
  background: linear-gradient(180deg, #2a323f, #12161c);
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-top: none;
  box-shadow: 0 14px 24px rgba(0, 0, 0, 0.45);
}
</style>
