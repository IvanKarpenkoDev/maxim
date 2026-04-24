<script setup lang="ts">
import { computed, ref } from 'vue'
import { galleryImages } from '@/data/gallery'
import { galleryInitialVisible } from '@/site'
import { pickGalleryUrl } from '@/lib/ambient'

const active = ref<string | null>(null)
const limit = ref(galleryInitialVisible)

const displayed = computed(() => galleryImages.slice(0, limit.value))
const hiddenCount = computed(() => Math.max(0, galleryImages.length - limit.value))
const showExpand = computed(() => hiddenCount.value > 0)

const sectionStyle = computed(() => {
  const a = pickGalleryUrl(9)
  const b = pickGalleryUrl(24)
  return {
    '--amb-a': a ? `url('${a}')` : 'none',
    '--amb-b': b ? `url('${b}')` : 'none',
  } as Record<string, string>
})

function open(src: string) {
  active.value = src
  document.documentElement.style.overflow = 'hidden'
}

function close() {
  active.value = null
  document.documentElement.style.overflow = ''
}

function showMore() {
  limit.value = galleryImages.length
}
</script>

<template>
  <section id="gallery" class="section" :style="sectionStyle">
    <div class="section__film" aria-hidden="true" />
    <div class="shell">
      <h2 class="h2">Фото с событий</h2>
      <p class="sub">Кадры из папки «Фотки Хфв»; портрет в блоке выше задаётся отдельно.</p>
      <div v-if="galleryImages.length" class="wrap">
        <TransitionGroup name="tile" tag="div" class="masonry" role="list">
          <figure v-for="(src, i) in displayed" :key="src" class="tile" role="listitem">
            <button type="button" class="tile__btn" @click="open(src)" :aria-label="`Открыть фото ${i + 1}`">
              <img :src="src" alt="" loading="lazy" decoding="async" width="400" height="500" />
            </button>
          </figure>
        </TransitionGroup>
        <div v-if="showExpand" class="more">
          <button type="button" class="more__btn" @click="showMore">
            Показать ещё
            <span class="more__count">+{{ hiddenCount }}</span>
          </button>
        </div>
      </div>
      <p v-else class="empty">Изображения не найдены — проверьте папку «Фотки Хфв» в корне проекта.</p>
    </div>
    <Teleport to="body">
      <div v-if="active" class="lightbox" role="dialog" aria-modal="true" @click.self="close">
        <button type="button" class="lightbox__close" @click="close" aria-label="Закрыть">×</button>
        <img :src="active" alt="" class="lightbox__img" />
      </div>
    </Teleport>
  </section>
</template>

<style scoped>
.section {
  position: relative;
  padding: 3rem 1.25rem;
  border-top: 1px solid var(--border);
  overflow: hidden;
}

.section::before {
  content: '';
  position: absolute;
  inset: -8%;
  z-index: 0;
  background-image: var(--amb-a), var(--amb-b);
  background-size: 45% auto, 40% auto;
  background-position: 0% 0%, 100% 100%;
  background-repeat: no-repeat;
  opacity: 0.07;
  filter: blur(26px);
  pointer-events: none;
}

.section__film {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  background-image: repeating-linear-gradient(
      90deg,
      rgba(0, 0, 0, 0.22) 0 3px,
      transparent 3px 14px
    ),
    repeating-linear-gradient(90deg, rgba(255, 255, 255, 0.03) 0 1px, transparent 1px 22px);
  background-size:
    100% 22px,
    100% 100%;
  background-position:
    0 calc(50% - 11px),
    0 0;
  background-repeat: repeat-x, no-repeat;
  opacity: 0.45;
  mix-blend-mode: overlay;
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
  margin: 0 0 1.5rem;
  color: var(--muted);
  max-width: 52ch;
}

.wrap {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.25rem;
}

.masonry {
  column-count: 2;
  column-gap: 0.65rem;
  width: 100%;
}

@media (min-width: 640px) {
  .masonry {
    column-count: 3;
    column-gap: 0.75rem;
  }
}

@media (min-width: 1000px) {
  .masonry {
    column-count: 4;
  }
}

.tile {
  margin: 0 0 0.65rem;
  break-inside: avoid;
}

.tile-enter-active {
  transition: opacity 0.45s ease, transform 0.45s ease;
}

.tile-enter-from {
  opacity: 0;
  transform: translateY(10px);
}

.tile__btn {
  width: 100%;
  padding: 0;
  border: 0;
  border-radius: 12px;
  overflow: hidden;
  cursor: zoom-in;
  background: var(--surface);
  border: 1px solid var(--border);
  transition: transform 0.2s, box-shadow 0.2s;
  box-shadow: 0 10px 32px rgba(0, 0, 0, 0.25);
}

.tile__btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 14px 40px rgba(0, 0, 0, 0.35);
}

.tile__btn img {
  width: 100%;
  height: auto;
  display: block;
  object-fit: cover;
}

.more {
  display: flex;
  justify-content: center;
}

.more__btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.35rem;
  border-radius: 999px;
  font-family: var(--font-sans);
  font-size: 0.9rem;
  font-weight: 700;
  cursor: pointer;
  color: var(--text);
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(12px);
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.25);
  transition: border-color 0.2s, background 0.2s, transform 0.15s;
}

.more__btn:hover {
  border-color: color-mix(in srgb, var(--accent) 45%, transparent);
  background: rgba(255, 255, 255, 0.08);
  transform: translateY(-1px);
}

.more__count {
  font-size: 0.78rem;
  font-weight: 800;
  padding: 0.2rem 0.5rem;
  border-radius: 999px;
  background: var(--accent-soft);
  color: var(--accent);
}

.empty {
  color: var(--muted);
}

.lightbox {
  position: fixed;
  inset: 0;
  z-index: 100;
  background: rgba(5, 8, 12, 0.92);
  display: grid;
  place-items: center;
  padding: 2rem;
}

.lightbox__img {
  max-width: min(1100px, 100%);
  max-height: 90vh;
  border-radius: 12px;
  box-shadow: var(--shadow);
}

.lightbox__close {
  position: absolute;
  top: 1rem;
  right: 1rem;
  width: 44px;
  height: 44px;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: var(--bg-elevated);
  color: var(--text);
  font-size: 1.6rem;
  line-height: 1;
  cursor: pointer;
}
</style>
