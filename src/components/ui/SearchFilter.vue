<script setup>
defineProps({
  modelValue: { type: String, default: '' },
  animal: { type: String, default: 'semua' }
})

const emit = defineEmits(['update:modelValue', 'update:animal'])

const filters = [
  { label: 'Semua', value: 'semua' },
  { label: 'Sapi', value: 'sapi' },
  { label: 'Kambing', value: 'kambing' },
  { label: 'Ayam', value: 'ayam' }
]
</script>

<template>
  <div
    class="flex items-center justify-between gap-6 max-md:flex-col max-md:items-stretch max-md:gap-3.5"
  >
    <label
      class="flex h-11 w-full max-w-[720px] flex-1 items-center gap-2.5 rounded-lg border border-green/45 bg-white/55 px-4 transition-colors focus-within:border-green focus-within:bg-white max-md:h-[42px] max-md:w-full max-xs:h-10 max-xs:px-3"
    >
      <img class="h-[18px] w-[18px] flex-none opacity-65" src="/img/icons/search.svg" alt="" />
      <input
        :value="modelValue"
        type="search"
        placeholder="Cari Penyakit..."
        class="w-full border-0 bg-transparent text-[15px] font-medium text-green outline-none placeholder:text-green/75 max-xs:text-sm"
        @input="emit('update:modelValue', $event.target.value)"
      />
    </label>

    <div class="flex shrink-0 flex-wrap gap-4 max-md:gap-2" role="tablist" aria-label="Filter jenis hewan">
      <button
        v-for="filter in filters"
        :key="filter.value"
        type="button"
        class="h-[39px] cursor-pointer rounded-full border px-[22px] text-[15px] font-semibold shadow-[0_2px_6px_rgba(82,121,111,0.08)] transition-colors duration-200 max-md:h-[34px] max-md:px-4 max-md:text-[13.5px] max-xs:h-8 max-xs:px-3 max-xs:text-[13px]"
        :class="
          animal === filter.value
            ? 'border-green bg-green text-white'
            : 'border-green/10 bg-white text-green hover:border-green'
        "
        :aria-pressed="animal === filter.value"
        @click="emit('update:animal', filter.value)"
      >
        {{ filter.label }}
      </button>
    </div>
  </div>
</template>
