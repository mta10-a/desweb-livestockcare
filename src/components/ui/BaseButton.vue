<script setup>
defineProps({
  to: { type: [String, Object], default: null },
  variant: { type: String, default: 'solid' },
  size: { type: String, default: 'md' },
  pill: { type: Boolean, default: false }
})
</script>

<template>
  <component
    :is="to ? 'RouterLink' : 'button'"
    :to="to || undefined"
    :type="to ? undefined : 'button'"
    class="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-[10px] border font-semibold leading-none whitespace-nowrap transition-colors duration-200"
    :class="[
      variant === 'solid'
        ? 'border-green bg-green text-white hover:border-green-dark hover:bg-green-dark'
        : 'border-green bg-transparent text-green hover:bg-sage/85',
      size === 'sm'
        ? 'h-[38px] px-3 text-[15px] max-xs:h-[34px] max-xs:text-[12.5px]'
        : 'h-10 px-3 text-[15px] max-xs:h-9 max-xs:text-sm',
      pill ? 'rounded-full' : ''
    ]"
  >
    <slot />
  </component>
</template>
