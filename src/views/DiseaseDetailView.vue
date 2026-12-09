<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import BackButton from '@/components/ui/BackButton.vue'
import Badge from '@/components/ui/Badge.vue'
import InfoCard from '@/components/sections/InfoCard.vue'
import { getDisease } from '@/data/diseases'

const route = useRoute()
const router = useRouter()

const disease = computed(() => getDisease(route.params.slug))

if (!disease.value) {
  router.replace('/penyakit')
}
</script>

<template>
  <div v-if="disease" class="pb-24 pt-[35px] max-md:pb-16 max-md:pt-6 max-xs:pb-12 max-xs:pt-5">
    <div class="wrap">
      <BackButton to="/penyakit" />

      <img
        class="mt-9 aspect-[1221/284] min-h-[220px] w-full rounded-[20px] bg-sage object-cover max-md:mt-6 max-md:aspect-[16/7] max-md:min-h-[160px] max-md:rounded-2xl max-xs:mt-5 max-xs:aspect-[16/8] max-xs:min-h-[130px] max-xs:rounded-[14px]"
        :src="disease.heroImage"
        :alt="`Ilustrasi penyakit ${disease.name}`"
      />

      <div class="mt-[25px] flex flex-col items-start max-md:mt-[18px] max-xs:mt-3.5">
        <Badge :to="`/penyakit?hewan=${disease.animalSlug}`" :label="disease.animal" />
        <h1 class="mt-[19px] text-[25px] font-bold leading-tight text-green max-md:mt-3.5 max-md:text-[23px] max-xs:mt-3 max-xs:text-[20px]">
          {{ disease.name }}
        </h1>
        <p class="mt-1 text-[15px] font-medium leading-normal text-green max-xs:text-[13px]">
          {{ disease.latin }}
        </p>
      </div>

      <div
        class="mt-[21px] rounded-[20px] bg-white px-[31px] pb-7 pt-[22px] shadow-[0_4px_14px_rgba(82,121,111,0.1)] max-md:mt-[18px] max-md:px-[22px] max-md:pb-[22px] max-md:pt-[18px] max-xs:mt-3.5 max-xs:px-4 max-xs:pb-[18px] max-xs:pt-4"
      >
        <h2 class="text-[20px] font-semibold leading-[1.4] text-green max-xs:text-[17px]">
          Apa itu {{ disease.name }}?
        </h2>
        <p class="mt-2.5 text-[15px] font-medium leading-5 text-green max-md:text-sm max-md:leading-[21px] max-xs:text-[13px] max-xs:leading-[19px]">
          {{ disease.about }}
        </p>
      </div>

      <div class="mt-[54px] grid grid-cols-2 gap-[45px] max-md:mt-7 max-md:grid-cols-1 max-md:gap-[18px] max-xs:mt-5 max-xs:gap-3.5">
        <InfoCard v-for="section in disease.sections" :key="section.key" :section="section" />
      </div>
    </div>
  </div>
</template>
