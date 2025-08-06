<template>
<section id="contact" class="contact section py-8">

      <!-- Section Title -->
      <div class="container section-title aos-init aos-animate" data-aos="fade-up ">
        <h2 class="text-center">Contact</h2>
        <p class="text-center">Necessitatibus eius consequatur ex aliquid fuga eum quidem sint consectetur velit</p>
      </div><!-- End Section Title -->

      <div class="mb-5 aos-init aos-animate" data-aos="fade-up" data-aos-delay="200">
        <iframe style="border:0; width: 100%; height: 270px;" src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d48389.78314118045!2d-74.006138!3d40.710059!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25a22a3bda30d%3A0xb89d1fe6bc499443!2sDowntown%20Conference%20Center!5e0!3m2!1sen!2sus!4v1676961268712!5m2!1sen!2sus" frameborder="0" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
      </div><!-- End Google Maps -->

      <div class="container mx-auto px-4 py-12" data-aos="fade-up" data-aos-delay="100">
  <div class="flex flex-col lg:flex-row gap-8">

    <!-- Left: Contact Info -->
    <div class="lg:w-1/3 space-y-8">
      
      <!-- Location -->
<div class="flex items-start gap-4" data-aos="fade-up" data-aos-delay="300">
  <div class="w-12 h-12 flex items-center justify-center bg-blue-800 text-white rounded-full">
    <i class="fa fa-map-marker text-lg"></i>
  </div>
  <div>
    <h3 class="text-lg font-semibold text-gray-800">Location</h3>
    <p class="text-gray-600">A108 Adam Street, New York, NY 535022</p>
  </div>
</div>

<!-- Call Us -->
<div class="flex items-start gap-4 mt-6" data-aos="fade-up" data-aos-delay="400">
  <div class="w-12 h-12 flex items-center justify-center bg-blue-800 text-white rounded-full">
    <i class="fa fa-phone text-lg"></i>
  </div>
  <div>
    <h3 class="text-lg font-semibold text-gray-800">Call Us</h3>
    <p class="text-gray-600">+1 5589 55488 55</p>
  </div>
</div>

      <!-- Email -->
      <div class="flex items-start gap-4" data-aos="fade-up" data-aos-delay="500">
  <div class="flex items-center justify-center bg-blue-800 text-white rounded-full w-12 h-12">
    <i class="fa fa-envelope" aria-hidden="true"></i>
  </div>
  <div>
    <h3 class="text-lg font-semibold text-gray-800">Email Us</h3>
    <p class="text-gray-600">info@example.com</p>
  </div>
</div>

    </div>

    <!-- Right: Contact Form -->
    <div class="lg:w-2/3" data-aos="fade-up" data-aos-delay="200">
      <form action="forms/contact.php" method="post" class="space-y-6">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <input
            type="text"
            name="name"
            class="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Your Name"
            required
          />
          <input
            type="email"
            name="email"
            class="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Your Email"
            required
          />
        </div>

        <input
          type="text"
          name="subject"
          class="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Subject"
          required
        />

        <textarea
          name="message"
          rows="6"
          class="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Message"
          required
        ></textarea>

        <div class="text-center">
  <NuxtLink
  to="/appointment"
  class="!no-underline inline-block bg-[#1977cc] text-white font-semibold px-6 py-3 rounded-full hover:bg-[#166ab5] transition"
>
  Send Message
</NuxtLink>

</div>

      </form>
    </div>
  </div>
</div>


      


    </section>
    </template>