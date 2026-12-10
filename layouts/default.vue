<template>
  <div>
    <!-- <header>
      <DevBanner />
    </header> -->
    <div class="backcolor"></div>
    <nav>
      <!-- <MegaTopBanner /> -->
      <AdressTopBar />
      <Navigation />

      <!-- <MegaTopBanner /> -->
    </nav>
    <main>
      <nuxt />
    </main>
    <!-- <Attention /> -->
    <footer>
      <FooBar />
      <!-- <FooterBar /> -->
    </footer>
  </div>
</template>
<script>
import Attention from '~/components/blocks/Attention.vue'
import MegaTopBanner from '~/components/ui/MegaTopBanner.vue'
import DevBanner from '~/components/blocks/DevBanner.vue'
import Nav from '~/components/ui/Nav.vue'
import Foo from '~/components/ui/Foo.vue'
import FooBar from '~/components/ui/FooBar.vue'
import FooterBar from '~/components/ui/FooterBar.vue'
import Navigation from '~/components/ui/Navigation.vue'
import AdressTopBar from '~/components/ui/AdressTopBar.vue'
export default {
  components: {
    Nav, Foo, DevBanner, Navigation, FooBar, FooterBar, AdressTopBar, MegaTopBanner, Attention
  },
  head() {
    return {
      link: [
        {
          rel: 'canonical',
          href: 'https://cliniquemeresetmonde.ca' + this.$route.path
        }
      ]
    }
  }
}
</script>

<style scoped>
/* .backcolor {
  position: absolute;
  width:50%;
  height:100%;
  background-color: var(--orange);
  top:0;
  left:0%;
} */
/* footer {
    width:100%;
    height: 50px;
    background-color: #a0fff0;
  } */
</style>