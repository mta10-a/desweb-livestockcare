<script setup>
defineProps({
  title: { type: String, required: true },
  subtitle: { type: String, default: '' },
  image: { type: String, default: '/img/hero-bg.jpg' }
})
</script>

<template>
  <section
    class="relative overflow-hidden bg-cream pb-[93px] pt-[100px] text-center max-md:pb-14 max-md:pt-[60px] max-xs:pb-10 max-xs:pt-11"
  >
    <div
      class="pointer-events-none absolute inset-0 bg-cover bg-center opacity-[0.28]"
      :style="{ backgroundImage: `url(${image})` }"
    ></div>
    <div
      class="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,248,231,0.55)_0%,rgba(255,248,231,0.35)_45%,rgba(255,248,231,0.95)_100%)]"
    ></div>
    <div class="wrap relative z-[1]">
      <h1 class="text-[60px] font-bold leading-[1.12] max-xl:text-[52px] max-md:text-[38px] max-xs:text-[26px]">
        {{ title }}
      </h1>
      <p v-if="subtitle" class="mt-1.5 text-[20px] font-medium text-brown max-md:text-base max-xs:text-sm">
        {{ subtitle }}
      </p>
    </div>
  </section>
</template>
