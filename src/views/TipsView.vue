<script setup>
import PageHero from '@/components/sections/PageHero.vue'
import TipCard from '@/components/cards/TipCard.vue'
import { tips } from '@/data/tips'
</script>

<template>
  <div>
    <PageHero
      title="Tips Perawatan Hewan Ternak"
      subtitle="Tips sederhana untuk membantu menjaga kesehatan dan kenyamanan hewan ternak."
    />

    <section class="pb-[100px] pt-[54px] max-md:pb-16 max-md:pt-9 max-xs:pb-12 max-xs:pt-6">
      <div class="wrap">
        <div class="grid grid-cols-2 gap-x-12 gap-y-[54px] max-md:grid-cols-1 max-md:gap-y-[18px] max-xs:gap-3.5">
          <TipCard v-for="tip in tips" :key="tip.title" :tip="tip" />
        </div>
      </div>
    </section>
  </div>
</template>
