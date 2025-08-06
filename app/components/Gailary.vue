<template>

<section id="gallery" class=" px-8 bg-gray-50">
  <!-- Section Title -->
  <div class="container mx-auto text-center mb-10" data-aos="fade-up">
    <h2 class="text-3xl font-bold text-gray-800">Gallery</h2>
    <span class="block w-16 h-1 bg-blue-500 mx-auto mt-2"></span>
    <p class="text-gray-600 mt-2">
      Necessitatibus eius consequatur ex aliquid fuga eum quidem sint consectetur velit
    </p>
  </div>

  <!-- Gallery Grid -->
 
   <div class="w-full" data-aos="fade-up" data-aos-delay="100">
  <div class="grid grid-cols-2 md:grid-cols-4 gap-1">
    <div
      v-for="n in 8"
      :key="n"
      class="group overflow-hidden"
      data-aos="zoom-in"
      data-aos-delay="100"
    >
      <a
        :href="`/images/gallery-${n}.jpg`"
        class="glightbox block w-full h-[234px]"
        data-gallery="images-gallery"
      >
        <img
          :src="`/images/gallery-${n}.jpg`"
          :alt="`Gallery image ${n}`"
          class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </a>
    </div>
  </div>
</div>

  
</section>
</template>
<script setup>
import { onMounted } from 'vue'

onMounted(async () => {
  const GLightbox = (await import('glightbox')).default
  GLightbox({
    selector: '.glightbox'
  })
})
</script>

