<script setup>
defineProps({
  label: { type: String, required: true },
  to: { type: [String, Object], default: null }
})
</script>

<template>
  <component
    :is="to ? 'RouterLink' : 'span'"
    :to="to || undefined"
    class="inline-flex h-7 items-center justify-center rounded-full bg-sage px-3.5 text-[15px] font-medium leading-none text-green max-xs:h-[26px] max-xs:px-3 max-xs:text-[13px]"
    :class="to ? 'transition-colors hover:bg-green hover:text-white' : ''"
  >
    {{ label }}
  </component>
</template>
