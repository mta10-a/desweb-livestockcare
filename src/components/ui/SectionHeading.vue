<script setup>
defineProps({
  title: { type: String, required: true },
  subtitle: { type: String, default: '' }
})
</script>

<template>
  <div class="text-center">
    <h2
      class="text-[60px] font-bold leading-[1.12] tracking-[-0.5px] text-green max-xl:text-[46px] max-md:text-[38px] max-xs:text-[26px]"
    >
      {{ title }}
    </h2>
    <p
      v-if="subtitle"
      class="mt-0.5 text-[20px] font-medium text-brown max-md:text-[17px] max-xs:text-sm"
    >
      {{ subtitle }}
    </p>
  </div>
</template>
