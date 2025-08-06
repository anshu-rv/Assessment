<template>
  
 
 
  <section id="stats" class="py-[60px] bg-[#f6f9fd]">
    <div class="container mx-auto px-4">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div
          v-for="(item, index) in stats"
          :key="index"
          class="stat-card bg-white rounded-xl p-6 flex flex-col items-center shadow-md hover:shadow-lg transition opacity-0 translate-y-10"
        >
          <div class="bg-[#1977cc] text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl shadow-md mb-4">
            <i :class="item.icon"></i>
          </div>
          <div class="text-center">
            <span class="text-3xl font-bold text-[#2c4964] count-up" :data-target="item.count">0</span>
            <p class="text-gray-600">{{ item.label }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { onMounted } from 'vue'

const stats = [
  { label: 'Doctors', count: 85, icon: 'fas fa-user-doctor' },
  { label: 'Departments', count: 50, icon: 'fas fa-hospital' },       // ✅ fixed icon
  { label: 'Research Labs', count: 45, icon: 'fas fa-flask' },
  { label: 'Awards', count: 150, icon: 'fas fa-award' }
]

onMounted(() => {
  const statCards = document.querySelectorAll('.stat-card')
  const counters = document.querySelectorAll('.count-up')
  let animated = false

  const animateNumbers = () => {
    counters.forEach(counter => {
      const updateCount = () => {
        const target = +counter.getAttribute('data-target')
        const count = +counter.innerText
        const speed = 200
        const increment = Math.ceil(target / speed)

        if (count < target) {
          counter.innerText = count + increment
          setTimeout(updateCount, 16)
        } else {
          counter.innerText = target
        }
      }
      updateCount()
    })
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !animated) {
        statCards.forEach((card, index) => {
          setTimeout(() => {
            card.classList.remove('opacity-0', 'translate-y-10')
            card.classList.add('opacity-100', 'translate-y-0', 'duration-700')
          }, index * 150)
        })

        animateNumbers()
        animated = true
      }
    })
  }, { threshold: 0.4 })

  const statsSection = document.getElementById('stats')
  if (statsSection) observer.observe(statsSection)
})
</script>
