<script setup>
const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Hewan', to: '/hewan' },
  { label: 'Penyakit', to: '/penyakit' },
  { label: 'Tips', to: '/tips' }
]
</script>

<template>
  <footer class="bg-green pt-10 text-white max-xs:pt-8">
    <div class="wrap">
      <div
        class="grid grid-cols-[1fr_200px_300px] items-start gap-10 pb-[34px] max-lg:grid-cols-2 max-lg:gap-8 max-xs:grid-cols-1 max-xs:gap-6 max-xs:pb-[26px]"
      >
        <div class="flex items-center gap-6 max-lg:col-span-2 max-xs:col-span-1 max-xs:gap-3.5">
          <img
            class="h-[150px] w-[150px] flex-none rounded-full object-contain max-lg:h-[110px] max-lg:w-[110px] max-xs:h-[76px] max-xs:w-[76px]"
            src="/img/logo.png"
            alt="Logo LivestockCare"
          />
          <div>
            <p class="text-[25px] font-bold leading-tight max-xs:text-[19px]">LivestockCare</p>
            <p class="mt-2.5 text-[15px] font-normal leading-[1.45] max-xs:mt-1.5 max-xs:text-[13px]">
              Informasi kesehatan dan perawatan<br />hewan ternak
            </p>
          </div>
        </div>

        <nav class="flex flex-col" aria-label="Navigasi footer">
          <RouterLink
            v-for="link in navLinks"
            :key="link.to"
            :to="link.to"
            class="text-[20px] font-medium leading-[39px] text-white transition-opacity duration-200 hover:opacity-75 max-xs:text-[15px] max-xs:leading-[30px]"
          >
            {{ link.label }}
          </RouterLink>
        </nav>

        <div>
          <p class="mb-2.5 text-[20px] font-bold leading-[30px] max-xs:mb-1 max-xs:text-[17px]">
            Contact
          </p>
          <a
            class="flex items-center gap-2.5 text-[20px] font-medium leading-[39px] text-white max-xs:text-[15px] max-xs:leading-[30px]"
            href="mailto:11241065@student.itk.ac.id"
          >
            <img
              class="h-[25px] w-[25px] flex-none object-contain max-xs:h-5 max-xs:w-5"
              src="/img/icons/email.svg"
              alt=""
            />
            <span>11241065@student.itk.ac.id</span>
          </a>
          <a
            class="flex items-center gap-2.5 text-[20px] font-medium leading-[39px] text-white max-xs:text-[15px] max-xs:leading-[30px]"
            href="tel:+6281585734497"
          >
            <img
              class="h-[25px] w-[25px] flex-none object-contain max-xs:h-5 max-xs:w-5"
              src="/img/icons/phone.svg"
              alt=""
            />
            <span>+62 815 8573 4497</span>
          </a>
        </div>
      </div>

      <p
        class="border-t border-white/35 py-[22px] pb-[26px] text-center text-[15px] font-normal text-white max-xs:py-4 max-xs:pb-5 max-xs:text-xs"
      >
        © 2026 LivestockCare. All rights reserved. Designed with by Mutia Rahmawati.
      </p>
    </div>
  </footer>
</template>
