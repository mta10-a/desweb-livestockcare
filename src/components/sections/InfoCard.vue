<script setup>
defineProps({
  section: { type: Object, required: true }
})
</script>

<template>
  <section
    class="rounded-[20px] bg-white px-[31px] pb-[30px] pt-[22px] shadow-[0_4px_14px_rgba(82,121,111,0.1)] max-md:px-[22px] max-md:pb-[22px] max-md:pt-[18px] max-xs:px-4 max-xs:pb-[18px] max-xs:pt-4"
  >
    <h2 class="text-[20px] font-semibold leading-[1.4] text-green max-xs:text-[17px]">
      {{ section.title }}
    </h2>
    <p
      v-if="section.intro"
      class="mt-2 text-[15px] font-medium leading-5 text-green max-md:text-sm max-md:leading-[21px] max-xs:text-[13px] max-xs:leading-[19px]"
    >
      {{ section.intro }}
    </p>
    <ul class="mt-2">
      <li
        v-for="item in section.bullets"
        :key="item"
        class="relative mt-0.5 pl-[18px] text-[15px] font-medium leading-5 text-green before:absolute before:left-[3px] before:top-0 before:content-['•'] max-md:text-sm max-md:leading-[21px] max-xs:pl-[15px] max-xs:text-[13px] max-xs:leading-[19px]"
      >
        {{ item }}
      </li>
    </ul>
  </section>
</template>
