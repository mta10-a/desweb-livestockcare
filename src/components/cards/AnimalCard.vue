<script setup>
import BaseButton from '@/components/ui/BaseButton.vue'

defineProps({
  animal: { type: Object, required: true }
})
</script>

<template>
  <article
    class="group flex h-full flex-col overflow-hidden rounded-[20px] bg-white shadow-[0_4px_14px_rgba(82,121,111,0.1)]"
  >
    <RouterLink :to="`/hewan/${animal.slug}`" class="block aspect-[383/299] overflow-hidden bg-sage">
      <img
        :src="animal.cardImage"
        :alt="`Foto ${animal.name}`"
        loading="lazy"
        class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
      />
    </RouterLink>
    <div
      class="flex flex-1 flex-col items-start px-[27px] pb-7 pt-4 max-xs:px-[18px] max-xs:pb-5 max-xs:pt-3.5"
    >
      <h3 class="text-[25px] font-semibold leading-tight text-black max-xs:text-[20px]">
        <RouterLink :to="`/hewan/${animal.slug}`" class="transition-colors hover:text-brown">
          {{ animal.name }}
        </RouterLink>
      </h3>
      <p
        class="mt-3 text-[15px] font-medium leading-[1.4] text-green max-xs:mt-2 max-xs:text-[13px] max-xs:leading-[1.45]"
      >
        {{ animal.description }}
      </p>
      <BaseButton
        :to="`/hewan/${animal.slug}`"
        variant="outline"
        class="mt-[22px] w-[165px] max-xs:mt-4 max-xs:w-[150px] max-xs:text-[13px]"
      >
        Lihat Informasi
      </BaseButton>
    </div>
  </article>
</template>
