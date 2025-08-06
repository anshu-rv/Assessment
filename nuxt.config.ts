// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from "@tailwindcss/vite";
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['~/assets/css/main.css',
    '@fortawesome/fontawesome-free/css/all.min.css',
    'glightbox/dist/css/glightbox.css'
  ],
  
  vite: {
    plugins: [
      tailwindcss(),
    ],
  },
    app: {
    head: {
      title: 'MediLab',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { id: 'description', name: 'description', content: 'MediLab website clone using Nuxt.js' }
      ],
      link: [
        { rel: 'stylesheet', href: 'https://cdn.jsdelivr.net/npm/bootstrap@5.0.2/dist/css/bootstrap.min.css' },
        { rel: 'stylesheet', href: 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.3/css/all.min.css' },
        
        // { rel: 'stylesheet', href: '/css/style.css' }
      ]
    }
  }
  
})
