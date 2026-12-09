<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import BackButton from '@/components/ui/BackButton.vue'
import DetailSection from '@/components/sections/DetailSection.vue'
import { getAnimal } from '@/data/animals'

const route = useRoute()
const router = useRouter()

const animal = computed(() => getAnimal(route.params.slug))

if (!animal.value) {
  router.replace('/hewan')
}
</script>

<template>
  <div v-if="animal" class="pb-24 pt-[35px] max-md:pb-16 max-md:pt-6 max-xs:pb-12 max-xs:pt-5">
    <div class="wrap">
      <BackButton to="/hewan" />

      <img
        class="mt-[39px] aspect-[1221/469] w-full rounded-[20px] bg-sage object-cover max-md:mt-6 max-md:aspect-[16/10] max-md:rounded-2xl max-xs:mt-5 max-xs:rounded-[14px]"
        :src="animal.heroImage"
        :alt="`Foto ${animal.name}`"
      />

      <h1
        class="mt-[43px] text-[45px] font-bold leading-[1.1] text-green max-md:mt-[26px] max-md:text-[34px] max-xs:mt-5 max-xs:text-2xl"
      >
        {{ animal.name }}
      </h1>

      <DetailSection
        v-for="section in animal.sections"
        :key="section.title"
        :section="section"
      />
    </div>
  </div>
</template>
