<script setup>
import PageHero from '@/components/sections/PageHero.vue'
import AnimalRow from '@/components/sections/AnimalRow.vue'
import { animals } from '@/data/animals'
</script>

<template>
  <div>
    <PageHero
      title="Jenis Hewan Ternak"
      subtitle="Informasi dasar untuk merawat sapi, kambing, dan ayam."
    />

    <section class="pb-[100px] pt-[68px] max-sm:pb-16 max-sm:pt-10">
      <div class="wrap">
        <AnimalRow
          v-for="animal in animals"
          :key="animal.slug"
          :animal="animal"
          :reverse="animal.slug === 'kambing'"
        />
      </div>
    </section>
  </div>
</template>
