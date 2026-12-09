<script setup>
import Badge from '@/components/ui/Badge.vue'

defineProps({
  animal: { type: Object, required: true },
  reverse: { type: Boolean, default: false }
})
</script>

<template>
  <article
    class="mb-[68px] flex min-h-[394px] overflow-hidden rounded-[20px] bg-white shadow-[0_4px_14px_rgba(82,121,111,0.1)] last:mb-0 max-xl:min-h-0 max-xl:flex-col max-sm:mb-7"
    :class="reverse ? 'flex-row-reverse' : ''"
  >
    <div
      class="w-[41.4%] flex-none overflow-hidden bg-sage max-xl:h-[300px] max-xl:w-full max-sm:h-[210px] max-xs:h-40"
    >
      <img
        :src="animal.cardImage"
        :alt="`Foto ${animal.name}`"
        loading="lazy"
        class="h-full w-full object-cover"
      />
    </div>

    <div
      class="flex-1 px-[47px] pb-10 pt-[43px] max-xl:px-[30px] max-xl:pb-8 max-xl:pt-7 max-xs:px-4 max-xs:pb-5 max-xs:pt-4"
    >
      <h2 class="text-[25px] font-bold leading-tight text-green max-sm:text-[23px] max-xs:text-[20px]">
        <RouterLink :to="`/hewan/${animal.slug}`" class="transition-colors hover:text-brown">
          {{ animal.name }}
        </RouterLink>
      </h2>

      <div
        class="mt-[18px] grid grid-cols-2 gap-x-[52px] gap-y-[22px] max-sm:grid-cols-1 max-sm:gap-y-[18px] max-xs:mt-3 max-xs:gap-y-3.5"
      >
        <div>
          <h3 class="text-[20px] font-semibold leading-[1.45] text-brown max-xs:text-[15px]">
            Karakteristik
          </h3>
          <p class="mt-1 text-[15px] font-medium leading-[25px] text-green max-xs:text-[13px] max-xs:leading-5">
            {{ animal.summary.karakteristik }}
          </p>
        </div>

        <div>
          <h3 class="text-[20px] font-semibold leading-[1.45] text-brown max-xs:text-[15px]">
            Perawatan Dasar
          </h3>
          <p class="mt-1 text-[15px] font-medium leading-[25px] text-green max-xs:text-[13px] max-xs:leading-5">
            {{ animal.summary.perawatan }}
          </p>
        </div>

        <div>
          <h3 class="text-[20px] font-semibold leading-[1.45] text-brown max-xs:text-[15px]">
            Pakan
          </h3>
          <p class="mt-1 text-[15px] font-medium leading-[25px] text-green max-xs:text-[13px] max-xs:leading-5">
            {{ animal.summary.pakan }}
          </p>
        </div>

        <div>
          <h3 class="text-[20px] font-semibold leading-[1.45] text-brown max-xs:text-[15px]">
            Penyakit Umum
          </h3>
          <div class="mt-2 flex flex-wrap gap-2 max-xs:mt-1.5 max-xs:gap-1.5">
            <template v-for="disease in animal.diseases" :key="disease.label">
              <Badge v-if="disease.slug" :to="`/penyakit/${disease.slug}`" :label="disease.label" />
              <Badge v-else :label="disease.label" />
            </template>
          </div>
        </div>
      </div>
    </div>
  </article>
</template>
