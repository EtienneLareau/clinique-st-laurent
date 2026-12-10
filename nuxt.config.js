export default {
  /*
   ** Nuxt target
   ** See https://nuxtjs.org/api/configuration-target
   */
  target: 'static',

  // https://nuxtjs.org/api/configuration-modern/
  modern: process.env.NODE_ENV === 'production',
  /*
   ** Headers of the page
   */
  head: {
    htmlAttrs: {
      lang: 'fr-CA',
    },

    title: 'Clinique Le St-Laurent | Cabinet de Psychologie',
    meta: [
      { charset: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      {
        hid: 'description',
        name: 'description',
        content:
          "Le Saint-Laurent – Cabinet de Psychologie regroupe des professionnels membres d'ordres reconnus (psychologues, nutritionnistes, conseillers en orientation, travailleurs sociaux) offrant des évaluations et des thérapies individuelles, de couple, familiales ou de groupe pour adolescents, adultes et aînés, sans référence médicale et avec reçus pour assurances",
      },
      { name: 'theme-color', content: '#333333' },
      { name: 'msapplication-TileColor', content: '#2b5797' },
    ],
    link: [
      {
        rel: 'apple-touch-icon',
        sizes: '180x180',
        href: '/apple-touch-icon.png',
      },
      {
        rel: 'icon',
        type: 'image/png',
        sizes: '32x32',
        href: '/favicon-32x32.png',
      },
      {
        rel: 'icon',
        type: 'image/png',
        sizes: '16x16',
        href: '/favicon-16x16.png',
      },
      { rel: 'manifest', href: '/site.webmanifest' },
      { rel: 'mask-icon', href: '/safari-pinned-tab.svg', color: '#5bbad5' },

      { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
      { rel: 'stylesheet', href: 'https://use.typekit.net/iww5rtz.css' },
    ],
  },
  /*
   ** Customize the progress bar color
   */
  loading: { color: '#3B8070' },
  /*
   ** Load categories and vendors
   */
  plugins: ['~/plugins/sanity-image-builder'],
  /** Auto import components
   ** See https://nuxtjs.org/api/configuration-components
   */
  components: true,
  /*
   ** Nuxt.js dev-modules
   */

  modules: [
    [
      'nuxt-gmaps',
      {
        key: 'AIzaSyCDqyjqHQsVoK0DcLkprD4KTUIuZMKwGIM',
        //you can use libraries: ['places']
      },
    ],
    // '@nuxtjs/sitemap',
  ],

  buildModules: ['@nuxtjs/sanity', '@nuxtjs/snipcart'],
  /*
   ** Global CSS
   */
  css: ['~/css/global.css'],
  /*

   ** Build configuration
   */
  build: {},

  // https://sanity.nuxtjs.org
  sanity: {
    projectId: 'ru2xdibx',
    minimal: true,
    useCdn: false,
    dataset: 'production',
  },

  snipcart: {
    key: 'ODRkNmJhZDktOTk5YS00Y2Y1LTk5Y2ItMTkzNTlkZTYxNzhmNjM2NTk1NTI2OTgyMTc1MTUy',
  },
  generate: {
    fallback: true,
    crawler: true,
  },

  // router: {
  //   scrollBehavior(to) {
  //     if (to.hash) {
  //       return window.scrollTo({
  //         top: document.querySelector(to.hash).offsetTop + window.innerHeight,
  //         behavior: 'smooth'
  //       })
  //     }
  //     return window.scrollTo({ top: 0, behavior: 'smooth' })
  //   }
  // }
}
