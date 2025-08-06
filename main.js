import 'swiper/css';
import 'swiper/css/pagination';

import Swiper from 'swiper';
import 'swiper/css';
import 'swiper/css/pagination';
import { Pagination, Autoplay } from 'swiper/modules';

new Swiper('.mySwiper', {
  modules: [Pagination, Autoplay],
  loop: true,
  speed: 600,
  autoplay: {
    delay: 5000,
  },
  slidesPerView: 1,
  spaceBetween: 20,
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },
});
