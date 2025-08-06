<template>
  <div>
    <Hero />

    <section class="container mx-auto py-12 px-4 ">
      <h2 class="text-center text-3xl font-bold mb-10">Services
        <span class="block w-16 h-1 bg-blue-500 mx-auto mt-2"></span>
      </h2>
      <p class="text-center">Necessitatibus eius consequatur ex aliquid fuga eum quidem sint consectetur velit</p>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
  <!-- Card Component -->
  <div
    v-for="(card, index) in cards"
    :key="index"
    class="group flex flex-col items-center text-center p-8 rounded-lg shadow-md 
            hover:bg-[#1977cc]"
    :data-aos-delay="(index + 1) * 100"
    data-aos="fade-up"
  >
    <!-- Icon Box -->
    <div class="relative mb-6 transition-all duration-500">
      <!-- Shadow Layer -->
      <div class="absolute w-12 h-12 bg-blue-200 rounded-md top-1 left-1 
                  transition-all duration-500 group-hover:bg-blue-300"></div>
      <!-- Icon Layer -->
      <div
  class="relative w-12 h-12 rounded-md flex items-center justify-center 
         shadow-md transition-all duration-500 text-white hover:text-black bg-[#1977cc] hover:bg-white 
        "
>
  <i :class="card.icon + ' text-xl'"></i>
</div>
    </div>

    <!-- Title -->
    <h3 class="text-[#1977cc] font-bold text-lg mb-2 transition-all duration-500 group-hover:text-white ">
      {{ card.title }}
    </h3>

    <!-- Description -->
    <p class="text-gray-600 text-sm max-w-xs transition-all duration-500 group-hover:text-white">
      {{ card.description }}
    </p>
  </div>
</div>

    </section>
  </div>
  
</template>
<script setup>
const cards = [
  {
    icon: 'fas fa-heartbeat',
    title: 'Nesciunt Mete',
    description: 'Provident nihil minus qui consequatur non omnis maiores. Eos accusantium minus dolores iure perferendis tempore et consequatur.'
  },
  {
    icon: 'fa-solid fa-pills',
    title: 'Eosle Commodi',
    description: 'Ut autem aut autem non a. Sint sint sit facilis nam iusto sint. Libero corrupti neque eum hic non ut nesciunt dolorem.'
  },
  {
    icon: 'fas fa-hospital-user',
    title: 'Ledo Markt',
    description: 'Ut excepturi voluptatem nisi sed. Quidem fuga consequatur. Minus ea aut. Vel qui id voluptas adipisci eos earum corrupti.'
  },
  {
    icon: 'fas fa-dna',
    title: 'Asperiores Commodit',
    description: 'Non et temporibus minus omnis sed dolor esse consequatur. Cupiditate sed error ea fuga sit provident adipisci neque.'
  },
  {
    icon: 'fas fa-wheelchair',
    title: 'Velit Doloremque',
    description: 'Cumque et suscipit saepe. Est maiores autem enim facilis ut aut ipsam corporis aut. Sed animi at autem alias eius labore.'
  },
  {
    icon: 'fas fa-notes-medical',
    title: 'Dolori Architecto',
    description: 'Hic molestias ea quibusdam eos. Fugiat enim doloremque aut neque non et debitis iure. Corrupti recusandae.'
  },
]
</script>


