<script setup>
defineProps({
  tip: { type: Object, required: true }
})
</script>

<template>
  <article
    class="min-h-[193px] rounded-[20px] bg-white px-[38px] pb-[26px] pt-6 shadow-[0_4px_14px_rgba(82,121,111,0.1)] max-md:min-h-0 max-md:px-[26px] max-xs:px-4 max-xs:pb-[18px] max-xs:pt-4"
  >
    <span class="grid h-[55px] w-[55px] place-items-center rounded-full bg-sage max-xs:h-[42px] max-xs:w-[42px]">
      <img class="h-[30px] w-[30px] object-contain max-xs:h-6 max-xs:w-6" :src="tip.icon" alt="" />
    </span>
    <h2 class="mt-3 text-[25px] font-semibold leading-[1.25] text-black max-md:text-[22px] max-xs:mt-2.5 max-xs:text-[20px]">
      {{ tip.title }}
    </h2>
    <p class="mt-2 max-w-[407px] text-[15px] font-medium leading-5 text-green max-md:text-sm max-xs:mt-1.5 max-xs:text-[13px] max-xs:leading-[19px]">
      {{ tip.description }}
    </p>
  </article>
</template>
