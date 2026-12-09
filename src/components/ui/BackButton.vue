<script setup>
defineProps({
  to: { type: [String, Object], required: true }
})
</script>

<template>
  <RouterLink
    :to="to"
    class="inline-flex h-[38px] items-center justify-center rounded-[30px] border border-green px-[22px] text-[15px] font-semibold text-green transition-colors duration-200 hover:bg-sage/85 max-xs:h-[34px] max-xs:px-4 max-xs:text-[13px]"
  >
    ← Kembali
  </RouterLink>
</template>
