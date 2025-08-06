<template>
  <nav class="bg-white shadow sticky top-0 z-50">
    <div class="container mx-auto flex items-center justify-between py-4 px-4">
      <!-- Logo -->
      <NuxtLink to="/" class="!no-underline text-2xl font-bold !text-gray-700">
        Medilab
      </NuxtLink>

      <!-- Desktop Nav Links -->
      <ul class="hidden md:flex items-center space-x-6">
        <li v-for="link in links" :key="link.label">
          <a
            href="javascript:void(0)"
            @click.prevent="scrollToSection(link.href)"
            class="!no-underline relative !text-gray-700 py-1 transition-all duration-300 
                   after:absolute after:left-0 after:bottom-0 after:h-[2px] 
                   after:bg-blue-600 after:w-0 hover:after:w-full hover:!text-blue-600
                   after:transition-all after:duration-300"
            :class="{
              '!text-blue-700 font-semibold after:w-full': activeSection === link.href
            }"
          >
            {{ link.label }}
          </a>
        </li>

        <!-- Appointment Button -->
        <li>
          <a
            href="javascript:void(0)"
            @click.prevent="scrollToSection('#appointment')"
            class="!no-underline bg-[#1977cc] text-white font-semibold px-5 py-2 rounded-full hover:bg-[#166ab5] transition-colors duration-300 ease-in-out"
          >
            Make an Appointment
          </a>
        </li>
      </ul>

      <!-- Mobile Toggle -->
      <button class="md:hidden" @click="isOpen = !isOpen">
        <svg class="w-7 h-7 text-gray-700" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>
    </div>
  </nav>
</template>

<script setup>
import { ref, onMounted } from 'vue'
const isOpen = ref(false)
const activeSection = ref('')

// Nav links
const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#service' },
  { label: 'Departments', href: '#departments' },
  { label: 'Doctors', href: '#doctors' },
  { label: 'Contact', href: '#contact' }
]

// Scroll to section
function scrollToSection(selector) {
  const section = document.querySelector(selector)
  if (section) {
    section.scrollIntoView({ behavior: 'smooth' })
    activeSection.value = selector
  }
}

// Optional: detect which section is in view for active highlighting
onMounted(() => {
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY
    for (const link of links) {
      const section = document.querySelector(link.href)
      if (section) {
        const offsetTop = section.offsetTop - 100
        const offsetBottom = offsetTop + section.offsetHeight
        if (scrollY >= offsetTop && scrollY < offsetBottom) {
          activeSection.value = link.href
        }
      }
    }
  })
})
</script>

<style scoped>
html {
  scroll-behavior: smooth;
}
</style>
