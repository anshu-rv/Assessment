<template>
  <section class="relative w-full min-h-screen bg-cover bg-center flex items-center" style="background-image: url('/images/hero-bg.jpg');">
    <div class="absolute inset-0 bg-white/0"></div> <!-- optional overlay -->

    <div class="relative container mx-auto px-4 lg:px-10 py-12 lg:py-0 flex flex-col gap-10">
      
      <!-- Header + Paragraph -->
      <div class="text-left max-w-2xl" data-aos="fade-right">
        <h1 class="font-extrabold text-4xl md:text-5xl text-[#2c4964] mb-4">
          WELCOME TO MEDILAB
        </h1>
        <p class="text-lg md:text-xl text-gray-700">
          We are team of talented designers making websites with Bootstrap
        </p>
      </div>

      <!-- Content Section -->
      <div class="flex flex-col lg:flex-row gap-8">
        
        <!-- Why Choose Box -->
        <div data-aos="zoom-in" class="bg-[#1977cc] text-white rounded-xl p-8 shadow-lg w-full lg:w-[350px]">
          <h2 class="text-3xl font-bold mb-6 leading-tight">Why Choose<br />Medilab?</h2>
          <p class="text-base leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            Duis aute irure dolor in reprehenderit Asperiores dolores sed et. Tenetur quia eos. Autem tempore quibusdam vel necessitatibus optio ad corporis.
          </p>
          <div class="mt-6">
            <a href="#about" class="!no-underline inline-flex items-center bg-[#75bdf3] hover:bg-blue-700 text-white font-medium px-6 py-3 rounded-full transition duration-300">
              Learn More
              <i class="fa-solid fa-chevron-right ml-2 text-base"></i>
            </a>
          </div>
        </div>

        <!-- Feature Cards -->
        <div class="grid items-center grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 flex-1 ">
          
          <!-- Card 1 -->
          <div data-aos="fade-up" data-aos-delay="200" class="bg-white/80 backdrop-blur-md rounded-xl p-6 text-center shadow-xl w-[250px] h-[250px] flex flex-col justify-start">
            <div class="text-blue-600 text-4xl mb-3">
              <i class="fa-solid fa-clipboard-list"></i>
            </div>
            <h4 class="text-base font-semibold mb-1">Corporis voluptates officia eiusmod</h4>
            <p class="text-gray-700 text-sm leading-snug">
              Consequuntur sunt aut quasi enim aliquam quae harum pariatur laboris nisi ut aliquip
            </p>
          </div>

          <!-- Card 2 -->
          <div data-aos="fade-up" data-aos-delay="400" class="bg-white/80 backdrop-blur-md rounded-xl p-6 text-center shadow-xl w-[250px] h-[250px] flex flex-col justify-start">
            <div class="text-blue-600 text-4xl mb-3">
              <i class="fa-regular fa-gem"></i>
            </div>
            <h4 class="text-base font-semibold mb-1">Ullamco laboris ladore pan</h4>
            <p class="text-gray-700 text-sm leading-snug">
              Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt
            </p>
          </div>

          <!-- Card 3 -->
          <div data-aos="fade-up" data-aos-delay="600" class="bg-white/80 backdrop-blur-md rounded-xl p-6 text-center shadow-xl w-[250px] h-[250px] flex flex-col justify-start">
            <div class="text-blue-600 text-4xl mb-3">
              <i class="fa-solid fa-inbox"></i>
            </div>
            <h4 class="text-base font-semibold mb-1">Labore consequatur incidid dolore</h4>
            <p class="text-gray-700 text-sm leading-snug">
              Aut suscipit aut cum nemo deleniti aut omnis. Doloribus ut maiores omnis facere
            </p>
          </div>

        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import AOS from 'aos'
import 'aos/dist/aos.css'

onMounted(() => {
  AOS.init({
    duration: 1000,
    once: true
  })
})
</script>
