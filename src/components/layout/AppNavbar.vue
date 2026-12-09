<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const menuOpen = ref(false)

const links = [
  { label: 'Home', to: '/', match: ['home'] },
  { label: 'About', to: '/about', match: ['about'] },
  { label: 'Hewan', to: '/hewan', match: ['animals', 'animal-detail'] },
  { label: 'Penyakit', to: '/penyakit', match: ['diseases', 'disease-detail'] },
  { label: 'Tips', to: '/tips', match: ['tips'] }
]

const isActive = (link) => link.match.includes(route.name)

watch(
  () => route.fullPath,
  () => {
    menuOpen.value = false
  }
)
</script>

<template>
  <header class="sticky top-0 z-[60] bg-green shadow-[0_1px_0_rgba(0,0,0,0.04)]">
    <div class="wrap flex h-[86px] items-center justify-between max-lg:h-[74px] max-xs:h-16">
      <RouterLink to="/" class="flex items-center gap-2.5" aria-label="LivestockCare — Home">
        <span
          class="grid h-[54px] w-[54px] place-items-center overflow-hidden rounded-full bg-white max-lg:h-[46px] max-lg:w-[46px] max-xs:h-10 max-xs:w-10"
        >
          <img src="/img/logo.png" alt="Logo LivestockCare" class="h-full w-full object-contain" />
        </span>
        <span class="text-[20px] font-bold leading-none text-white max-lg:text-[18px] max-xs:text-base">
          LivestockCare
        </span>
      </RouterLink>

      <nav class="flex items-center gap-[46px] max-lg:hidden" aria-label="Navigasi utama">
        <RouterLink
          v-for="link in links"
          :key="link.to"
          :to="link.to"
          class="relative text-[20px] font-bold leading-[30px] text-white transition-opacity duration-200 hover:opacity-80"
          :class="
            isActive(link)
              ? `after:absolute after:inset-x-0 after:-bottom-1.5 after:h-[3px] after:rounded-[3px] after:bg-sage after:content-['']`
              : ''
          "
        >
          {{ link.label }}
        </RouterLink>
      </nav>

      <button
        class="hidden h-11 w-11 flex-col justify-center gap-[5px] rounded-[10px] p-2.5 max-lg:flex max-xs:h-[38px] max-xs:w-[38px] max-xs:p-2"
        type="button"
        aria-label="Buka menu"
        :aria-expanded="menuOpen"
        @click="menuOpen = !menuOpen"
      >
        <span
          class="block h-0.5 w-full rounded-[2px] bg-white transition-transform duration-200"
          :class="{ 'translate-y-[7px] rotate-45': menuOpen }"
        ></span>
        <span
          class="block h-0.5 w-full rounded-[2px] bg-white transition-opacity duration-200"
          :class="{ 'opacity-0': menuOpen }"
        ></span>
        <span
          class="block h-0.5 w-full rounded-[2px] bg-white transition-transform duration-200"
          :class="{ '-translate-y-[7px] -rotate-45': menuOpen }"
        ></span>
      </button>
    </div>

    <Transition name="drop">
      <nav
        v-if="menuOpen"
        class="wrap flex flex-col gap-2 pb-5 max-xs:gap-1.5 max-xs:pb-4"
        aria-label="Navigasi mobile"
      >
        <RouterLink
          v-for="link in links"
          :key="link.to"
          :to="link.to"
          class="flex h-[39px] items-center justify-center rounded-[20px] text-[18px] font-bold max-xs:h-9 max-xs:text-base"
          :class="isActive(link) ? 'bg-white text-green' : 'bg-sage/85 text-white'"
        >
          {{ link.label }}
        </RouterLink>
      </nav>
    </Transition>
  </header>
</template>
