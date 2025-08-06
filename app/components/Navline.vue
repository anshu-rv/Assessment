<template>
 <div>
    <!-- Top Bar -->
    <div class="bg-[#1255d9] text-white py-2 text-sm">
      <div class="container mx-auto flex flex-col md:flex-row items-center justify-between px-4 space-y-2 md:space-y-0">
        
        <!-- Left: Email + Phone -->
        <div class="flex flex-col sm:flex-row items-center space-y-1 sm:space-y-0 sm:space-x-6 text-center sm:text-left">
          <div class="flex items-center space-x-2">
            <i class="fa-solid fa-envelope"></i>
            <a href="mailto:contact@example.com" class="text-white text-xs sm:text-sm break-all">
              contact@example.com
            </a>
          </div>
          <div class="flex items-center space-x-2">
            <i class="fa-solid fa-phone"></i>
            <span class="text-xs sm:text-sm">+1 5589 55488 55</span>
          </div>
        </div>

        <!-- Right: Social Links -->
        <div class="flex items-center space-x-4 text-base mt-1 md:mt-0">
          <a href="#" class="text-white hover:text-gray-200 transition">
            <i class="fa-brands fa-x-twitter"></i>
          </a>
          <a href="#" class="text-white hover:text-gray-200 transition">
            <i class="fa-brands fa-facebook"></i>
          </a>
          <a href="#" class="text-white hover:text-gray-200 transition">
            <i class="fa-brands fa-instagram"></i>
          </a>
          <a href="#" class="text-white hover:text-gray-200 transition">
            <i class="fa-brands fa-linkedin"></i>
          </a>
        </div>
        
      </div>
    </div>
   </div>
</template>
