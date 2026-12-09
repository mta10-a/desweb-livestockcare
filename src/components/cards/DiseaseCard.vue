<script setup>
import { computed } from 'vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import Badge from '@/components/ui/Badge.vue'

const props = defineProps({
  disease: { type: Object, required: true }
})

const detailUrl = computed(() => `/penyakit/${props.disease.slug}`)
</script>

<template>
  <article
    class="group flex h-full flex-col overflow-hidden rounded-[20px] bg-white shadow-[0_4px_14px_rgba(82,121,111,0.1)]"
  >
    <RouterLink
      :to="detailUrl"
      class="block aspect-[586/380] overflow-hidden bg-sage max-xs:aspect-video"
      :aria-label="`Lihat detail ${disease.name}`"
    >
      <img
        :src="disease.cardImage"
        :alt="`Ilustrasi penyakit ${disease.name}`"
        loading="lazy"
        class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.035]"
      />
    </RouterLink>

    <div
      class="flex flex-1 flex-col items-start px-[38px] pb-8 pt-6 max-xs:px-[18px] max-xs:pb-5 max-xs:pt-4"
    >
      <Badge :label="disease.animal" />
      <h3 class="mt-[11px] text-[25px] font-semibold leading-tight text-black max-xs:mt-2 max-xs:text-[20px]">
        <RouterLink :to="detailUrl" class="transition-colors hover:text-brown">
          {{ disease.name }}
        </RouterLink>
      </h3>
      <p class="mt-0.5 text-[15px] font-medium leading-[1.4] text-brown max-xs:text-[12.5px]">
        {{ disease.latin }}
      </p>
      <p
        class="mt-3 line-clamp-2 text-[15px] font-medium leading-[1.45] text-green max-xs:mt-2 max-xs:text-[13px]"
      >
        {{ disease.cardDescription }}
      </p>
      <BaseButton
        :to="detailUrl"
        variant="outline"
        size="sm"
        class="mt-5 max-xs:mt-3.5"
      >
        Lihat Detail →
      </BaseButton>
    </div>
  </article>
</template>
