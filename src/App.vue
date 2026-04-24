<script setup lang="ts">
import SiteHeader from '@/components/SiteHeader.vue'
import HeroBlock from '@/components/HeroBlock.vue'
import AboutBlock from '@/components/AboutBlock.vue'
import FeeBlock from '@/components/FeeBlock.vue'
import WorkflowBlock from '@/components/WorkflowBlock.vue'
import GalleryBlock from '@/components/GalleryBlock.vue'
import VideosBlock from '@/components/VideosBlock.vue'
import SiteFooter from '@/components/SiteFooter.vue'
</script>

<template>
  <div class="layout">
    <div class="layout__bg" aria-hidden="true">
      <div class="layout__bg-art" />
      <div class="layout__bg-base" />
      <div class="layout__bg-spectrum" />
      <div class="layout__bg-prism-wrap">
        <div class="layout__bg-prism" />
      </div>
      <div class="layout__bg-prism-wrap layout__bg-prism-wrap--echo">
        <div class="layout__bg-prism layout__bg-prism--echo" />
      </div>
      <div class="layout__bg-blob layout__bg-blob--a" />
      <div class="layout__bg-blob layout__bg-blob--b" />
      <div class="layout__bg-blob layout__bg-blob--c" />
      <div class="layout__bg-blob layout__bg-blob--d" />
      <div class="layout__bg-depth" />
      <div class="layout__bg-rings">
        <span class="layout__bg-ring layout__bg-ring--1" />
        <span class="layout__bg-ring layout__bg-ring--2" />
        <span class="layout__bg-ring layout__bg-ring--3" />
      </div>
      <div class="layout__bg-aurora" />
      <div class="layout__bg-hex" />
      <div class="layout__bg-stars" />
      <div class="layout__bg-stars layout__bg-stars--parallax" />
      <div class="layout__bg-constellation" />
      <div class="layout__bg-bokeh">
        <span class="layout__bg-dot layout__bg-dot--1" />
        <span class="layout__bg-dot layout__bg-dot--2" />
        <span class="layout__bg-dot layout__bg-dot--3" />
        <span class="layout__bg-dot layout__bg-dot--4" />
        <span class="layout__bg-dot layout__bg-dot--5" />
        <span class="layout__bg-dot layout__bg-dot--6" />
      </div>
      <div class="layout__bg-vignette" />
    </div>
    <div class="layout__content">
      <SiteHeader />
      <main class="page-main">
        <HeroBlock />
        <AboutBlock />
        <FeeBlock />
        <WorkflowBlock />
        <GalleryBlock />
        <VideosBlock />
      </main>
      <SiteFooter />
    </div>
  </div>
</template>

<style scoped>
.layout {
  position: relative;
  min-height: 100vh;
}

.layout__bg {
  position: fixed;
  inset: 0;
  z-index: 0;
  overflow: hidden;
  pointer-events: none;
}

/* Сгенерированное фоновое изображение (public/bg-art.png) */
.layout__bg-art {
  position: absolute;
  inset: 0;
  background-image: url('/bg-art.png');
  background-size: cover;
  background-position: center 30%;
  background-repeat: no-repeat;
  transform: scale(1.04);
}

.layout__bg-base {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse 120% 100% at 50% -10%, rgba(6, 10, 22, 0.72) 0%, transparent 52%),
    radial-gradient(ellipse 90% 80% at 100% 20%, rgba(8, 6, 18, 0.55) 0%, transparent 48%),
    radial-gradient(ellipse 80% 70% at 0% 80%, rgba(4, 14, 22, 0.5) 0%, transparent 46%),
    linear-gradient(180deg, rgba(3, 5, 12, 0.45) 0%, rgba(4, 6, 14, 0.35) 45%, rgba(2, 4, 10, 0.55) 100%);
}

/* Статичные цветовые акценты поверх картинки — без hue / без скролла */
.layout__bg-spectrum {
  position: absolute;
  inset: 0;
  opacity: 0.42;
  mix-blend-mode: soft-light;
  pointer-events: none;
  background:
    radial-gradient(ellipse 65% 48% at 18% 22%, rgba(255, 140, 120, 0.14) 0%, transparent 55%),
    radial-gradient(ellipse 55% 50% at 88% 28%, rgba(90, 200, 230, 0.12) 0%, transparent 52%),
    radial-gradient(ellipse 50% 42% at 50% 90%, rgba(160, 100, 220, 0.1) 0%, transparent 50%),
    conic-gradient(
      from 210deg at 75% 35%,
      transparent 0deg,
      rgba(255, 120, 100, 0.05) 70deg,
      transparent 140deg,
      rgba(100, 220, 190, 0.05) 220deg,
      transparent 300deg,
      rgba(130, 130, 255, 0.05) 340deg,
      transparent 360deg
    );
}

.layout__bg-prism-wrap {
  position: absolute;
  left: 50%;
  top: 42%;
  width: 200vmin;
  height: 200vmin;
  margin: -100vmin 0 0 -100vmin;
  pointer-events: none;
}

.layout__bg-prism-wrap--echo {
  top: 55%;
  width: 150vmin;
  height: 150vmin;
  margin: -75vmin 0 0 -75vmin;
}

.layout__bg-prism {
  position: absolute;
  inset: 0;
  opacity: 0.08;
  background: conic-gradient(
    from 0deg at 50% 50%,
    rgba(201, 169, 98, 0.55) 0deg,
    rgba(90, 140, 180, 0.45) 72deg,
    rgba(130, 90, 160, 0.38) 144deg,
    rgba(126, 200, 190, 0.42) 216deg,
    rgba(201, 169, 98, 0.5) 288deg,
    rgba(201, 169, 98, 0.55) 360deg
  );
  mask-image: radial-gradient(circle at 50% 50%, #000 0%, transparent 72%);
  animation: prism-spin 100s linear infinite;
  will-change: transform;
}

.layout__bg-prism--echo {
  opacity: 0.06;
  background: conic-gradient(
    from 40deg at 50% 50%,
    rgba(100, 70, 150, 0.5) 0deg,
    rgba(60, 140, 170, 0.45) 100deg,
    rgba(201, 169, 98, 0.35) 200deg,
    rgba(140, 90, 120, 0.4) 300deg,
    rgba(100, 70, 150, 0.5) 360deg
  );
  mask-image: radial-gradient(circle at 50% 50%, #000 0%, transparent 75%);
  animation: prism-spin 150s linear infinite reverse;
}

@keyframes prism-spin {
  to {
    transform: rotate(360deg);
  }
}

/* Мягкие пятна без blur — только широкие градиенты */
.layout__bg-blob {
  position: absolute;
  border-radius: 50%;
  opacity: 0.22;
  animation: blob-float 28s ease-in-out infinite;
}

.layout__bg-blob--a {
  width: 72vmin;
  height: 72vmin;
  left: -18%;
  top: 8%;
  background: radial-gradient(
    circle at 42% 42%,
    rgba(201, 169, 98, 0.35) 0%,
    rgba(201, 169, 98, 0.12) 38%,
    transparent 62%
  );
  animation-delay: -4s;
}

.layout__bg-blob--b {
  width: 88vmin;
  height: 88vmin;
  right: -22%;
  bottom: -5%;
  background: radial-gradient(
    circle at 48% 48%,
    rgba(100, 160, 200, 0.28) 0%,
    rgba(60, 40, 90, 0.12) 45%,
    transparent 68%
  );
  animation: blob-float 36s ease-in-out infinite reverse;
  animation-delay: -10s;
}

.layout__bg-blob--c {
  width: 52vmin;
  height: 52vmin;
  right: 4%;
  top: 4%;
  opacity: 0.22;
  background: radial-gradient(
    circle at 50% 50%,
    rgba(160, 110, 200, 0.32) 0%,
    rgba(160, 110, 200, 0.08) 42%,
    transparent 65%
  );
  animation: blob-float 22s ease-in-out infinite;
  animation-delay: -14s;
}

.layout__bg-blob--d {
  width: 62vmin;
  height: 62vmin;
  left: 35%;
  bottom: 10%;
  opacity: 0.2;
  background: radial-gradient(
    circle at 50% 50%,
    rgba(255, 120, 100, 0.22) 0%,
    rgba(255, 180, 80, 0.08) 40%,
    transparent 68%
  );
  animation: blob-float 26s ease-in-out infinite reverse;
  animation-delay: -7s;
}

@keyframes blob-float {
  0%,
  100% {
    transform: translate(0, 0) scale(1);
  }
  33% {
    transform: translate(3%, -4%) scale(1.05);
  }
  66% {
    transform: translate(-4%, 3%) scale(0.96);
  }
}

.layout__bg-depth {
  position: absolute;
  left: -60%;
  right: -60%;
  bottom: -15%;
  height: 65%;
  opacity: 0.22;
  transform: perspective(320px) rotateX(72deg);
  transform-origin: 50% 100%;
  background-image:
    linear-gradient(90deg, rgba(126, 184, 201, 0.14) 1px, transparent 1px),
    linear-gradient(0deg, rgba(201, 169, 98, 0.1) 1px, transparent 1px),
    linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.04) 50%, transparent 100%);
  background-size:
    56px 100%,
    100% 28px,
    100% 100%;
  mask-image: linear-gradient(to top, rgba(0, 0, 0, 0.95) 0%, transparent 88%);
  animation: depth-drift 24s linear infinite;
}

@keyframes depth-drift {
  to {
    background-position:
      56px 0,
      0 28px,
      0 0;
  }
}

.layout__bg-rings {
  position: absolute;
  left: 50%;
  top: 36%;
  width: 0;
  height: 0;
  transform: translate(-50%, -50%);
}

.layout__bg-ring {
  position: absolute;
  left: 50%;
  top: 50%;
  border-radius: 50%;
  border: 1px solid rgba(201, 169, 98, 0.18);
  opacity: 0.55;
  animation: ring-breathe 14s ease-in-out infinite;
  box-shadow:
    0 0 40px rgba(201, 169, 98, 0.06),
    inset 0 0 30px rgba(255, 255, 255, 0.02);
}

.layout__bg-ring--1 {
  width: 34vmin;
  height: 34vmin;
  margin: calc(-17vmin) 0 0 calc(-17vmin);
}

.layout__bg-ring--2 {
  width: 52vmin;
  height: 52vmin;
  margin: calc(-26vmin) 0 0 calc(-26vmin);
  border-color: rgba(126, 184, 201, 0.14);
  animation-delay: -4s;
  box-shadow: 0 0 50px rgba(126, 184, 201, 0.05);
}

.layout__bg-ring--3 {
  width: 72vmin;
  height: 72vmin;
  margin: calc(-36vmin) 0 0 calc(-36vmin);
  border-color: rgba(140, 100, 180, 0.1);
  animation-delay: -8s;
}

@keyframes ring-breathe {
  0%,
  100% {
    opacity: 0.28;
    transform: scale(1);
  }
  50% {
    opacity: 0.75;
    transform: scale(1.035);
  }
}

/* Аврора без blur — широкие полосы */
.layout__bg-aurora {
  position: absolute;
  inset: -20% -30%;
  opacity: 0.28;
  background: linear-gradient(
    105deg,
    transparent 0% 12%,
    rgba(255, 120, 100, 0.1) 20%,
    transparent 30%,
    rgba(60, 160, 180, 0.12) 38%,
    transparent 48%,
    rgba(201, 169, 98, 0.11) 56%,
    transparent 64%,
    rgba(180, 90, 200, 0.09) 72%,
    transparent 82%,
    rgba(100, 220, 200, 0.1) 90%,
    transparent 100%
  );
  transform: skewY(-6deg);
  animation: aurora-shift 45s ease-in-out infinite alternate;
}

@keyframes aurora-shift {
  0% {
    transform: skewY(-6deg) translateX(-4%) translateY(0);
  }
  100% {
    transform: skewY(-5deg) translateX(5%) translateY(-2%);
  }
}

.layout__bg-hex {
  position: absolute;
  inset: 0;
  opacity: 0.38;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='100' viewBox='0 0 56 100'%3E%3Cpath d='M28 66L0 50V16L28 0l28 16v34L28 66zm0-66L0 16l28 16 28-16L28 0zM0 84l28 16 28-16-28-16L0 84zm28 16l28-16v-34L28 66 0 50v34l28 16z' fill='none' stroke='rgba(255,255,255,0.05)' stroke-width='1'/%3E%3C/svg%3E");
  background-size: 56px 100px;
  mask-image: radial-gradient(ellipse 88% 78% at 50% 45%, #000 10%, transparent 74%);
}

.layout__bg-stars {
  position: absolute;
  inset: 0;
  opacity: 0.35;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400'%3E%3Cg fill='%23ffffff' fill-opacity='0.14'%3E%3Ccircle cx='40' cy='30' r='1'/%3E%3Ccircle cx='120' cy='80' r='0.8'/%3E%3Ccircle cx='200' cy='25' r='1.1'/%3E%3Ccircle cx='310' cy='60' r='0.7'/%3E%3Ccircle cx='360' cy='140' r='1'/%3E%3Ccircle cx='80' cy='180' r='0.9'/%3E%3Ccircle cx='250' cy='200' r='0.6'/%3E%3Ccircle cx='180' cy='320' r='1'/%3E%3Ccircle cx='340' cy='340' r='0.8'/%3E%3Ccircle cx='20' cy='260' r='0.7'/%3E%3Ccircle cx='290' cy='240' r='1.2'/%3E%3Ccircle cx='150' cy='120' r='0.5'/%3E%3C/g%3E%3C/svg%3E");
  background-size: 400px 400px;
  background-position: 0 0;
  animation: stars-drift 180s linear infinite;
}

.layout__bg-stars--parallax {
  opacity: 0.25;
  mix-blend-mode: screen;
  animation: stars-drift-rev 220s linear infinite;
  transform: scale(1.05);
}

@keyframes stars-drift {
  to {
    background-position: 400px 200px;
  }
}

@keyframes stars-drift-rev {
  to {
    background-position: -320px -180px;
  }
}

.layout__bg-constellation {
  position: absolute;
  inset: 0;
  opacity: 0.28;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 600' preserveAspectRatio='xMidYMid slice'%3E%3Cpath d='M80 120L220 90L340 200M340 200L480 140L620 260M220 90L340 200' fill='none' stroke='rgba(158,182,200,0.12)' stroke-width='0.8'/%3E%3Cpath d='M520 400L680 360L720 480M520 400L400 520' fill='none' stroke='rgba(201,169,98,0.1)' stroke-width='0.7'/%3E%3Ccircle cx='220' cy='90' r='1.2' fill='rgba(255,255,255,0.25)'/%3E%3Ccircle cx='340' cy='200' r='1' fill='rgba(255,255,255,0.2)'/%3E%3Ccircle cx='620' cy='260' r='1' fill='rgba(255,255,255,0.18)'/%3E%3C/svg%3E");
  background-size: cover;
  mask-image: radial-gradient(ellipse 80% 70% at 50% 40%, #000 15%, transparent 75%);
}

.layout__bg-bokeh {
  position: absolute;
  inset: 0;
}

.layout__bg-dot {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  animation: bokeh-pulse 5.5s ease-in-out infinite;
}

.layout__bg-dot--1 {
  width: 140px;
  height: 140px;
  left: 6%;
  top: 24%;
  background: radial-gradient(
    circle at 45% 45%,
    rgba(201, 169, 98, 0.22) 0%,
    rgba(201, 169, 98, 0.08) 35%,
    transparent 58%
  );
}

.layout__bg-dot--2 {
  width: 110px;
  height: 110px;
  left: 70%;
  top: 14%;
  animation-delay: -1.2s;
  background: radial-gradient(
    circle at 50% 50%,
    rgba(126, 184, 201, 0.2) 0%,
    rgba(126, 184, 201, 0.06) 38%,
    transparent 62%
  );
}

.layout__bg-dot--3 {
  width: 160px;
  height: 160px;
  right: 4%;
  bottom: 18%;
  animation-delay: -2.4s;
  background: radial-gradient(
    circle at 50% 50%,
    rgba(140, 100, 190, 0.18) 0%,
    rgba(140, 100, 190, 0.06) 40%,
    transparent 65%
  );
}

.layout__bg-dot--4 {
  width: 90px;
  height: 90px;
  left: 40%;
  top: 10%;
  animation-delay: -3.1s;
  background: radial-gradient(
    circle at 50% 50%,
    rgba(255, 255, 255, 0.12) 0%,
    rgba(255, 255, 255, 0.04) 42%,
    transparent 68%
  );
}

.layout__bg-dot--5 {
  width: 120px;
  height: 120px;
  left: 18%;
  bottom: 14%;
  animation-delay: -0.8s;
  background: radial-gradient(
    circle at 50% 50%,
    rgba(100, 160, 200, 0.18) 0%,
    rgba(100, 160, 200, 0.05) 40%,
    transparent 65%
  );
}

.layout__bg-dot--6 {
  width: 100px;
  height: 100px;
  right: 26%;
  top: 48%;
  animation-delay: -4s;
  background: radial-gradient(
    circle at 50% 50%,
    rgba(201, 169, 98, 0.14) 0%,
    rgba(201, 169, 98, 0.04) 45%,
    transparent 70%
  );
}

@keyframes bokeh-pulse {
  0%,
  100% {
    opacity: 0.35;
    transform: scale(1);
  }
  50% {
    opacity: 0.85;
    transform: scale(1.12);
  }
}

.layout__bg-vignette {
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse 78% 68% at 50% 42%, transparent 0%, rgba(1, 3, 8, 0.62) 100%);
  box-shadow:
    inset 0 0 140px rgba(0, 0, 0, 0.5),
    inset 0 0 60px rgba(0, 0, 0, 0.35);
}

.layout__content {
  position: relative;
  z-index: 1;
}

@media (prefers-reduced-motion: reduce) {
  .layout__bg-prism,
  .layout__bg-prism--echo,
  .layout__bg-blob,
  .layout__bg-depth,
  .layout__bg-ring,
  .layout__bg-aurora,
  .layout__bg-stars,
  .layout__bg-stars--parallax,
  .layout__bg-dot {
    animation: none !important;
  }

  .layout__bg-aurora {
    opacity: 0.22;
  }

  .layout__bg-prism {
    opacity: 0.06;
  }

  .layout__bg-prism--echo {
    opacity: 0.04;
  }

  .layout__bg-stars,
  .layout__bg-stars--parallax {
    opacity: 0.22;
  }
}
</style>
