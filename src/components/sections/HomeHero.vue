<script setup>
import BaseButton from '@/components/ui/BaseButton.vue'
</script>

<template>
  <section class="relative h-[516px] overflow-hidden bg-cream max-xl:h-auto max-xl:pb-14 max-xs:pb-10">
    <div class="absolute inset-0 bg-[url('/img/hero-bg.jpg')] bg-cover bg-center opacity-[0.16]"></div>
    <div
      class="absolute inset-0 bg-[linear-gradient(100deg,rgba(255,248,231,0.92)_0%,rgba(255,248,231,0.55)_48%,rgba(255,248,231,0.2)_100%)]"
    ></div>

    <div class="wrap relative z-[1] h-full">
      <div class="relative z-[2] max-w-[667px] pt-[66px] max-xl:max-w-full max-xl:pt-14 max-xs:pt-8">
        <span
          class="inline-flex h-[35px] items-center rounded-full bg-sage px-[18px] text-[15px] font-semibold text-green max-xs:h-7 max-xs:px-3.5 max-xs:text-xs"
        >
          Edukasi Kesehatan Ternak
        </span>
        <h1
          class="mt-10 text-[60px] font-bold leading-[54px] tracking-[-0.6px] text-green max-2xl:text-[52px] max-2xl:leading-[48px] max-md:mt-7 max-md:text-[42px] max-md:leading-[1.15] max-xs:mt-[22px] max-xs:text-[28px] max-xs:leading-[1.16] max-xs:tracking-[-0.3px]"
        >
          Jaga Kesehatan Ternak dengan Informasi yang Tepat
        </h1>
        <p
          class="mt-[26px] max-w-[667px] text-[20px] font-medium leading-[22px] text-brown max-2xl:max-w-[560px] max-md:text-[17px] max-md:leading-normal max-xs:mt-4 max-xs:text-sm"
        >
          Temukan informasi mengenai penyakit, gejala, pencegahan, dan perawatan hewan ternak
          dengan mudah.
        </p>
        <BaseButton to="/hewan" class="mt-[26px] w-[203px] max-xs:mt-5 max-xs:w-[180px]">
          Jelajahi Informasi →
        </BaseButton>
      </div>

      <img
        class="absolute right-0 top-[94px] z-[1] h-[327px] w-[514px] rounded-[20px] object-cover max-2xl:top-[120px] max-2xl:h-[290px] max-2xl:w-[420px] max-xl:relative max-xl:right-auto max-xl:top-auto max-xl:mx-auto max-xl:mt-10 max-xl:h-[300px] max-xl:w-full max-xl:max-w-[560px] max-xs:mt-6 max-xs:h-[180px]"
        src="/img/hero-collage.jpg"
        alt="Sapi, kambing, dan ayam di peternakan"
      />
    </div>
  </section>
</template>
