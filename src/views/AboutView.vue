<script setup>
import PageHero from '@/components/sections/PageHero.vue'
</script>

<template>
  <div>
    <PageHero
      title="Tentang LivestockCare"
      subtitle="Jaga Kesehatan Ternak, Mulai dari Informasi yang Tepat."
      image="/img/about-hero.jpg"
    />

    <section class="pb-[110px] pt-[51px] max-md:pb-16 max-md:pt-9">
      <div class="wrap">
        <div
          class="mx-auto max-w-[1200px] text-justify text-[20px] font-medium leading-[30px] text-green max-md:text-left max-md:text-[17px] max-md:leading-[1.65] max-xs:text-[15px]"
        >
          <p>
            LivestockCare adalah website informasi kesehatan dan perawatan hewan ternak yang
            menyediakan informasi dasar mengenai jenis hewan, penyakit, gejala, pencegahan, dan tips
            perawatan.
          </p>
          <p class="mt-3.5">
            Tujuan LivestockCare adalah membuat informasi kesehatan ternak lebih mudah ditemukan,
            dipahami, dan digunakan oleh masyarakat.
          </p>
        </div>

        <div
          class="mx-auto mt-11 max-w-[1200px] rounded-[20px] bg-white px-[63px] pb-[42px] pt-[30px] shadow-[0_6px_18px_rgba(82,121,111,0.12)] max-md:mt-8 max-md:px-[26px] max-md:pb-7 max-md:pt-6 max-xs:px-5 max-xs:pb-[22px] max-xs:pt-5"
        >
          <h2 class="text-[30px] font-bold leading-[1.3] text-green max-md:text-2xl max-xs:text-[22px]">
            Tujuan
          </h2>
          <ul class="mt-2.5 list-disc pl-[34px] marker:text-black max-md:pl-[22px]">
            <li class="text-[20px] font-normal leading-[40px] text-black max-md:text-base max-md:leading-[1.8] max-xs:text-[15px]">
              Menyediakan informasi kesehatan ternak.
            </li>
            <li class="text-[20px] font-normal leading-[40px] text-black max-md:text-base max-md:leading-[1.8] max-xs:text-[15px]">
              Membantu pengguna mengenali gejala dasar penyakit.
            </li>
            <li class="text-[20px] font-normal leading-[40px] text-black max-md:text-base max-md:leading-[1.8] max-xs:text-[15px]">
              Memberikan tips pencegahan dan perawatan.
            </li>
            <li class="text-[20px] font-normal leading-[40px] text-black max-md:text-base max-md:leading-[1.8] max-xs:text-[15px]">
              Menyajikan informasi dengan tampilan yang sederhana dan mudah digunakan.
            </li>
          </ul>
        </div>
      </div>
    </section>
  </div>
</template>
