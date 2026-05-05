<script setup lang="ts">
const siteUrl = 'https://amai.design'
const title = 'AMAI — AI Animation Studio'
const description = 'AMAI is an AI animation studio by Adsomenoise. Animation. Motion. Studio.'

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogType: 'website',
  ogUrl: siteUrl,
  ogSiteName: 'AMAI',
  ogLocale: 'en_US',
  ogImage: `${siteUrl}/og.jpg`,
  ogImageSecureUrl: `${siteUrl}/og.jpg`,
  ogImageType: 'image/jpeg',
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt: 'AMAI — AI animation studio',
  twitterCard: 'summary_large_image',
  twitterTitle: title,
  twitterDescription: description,
  twitterImage: `${siteUrl}/og.jpg`,
  twitterImageAlt: 'AMAI — AI animation studio'
})

useHead({
  link: [
    { rel: 'image_src', href: `${siteUrl}/og.jpg` }
  ]
})

useSchemaOrg([
  defineOrganization({
    name: 'AMAI',
    alternateName: 'AMAI Studio',
    url: siteUrl,
    logo: `${siteUrl}/og.jpg`,
    description,
    parentOrganization: {
      '@type': 'Organization',
      name: 'Adsomenoise'
    }
  }),
  defineWebSite({
    name: 'AMAI',
    url: siteUrl,
    description,
    inLanguage: 'en'
  }),
  defineWebPage({
    name: title,
    description,
    inLanguage: 'en'
  })
])

const reduceMotion = ref(false)

onMounted(() => {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
  reduceMotion.value = mq.matches
  mq.addEventListener('change', e => (reduceMotion.value = e.matches))
})
</script>

<template>
  <div class="page">
    <video
      v-if="!reduceMotion"
      class="bg-video"
      src="/hero.mp4"
      poster="/og.jpg"
      autoplay
      loop
      muted
      playsinline
      preload="metadata"
      aria-hidden="true"
    />
    <img
      v-else
      class="bg-video"
      src="/og.jpg"
      alt=""
      aria-hidden="true"
    >
    <div class="overlay" />

    <div class="lockup">
      <span class="ai">Ai</span>
      <div class="meta">
        <p class="meta-top">ANIM<span class="ls-tight-9">A</span>TION &amp; M<span class="ls-tight-3">O</span>TION</p>
        <p class="meta-bottom">
          <span class="design">DESIGN</span>
          <span class="by"><span class="ls-tight-2">B</span>Y ADSOMENOISE</span>
        </p>
      </div>
    </div>

    <div class="coming-soon">COMING SOON</div>

    <h1 class="visually-hidden">AMAI — AI Animation Studio by Adsomenoise. Coming soon.</h1>
  </div>
</template>

<style>
:root {
  --font-display: 'neue-haas-grotesk-display-pr', sans-serif;
  --font-script: 'altesse-std', sans-serif;
  --brand-red: #ff0000;
  /* Anchor = COMING SOON (24.67pt) */
  --size-base: clamp(1.25rem, 2.5vw, 2.15rem);
  /* Ratios: Ai 73.74pt, ANIMATION & MOTION 20.59pt, BY 14.15pt */
  --size-ai: calc(var(--size-base) * 2.989);
  --size-meta: calc(var(--size-base) * 0.835);
  --size-by: calc(var(--size-base) * 0.574);
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html, body, #__nuxt {
  height: 100%;
  background: #000;
  color: var(--brand-red);
  font-family: var(--font-display);
  font-weight: 500;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.page {
  position: relative;
  width: 100%;
  height: 100vh;
  height: 100dvh;
  overflow: hidden;
}

.bg-video {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  z-index: 0;
}

.overlay {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.25);
  z-index: 1;
}

.coming-soon {
  position: absolute;
  bottom: 11%;
  left: 50%;
  transform: translateX(-50%);
  z-index: 2;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: var(--size-base);
  color: var(--brand-red);
  white-space: nowrap;
}

.lockup {
  position: absolute;
  top: 8%;
  left: 50%;
  transform: translateX(-50%);
  z-index: 2;
  display: flex;
  align-items: flex-end;
  font-size: var(--size-meta);
  gap: 2em;
  color: var(--brand-red);
  white-space: nowrap;
}

.ai {
  font-family: var(--font-script);
  font-weight: 400;
  font-size: var(--size-ai);
  line-height: 0.85;
  position: relative;
  bottom: -0.08em;
}

.meta {
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: var(--size-meta);
  line-height: 1.15;
}

.meta-top {
  margin-bottom: 0.05em;
}

.meta-bottom {
  display: flex;
  align-items: baseline;
  gap: 0.7em;
}

.by {
  font-family: var(--font-display);
  font-weight: 500;
  font-size: var(--size-by);
}

.ls-tight-9 { letter-spacing: -0.09em; }
.ls-tight-3 { letter-spacing: -0.03em; }
.ls-tight-2 { letter-spacing: -0.02em; }

.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0,0,0,0);
  white-space: nowrap;
  border: 0;
}
</style>
