<template>
<section id="departments" class="py-[60px]">
    <!-- Section Title -->
    <div class="container mx-auto text-center mb-10" data-aos="fade-up">
      <h2 class="text-2xl font-bold mb-2">Departments
        <span class="block w-16 h-1 bg-blue-500 mx-auto mt-2"></span>
      </h2>
      <p class="text-gray-600">
        Necessitatibus eius consequatur ex aliquid fuga eum quidem sint consectetur velit
      </p>
    </div>

    <div class="container mx-auto" data-aos="fade-up" data-aos-delay="100">
      <div class="flex flex-col lg:flex-row">
        <!-- Sidebar Tabs -->
        <div class="w-full lg:w-1/4 mb-4 lg:mb-0 ">
          <ul class="space-y-2">
            <li v-for="(dept, index) in departments" :key="dept.id">
              <button class="w-full text-left px-4 py-2 rounded transition duration-150 ease-in-out" :class="{
                ' text-blue-950': selectedTab === index,
                'hover:text-blue-800 ': selectedTab !== index
              }" @click="selectedTab = index">
                {{ dept.name }}
              </button>
            </li>
          </ul>
        </div>

        <!-- Tab Content -->
        <div class="w-full lg:w-3/4">
          <transition name="fade" mode="out-in">
            <div :key="departments[selectedTab].id" class="flex flex-col lg:flex-row gap-4">
              <!-- Text Content -->
              <div class="lg:w-2/3">
                <h3 class="text-xl font-semibold">{{ departments[selectedTab].title }}</h3>
                <p class="italic text-gray-600 mb-2">
                  {{ departments[selectedTab].subtitle }}
                </p>
                <p class="text-gray-700">
                  {{ departments[selectedTab].description }}
                </p>
              </div>

              <!-- Image -->
              <div class=" flex justify-center items-center">
                <img :src="departments[selectedTab].image" :alt="departments[selectedTab].name"
                  class="rounded-lg shadow-lg w-full max-w-xs" />
              </div>
            </div>
          </transition>
        </div>
      </div>
    </div>
  </section>
  </template>
  <script setup>
import { ref } from 'vue'

const selectedTab = ref(0)

const departments = [
  {
    id: 1,
    name: 'Cardiology',
    title: 'Cardiology',
    subtitle: 'Qui laudantium consequatur laborum sit qui ad sapiente dila parde sonata raqer a videna mareta paulona marka',
    description:
      'Et nobis maiores eius. Voluptatibus ut enim blanditiis atque harum sint. Laborum eos ipsum ipsa odit magni. Incidunt hic ut molestiae aut qui. Est repellat minima eveniet eius et quis magni nihil. Consequatur dolorem quaerat quos qui similique accusamus nostrum rem vero',
    image: '/images/departments-1.jpg'
  },
  {
    id: 2,
    name: 'Neurology',
    title: 'Et blanditiis nemo veritatis excepturi',
    subtitle: 'Qui laudantium consequatur laborum sit qui ad sapiente dila parde sonata raqer a videna mareta paulona marka',
    description:
      'Ea ipsum voluptatem consequatur quis est. Illum error ullam omnis quia et reiciendis sunt sunt est. Non aliquid repellendus itaque accusamus eius et velit ipsa voluptates. Optio nesciunt eaque beatae accusamus lerode pakto madirna desera vafle de nideran pal',
    image: '/images/departments-2.jpg'
  },
  {
    id: 3,
    name: 'Hepatology',
    title: 'Impedit facilis occaecati odio neque aperiam sit',
    subtitle: 'Eos voluptatibus quo. Odio similique illum id quidem non enim fuga. Qui natus non sunt dicta dolor et. In asperiores velit quaerat perferendis aut',
    description:
      'Iure officiis odit rerum. Harum sequi eum illum corrupti culpa veritatis quisquam. Neque necessitatibus illo rerum eum ut. Commodi ipsam minima molestiae sed laboriosam a iste odio. Earum odit nesciunt fugiat sit ullam. Soluta et harum voluptatem optio quae',
    image: '/images/departments-3.jpg'
  },
  {
    id: 4,
    name: 'Pediatrics',
    title: 'Fuga dolores inventore laboriosam ut est accusamus',
    subtitle: 'Totam aperiam accusamus. Repellat consequuntur iure voluptas iure porro quis delectus',
    description:
      'Eaque consequuntur consequuntur libero expedita in voluptas. Nostrum ipsam necessitatibus aliquam fugiat debitis quis velit. Eum ex maxime error in consequatur corporis atque. Eligendi asperiores sed qui veritatis aperiam quia a laborum inventore',
    image: '/images/departments-4.jpg'
  },
  {
    id: 5,
    name: 'Eye Care',
    title: 'Est eveniet ipsam sindera pad rone matrelat sando reda',
    subtitle: 'Omnis blanditiis saepe eos autem qui sunt debitis porro quia.',
    description:
      'Exercitationem nostrum omnis. Ut reiciendis repudiandae minus. Omnis recusandae ut non quam ut quod eius qui. Ipsum quia odit vero atque qui quibusdam amet. Occaecati sed est sint aut vitae molestiae voluptate vel',
    image: '/images/departments-5.jpg'
  }
]
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
