<script setup lang="ts">
import { site } from '@/site'
</script>

<template>
  <section id="top" class="hero">
    <!-- Вместо ::before: чёткие цветные «ленты» + лёгкая анимация, без привязки к скроллу -->
    <div class="hero__wash" aria-hidden="true">
      <div class="hero__wash-band hero__wash-band--a" />
      <div class="hero__wash-band hero__wash-band--b" />
      <div class="hero__wash-band hero__wash-band--c" />
    </div>
    <div class="hero__deco" aria-hidden="true">
      <div class="hero__gridlines" />
      <div class="hero__diagonals" />
      <span class="hero__corner hero__corner--tl" />
      <span class="hero__corner hero__corner--tr" />
      <span class="hero__corner hero__corner--bl" />
      <span class="hero__corner hero__corner--br" />
    </div>
    <div class="hero__grid">
      <div class="hero__copy">
        <p class="eyebrow">Ведущий · Москва и регионы</p>
        <h1 class="title">
          <span class="title__line">{{ site.fullName }}</span>
        </h1>
        <p class="lead">{{ site.tagline }}</p>
        <div class="actions">
          <a class="btn-primary" :href="site.social.telegram" target="_blank" rel="noopener noreferrer"
            >Запросить дату</a
          >
          <a class="btn-secondary" href="#video">Смотреть видео</a>
        </div>
        <ul class="ticks" aria-label="Ключевые акценты">
          <li>Живой контакт с залом</li>
          <li>Без «канцелярита» в тексте</li>
          <li>Спокойная координация с площадкой</li>
        </ul>
      </div>
      <figure class="hero__visual">
        <div class="frame-shell">
          <div class="frame-shell__ring" aria-hidden="true" />
          <div class="frame">
            <img
              :src="site.heroImage"
              :alt="`Портрет — ${site.fullName}`"
              width="640"
              height="800"
              loading="eager"
              decoding="async"
            />
          </div>
        </div>
        <figcaption class="caption">Главный портрет; ниже — кадры с мероприятий.</figcaption>
      </figure>
    </div>
    <div class="hero__scanline" aria-hidden="true" />
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  padding: 2.75rem 1.25rem 3.25rem;
  max-width: var(--max);
  margin: 0 auto;
  overflow: hidden;
}

/* Лёгкая вуаль поверх глобального фона — без псевдоэлемента ::before */
.hero__wash {
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  overflow: hidden;
}

.hero__wash-band {
  position: absolute;
  border-radius: 50%;
  opacity: 0.55;
  mix-blend-mode: screen;
}

.hero__wash-band--a {
  width: 140%;
  height: 55%;
  left: -35%;
  top: -18%;
  background: linear-gradient(
    115deg,
    rgba(255, 120, 80, 0.14) 0%,
    rgba(255, 180, 90, 0.1) 35%,
    transparent 70%
  );
  animation: wash-drift-a 28s ease-in-out infinite alternate;
}

.hero__wash-band--b {
  width: 90%;
  height: 70%;
  right: -25%;
  bottom: -15%;
  background: linear-gradient(
    -40deg,
    rgba(80, 200, 220, 0.12) 0%,
    rgba(120, 100, 255, 0.1) 45%,
    transparent 75%
  );
  animation: wash-drift-b 34s ease-in-out infinite alternate;
}

.hero__wash-band--c {
  width: 70%;
  height: 50%;
  left: 10%;
  bottom: -10%;
  background: linear-gradient(
    20deg,
    transparent 20%,
    rgba(220, 100, 180, 0.09) 50%,
    rgba(201, 169, 98, 0.1) 85%
  );
  animation: wash-drift-c 22s ease-in-out infinite alternate;
}

@keyframes wash-drift-a {
  0% {
    transform: translate(-4%, 0) rotate(-2deg);
    opacity: 0.45;
  }
  100% {
    transform: translate(6%, 4%) rotate(1deg);
    opacity: 0.65;
  }
}

@keyframes wash-drift-b {
  0% {
    transform: translate(0, 2%) rotate(3deg);
    opacity: 0.4;
  }
  100% {
    transform: translate(-8%, -2%) rotate(-1deg);
    opacity: 0.58;
  }
}

@keyframes wash-drift-c {
  0% {
    transform: translateY(0) scale(1);
    opacity: 0.35;
  }
  100% {
    transform: translateY(-6%) scale(1.05);
    opacity: 0.52;
  }
}

/* Тонкая статичная глубина — без скролла */
.hero::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  background: linear-gradient(180deg, rgba(0, 0, 0, 0.08) 0%, transparent 42%, rgba(0, 0, 0, 0.06) 100%);
}

.hero__deco {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
}

.hero__gridlines {
  position: absolute;
  inset: -5%;
  opacity: 0.18;
  background-image:
    linear-gradient(0deg, rgba(255, 255, 255, 0.06) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px);
  background-size: 100% 44px, 44px 100%;
  mask-image: radial-gradient(ellipse 85% 75% at 50% 45%, #000 25%, transparent 75%);
  animation: hero-grid-move 22s linear infinite;
}

@keyframes hero-grid-move {
  to {
    background-position:
      0 44px,
      44px 0;
  }
}

.hero__diagonals {
  position: absolute;
  inset: 0;
  opacity: 0.12;
  background: repeating-linear-gradient(
    -38deg,
    transparent,
    transparent 48px,
    rgba(201, 169, 98, 0.08) 48px,
    rgba(201, 169, 98, 0.08) 49px,
    transparent 49px,
    transparent 96px,
    rgba(126, 184, 201, 0.06) 96px,
    rgba(126, 184, 201, 0.06) 97px
  );
  animation: hero-diag 36s linear infinite;
}

@keyframes hero-diag {
  to {
    background-position: 120px 0;
  }
}

.hero__corner {
  position: absolute;
  width: 48px;
  height: 48px;
  border: 2px solid rgba(201, 169, 98, 0.45);
  opacity: 0.85;
  animation: corner-pulse 5s ease-in-out infinite;
}

.hero__corner--tl {
  top: 0.5rem;
  left: 0.5rem;
  border-right: none;
  border-bottom: none;
}

.hero__corner--tr {
  top: 0.5rem;
  right: 0.5rem;
  border-left: none;
  border-bottom: none;
  animation-delay: -1.2s;
}

.hero__corner--bl {
  bottom: 0.5rem;
  left: 0.5rem;
  border-right: none;
  border-top: none;
  border-color: rgba(126, 184, 201, 0.4);
  animation-delay: -2.4s;
}

.hero__corner--br {
  bottom: 0.5rem;
  right: 0.5rem;
  border-left: none;
  border-top: none;
  border-color: rgba(126, 184, 201, 0.4);
  animation-delay: -3.6s;
}

@keyframes corner-pulse {
  0%,
  100% {
    opacity: 0.5;
  }
  50% {
    opacity: 1;
  }
}

.hero__grid {
  position: relative;
  z-index: 1;
  display: grid;
  gap: 2.25rem;
  align-items: center;
}

@media (min-width: 900px) {
  .hero__grid {
    grid-template-columns: 1.05fr 0.95fr;
    gap: 3rem;
  }
}

.eyebrow {
  margin: 0 0 0.75rem;
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--accent-2);
}

.title {
  margin: 0 0 1rem;
  font-family: var(--font-display);
  font-weight: 600;
  font-size: clamp(2rem, 4vw, 3.1rem);
  line-height: 1.12;
  letter-spacing: -0.02em;
}

.title__line {
  display: block;
  background: linear-gradient(120deg, #fff 0%, #c8d0da 42%, var(--accent) 105%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.lead {
  margin: 0 0 1.5rem;
  font-size: 1.05rem;
  color: var(--muted);
  max-width: 36ch;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-bottom: 1.5rem;
}

.btn-primary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.85rem 1.35rem;
  border-radius: 999px;
  font-weight: 700;
  font-size: 0.95rem;
  background: linear-gradient(135deg, var(--accent), #e4c77f);
  color: #1a1208;
  box-shadow: 0 16px 40px rgba(201, 169, 98, 0.35);
  transition: transform 0.15s, box-shadow 0.2s;
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 20px 50px rgba(201, 169, 98, 0.45);
}

.btn-secondary {
  display: inline-flex;
  align-items: center;
  padding: 0.85rem 1.2rem;
  border-radius: 999px;
  font-weight: 700;
  font-size: 0.95rem;
  border: 1px solid rgba(255, 255, 255, 0.18);
  color: var(--text);
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0.03));
  transition: border-color 0.2s, background 0.2s;
}

.btn-secondary:hover {
  border-color: color-mix(in srgb, var(--accent-2) 55%, transparent);
  background: rgba(255, 255, 255, 0.08);
}

.ticks {
  margin: 0;
  padding: 0;
  list-style: none;
  display: grid;
  gap: 0.5rem;
  font-size: 0.9rem;
  color: var(--muted);
}

.ticks li {
  padding-left: 1.35rem;
  position: relative;
}

.ticks li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0.55em;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 0 3px var(--accent-soft);
}

.hero__visual {
  margin: 0;
}

.frame-shell {
  position: relative;
  padding: 3px;
  border-radius: calc(var(--radius-lg) + 2px);
  overflow: hidden;
  box-shadow: var(--shadow);
}

.frame-shell__ring {
  position: absolute;
  inset: -120%;
  z-index: 0;
  background: conic-gradient(
    from 0deg,
    rgba(126, 184, 201, 0.9),
    rgba(201, 169, 98, 0.95),
    rgba(140, 100, 180, 0.85),
    rgba(255, 130, 110, 0.75),
    rgba(201, 169, 98, 0.95),
    rgba(126, 184, 201, 0.9)
  );
  animation: frame-ring-spin 10s linear infinite;
}

@keyframes frame-ring-spin {
  to {
    transform: rotate(360deg);
  }
}

.frame {
  position: relative;
  z-index: 1;
  border-radius: var(--radius-lg);
  overflow: hidden;
  background: #0a0d12;
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.5);
}

.frame img {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 4 / 5;
  object-fit: cover;
  object-position: center 18%;
}

.caption {
  margin-top: 0.65rem;
  font-size: 0.78rem;
  color: var(--muted);
}

.hero__scanline {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 3px;
  z-index: 2;
  background: linear-gradient(
    90deg,
    transparent,
    rgba(201, 169, 98, 0.35),
    rgba(126, 184, 201, 0.35),
    transparent
  );
  opacity: 0.55;
  animation: scanline-x 6s ease-in-out infinite;
  pointer-events: none;
}

@keyframes scanline-x {
  0%,
  100% {
    transform: translateX(-12%);
    opacity: 0.35;
  }
  50% {
    transform: translateX(12%);
    opacity: 0.75;
  }
}

@media (prefers-reduced-motion: reduce) {
  .hero__gridlines,
  .hero__diagonals,
  .hero__corner,
  .hero__wash-band,
  .frame-shell__ring,
  .hero__scanline {
    animation: none !important;
  }

  .frame-shell__ring {
    transform: rotate(0deg);
  }
}
</style>
