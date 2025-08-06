<template>
  <section id="testimonials" class="py-16 bg-gray-50">
    <div class="container mx-auto px-4">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">

        <!-- Left Info -->
        <div class="space-y-4">
          <h3 class="text-3xl font-bold text-gray-800">Testimonials</h3>
          <p class="text-gray-600 leading-relaxed">
            Ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate
            velit esse cillum dolore eu fugiat nulla pariatur.
          </p>
        </div>

        <!-- Swiper -->
        <div class="w-full py-5">
          <Swiper
            :modules="[Autoplay, Pagination]"
            :autoplay="{ delay: 5000, disableOnInteraction: false }"
            :loop="true"
            :pagination="{ clickable: true }"
            class="mySwiper"
          >
            <SwiperSlide v-for="(testimonial, index) in testimonials" :key="index">
              <div class="bg-white   space-y-4 py-6">
                <div class="flex items-center space-x-4 space-y-2">
                  <img :src="testimonial.image" class="w-16 h-16 rounded-full object-cover" alt="">
                  <div>
                    <h3 class="font-semibold text-gray-800">{{ testimonial.name }}</h3>
                    <h4 class="text-sm text-gray-500">{{ testimonial.title }}</h4>
                    <div class="flex text-yellow-400">
                      <i class="fa fa-star" v-for="i in 5" :key="i" aria-hidden="true"></i>
                    </div>
                  </div>
                </div>
                <p class="text-gray-600 italic">
                  <i class="fas fa-quote-left mr-1"></i>
                  {{ testimonial.text }}
                  <i class="fas fa-quote-right ml-1"></i>
                </p>
              </div>
            </SwiperSlide>
          </Swiper>
        </div>

      </div>
    </div>
  </section>
</template>


<script setup>
import { Swiper, SwiperSlide } from 'swiper/vue'
import 'swiper/css'
import 'swiper/css/pagination'
import { Autoplay, Pagination } from 'swiper/modules'

const testimonials = [
  {
    name: 'Saul Goodman',
    title: 'CEO & Founder',
    image: '/images/testimonials-1.jpg',
    text: 'Proin iaculis purus consequat sem cure digni ssim donec porttitora entum suscipit rhoncus.'
  },
  {
    name: 'Sara Wilsson',
    title: 'Designer',
    image: '/images/testimonials-2.jpg',
    text: 'Export tempor illum tamen malis malis eram quae irure esse labore quem cillum quid.'
  },
  {
    name: 'Jena Karlis',
    title: 'Store Owner',
    image: '/images/testimonials-3.jpg',
    text: 'Enim nisi quem export duis labore cillum quae magna enim sint quorum nulla.'
  },
  {
    name: 'Matt Brandon',
    title: 'Freelancer',
    image: '/images/testimonials-4.jpg',
    text: 'Fugiat enim eram quae cillum dolore dolor amet nulla culpa multos export minim fugiat minim velit minim dolor enim duis veniam ipsum anim magna sunt elit fore quem dolore labore illum veniam.'
  },
  {
    name: 'John Larson',
    title: 'Entrepreneur',
    image: '/images/testimonials-5.jpg',
    text: 'Ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit.'
  },
]
</script>
