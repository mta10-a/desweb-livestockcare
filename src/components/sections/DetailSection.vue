<script setup>
defineProps({
  section: { type: Object, required: true }
})
</script>

<template>
  <section class="mt-10 max-md:mt-7 max-xs:mt-6">
    <h2 class="text-[30px] font-semibold leading-[1.35] text-brown max-md:text-2xl max-xs:text-lg">
      {{ section.title }}
    </h2>

    <p
      v-for="(paragraph, index) in section.paragraphs"
      :key="index"
      class="mt-2 text-[20px] font-medium leading-[30px] text-green max-md:text-base max-md:leading-[26px] max-xs:text-sm max-xs:leading-[22px]"
    >
      {{ paragraph }}
    </p>

    <ul v-if="section.bullets" class="mt-2">
      <li
        v-for="bullet in section.bullets"
        :key="bullet.text"
        class="relative mt-1 pl-[26px] text-[20px] font-medium leading-[30px] text-green before:absolute before:left-1.5 before:top-0 before:content-['•'] max-md:text-base max-md:leading-[26px] max-xs:pl-[18px] max-xs:text-sm max-xs:leading-[22px]"
      >
        <strong class="font-bold">{{ bullet.label }}</strong>
        {{ bullet.text }}
      </li>
    </ul>
  </section>
</template>
