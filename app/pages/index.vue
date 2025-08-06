<template>
  <div>
    
    <!-- <Headers /> -->
     <Navline/>
    <Navbar />
    
    <section id="home">
    <Home/>
    </section>
    <section id="about">
    <About/>
    </section>
    <Secondsec/>
    <section id="service">
    <Services/>
    </section>
    <section id="appontment">
    <Appontment/>
    </section>
    <section id="department">
      <Departments/>
      </section>
      <section id="doctors">
    <Doctors/>
      </section>
    <!-- <Slide/> -->
    <Gailary/>
    <Swiper/>
    <Map/>
    <Footer/>
  </div>
</template>

 <script setup>
// import Headers from '~/components/Headers.vue';
import Navline from '~/components/Navline.vue';
import Navbar from '../components/Navbar.vue';
import Home from '~/components/Home.vue';
import About from '~/components/About.vue';

import Secondsec from '~/components/Secondsec.vue';
import Services from '../components/Services.vue';
import Departments from '~/components/Departments.vue';
import Doctors from '~/components/Doctors.vue';
import Gailary from '~/components/Gailary.vue';
import Swiper from '~/components/Swiper.vue';
import Map from '~/components/Map.vue';
import Footer from '~/components/Footer.vue';

</script>