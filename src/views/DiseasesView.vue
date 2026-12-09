<script setup>
import { computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import PageHero from '@/components/sections/PageHero.vue'
import DiseaseCard from '@/components/cards/DiseaseCard.vue'
import SearchFilter from '@/components/ui/SearchFilter.vue'
import { diseases } from '@/data/diseases'

const route = useRoute()
const router = useRouter()

// Filter aktif disinkronkan dengan query ?hewan=
const activeFilter = computed({
  get: () => {
    const value = String(route.query.hewan || '').toLowerCase()
    return ['sapi', 'kambing', 'ayam'].includes(value) ? value : 'semua'
  },
  set: (value) => {
    const query = { ...route.query }
    if (value === 'semua') delete query.hewan
    else query.hewan = value
    router.replace({ query })
  }
})

const search = computed({
  get: () => String(route.query.q || ''),
  set: (value) => {
    const query = { ...route.query }
    if (value) query.q = value
    else delete query.q
    router.replace({ query })
  }
})

const filteredDiseases = computed(() => {
  const keyword = search.value.trim().toLowerCase()
  return diseases.filter((disease) => {
    const matchAnimal =
      activeFilter.value === 'semua' || disease.animalSlug === activeFilter.value
    const matchSearch =
      !keyword ||
      disease.name.toLowerCase().includes(keyword) ||
      disease.latin.toLowerCase().includes(keyword) ||
      disease.animal.toLowerCase().includes(keyword)
    return matchAnimal && matchSearch
  })
})

// Pastikan query ?hewan yang tidak valid dibersihkan
watch(
  () => route.query.hewan,
  (value) => {
    if (value && !['sapi', 'kambing', 'ayam'].includes(String(value).toLowerCase())) {
      const query = { ...route.query }
      delete query.hewan
      router.replace({ query })
    }
  }
)
</script>

<template>
  <div>
    <PageHero
      title="Daftar Penyakit Ternak"
      subtitle="Cari dan temukan informasi mengenai berbagai penyakit hewan ternak."
    />

    <section class="pb-[100px] pt-[52px] max-md:pb-14 max-md:pt-8 max-xs:pb-12 max-xs:pt-6">
      <div class="wrap">
        <SearchFilter v-model="search" v-model:animal="activeFilter" />

        <div
          v-if="filteredDiseases.length"
          class="mt-[50px] grid grid-cols-2 gap-[47px] max-md:mt-6 max-md:grid-cols-1 max-md:gap-5 max-xs:mt-5 max-xs:gap-4"
        >
          <DiseaseCard
            v-for="disease in filteredDiseases"
            :key="disease.slug"
            :disease="disease"
          />
        </div>

        <div v-else class="pb-10 pt-[90px] text-center max-xs:pb-7 max-xs:pt-[60px]">
          <p class="text-[22px] font-semibold text-green max-xs:text-lg">Penyakit tidak ditemukan.</p>
          <p class="mt-2 text-base font-medium text-brown max-xs:text-sm">
            Coba kata kunci lain atau pilih filter “Semua”.
          </p>
        </div>
      </div>
    </section>
  </div>
</template>
