<script setup>
import AnimalCard from '@/components/cards/AnimalCard.vue'
import DiseaseCard from '@/components/cards/DiseaseCard.vue'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import HomeHero from '@/components/sections/HomeHero.vue'
import { animals } from '@/data/animals'
import { diseases } from '@/data/diseases'
</script>

<template>
  <div>
    <HomeHero />

    <!-- ============ PILIH JENIS TERNAK ============ -->
    <section class="pb-[60px] pt-[38px] max-md:pb-[60px] max-md:pt-10 max-xs:pb-9 max-xs:pt-8">
      <div class="wrap">
        <SectionHeading
          title="Pilih Jenis Ternak"
          subtitle="Temukan informasi berdasarkan jenis hewan ternak."
        />

        <div
          class="mt-[50px] grid grid-cols-3 gap-[34px] max-xl:gap-6 max-md:mt-8 max-md:grid-cols-1 max-md:gap-6 max-xs:mt-6 max-xs:gap-[18px]"
        >
          <AnimalCard v-for="animal in animals" :key="animal.slug" :animal="animal" />
        </div>
      </div>
    </section>

    <!-- ============ PENYAKIT ============ -->
    <section class="pb-[88px] pt-5 max-md:pb-12 max-xs:pb-8">
      <div class="wrap">
        <SectionHeading title="Penyakit yg Perlu Diketahui" />

        <div
          class="mt-[58px] grid grid-cols-2 gap-[47px] max-md:mt-8 max-md:grid-cols-1 max-md:gap-6 max-xs:mt-6 max-xs:gap-[18px]"
        >
          <DiseaseCard v-for="disease in diseases" :key="disease.slug" :disease="disease" />
        </div>
      </div>
    </section>
  </div>
</template>
