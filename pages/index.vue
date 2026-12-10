<template>
  <div>
    <!-- <SuperTopBanner /> -->
    <TheHero />
    <TheIntro />
    <!-- <Hero /> -->
    <!-- <Annonce /> -->
    <!-- <Qui /> -->
    <!-- <Equipe /> -->
    <!-- <PQ /> -->
    <!-- <NouveauFact /> -->
    <CommentPrendreRdv />

    <!-- <PQVERDEUX /> -->
    <!-- <Cv /> -->
    <TheHeroRhume />
    <!-- <Fetes /> -->
  </div>
</template>


<script>
import SuperTopBanner from '~/components/ui/SuperTopBanner.vue'
import Hero from '~/components/blocks/Hero.vue'
import Fetes from '~/components/blocks/Fetes.vue'
import TheHero from '~/components/blocks/TheHero.vue'
import TheHeroRhume from '~/components/blocks/TheHeroRhume.vue'
import TheIntro from '~/components/blocks/TheIntro.vue'
import Annonce from '~/components/blocks/Annonce.vue'
import Qui from '~/components/blocks/Qui.vue'
import CommentPrendreRdv from '~/components/blocks/CommentPrendreRdv.vue'
import PQVERDEUX from '~/components/blocks/PQVERDEUX.vue'
import Cv from '~/components/blocks/Cv.vue'
export default {
  components: {
    SuperTopBanner,
    Hero,
    TheHero,
    TheIntro,
    Annonce,
    CommentPrendreRdv,
    Qui,
    PQVERDEUX,
    Cv,
    Fetes,
    TheHeroRhume,
  }
}
</script>

<style scoped>
section {
  background-size: cover;
  min-height: 100vh;
  display: flex;
  /* align-items: center; */
  justify-content: center;
  /* border-width: 20px 20px 20px; */
  box-sizing: border-box;
  /* border-style: solid; */
  /* border-color: #123962; */
  /* background-color: var(--blue); */
  /* border-top: 50px solid #a0fff0; */
}

.wha {
  background-color: #fff;
  width: calc(100% - 40px);
  min-height: calc(100vh - 40px);
  display: flex;
  /* align-items: center; */
  justify-content: center;
  border-radius: 0 0 12px 12px;
  /* border-radius: 200px 0 200px 0; */
}


.title,
.subtitle,
.revo {
  text-align: center;
  /* padding: 1em; */
  font-weight: 500;
  font-size: 2rem;
  margin-top: 30px;
  margin-left: -5%;
  color: var(--blue);
}

.title {
  font-size: 2rem;
  padding-bottom: 0rem;
  margin-bottom: 0;
  letter-spacing: 2px;
}

.subtitle {
  font-size: 1.6rem;
  letter-spacing: 2px;
  /* padding-bottom: 3em; */
}

.happy {
  position: relative;
  left: 50%;
  transform: translateX(-50%);
  max-width: 150px;
  width: 100%;
}

.spin {
  position: relative;
  left: 50%;
  transform: translateX(-50%) rotate(180deg);
  top: -100px;
  width: 30px;
}

.grid-message-titre {
  display: grid;
  grid-template-columns: 4fr 1fr;
  gap: 2.5rem;
  padding: 50px 0;
  margin: 0 auto;
  width: 60%;
}

.grid-message-titre h2 {
  font-weight: 300;
  line-height: 1.3;
  font-size: 1.9rem;
  margin-bottom: 11px;
  letter-spacing: 2px;
}

.grid-message-titre p {
  font-size: 1.5rem;
  line-height: 1.5;
  font-weight: 300;
  color: rgb(47, 47, 47);
  letter-spacing: 2px;
}

img {
  width: 100%;
  height: auto;
}

.img-right {
  grid-template-columns: 4fr 1fr;
  grid-template-areas: 'wo-txt wo-img';
}

.wo-txt {
  grid-area: wo-txt;
}

.wo-img {
  grid-area: wo-img;
}

.img-left {
  grid-template-columns: 1fr 4fr;
}

.img-center {
  grid-template-columns: 4fr 4fr;
  grid-template-areas: 'welc-txt welc-img';
}

.welc-txt {
  grid-area: welc-txt;
}

.welc-img {
  grid-area: welc-img;
}

.grid-grow {
  width: 80% !important;
}

.maxim {
  max-width: 120px;
  position: relative;
  float: right;
  transform: rotateY(180deg);
}

.welc {
  display: flex;
  align-items: center;
  justify-content: center;
}

.welc>img {
  max-width: 400px;
}

@-webkit-keyframes fly {
  0% {
    -webkit-transform: translateY(0) translateX(-50%) rotate(180deg);
  }

  50% {
    -webkit-transform: translateY(50px) translateX(-50%) rotate(180deg);
  }

  100% {
    -webkit-transform: translateY(0px) translateX(-50%) rotate(180deg);
  }
}

.fly {
  -webkit-animation: fly;
  -webkit-animation-duration: 3s;
  -webkit-animation-iteration-count: infinite;
  -webkit-animation-timing-function: ease-in-out;
}

/* other css prefixes stuff */

@media only screen and (max-width: 620px) {

  .grid-message-titre {
    display: grid;
    grid-template-columns: 1fr;
    gap: 1.5rem;
    padding: 50px 0;
    margin: 0 auto;
    width: 90%;
  }

  .grid-message-titre h2 {
    font-weight: 300;
    line-height: 1.3;
    font-size: 1.3rem;
    margin-bottom: 11px;
    letter-spacing: 2px;
  }

  .grid-message-titre p {
    font-size: 1.1rem;
    line-height: 1.5;
    font-weight: 300;
    color: rgb(47, 47, 47);
    letter-spacing: 2px;
  }

  .img-right {
    grid-template-columns: 1fr;
    grid-template-areas:
      'wo-img'
      'wo-txt';
  }

  .img-left {
    grid-template-columns: 1fr;
  }

  .img-center {
    grid-template-columns: 1fr;
    grid-template-areas:
      'welc-img'
      'welc-txt';
  }

  .women {
    width: 80px;
    float: right;
  }

  .men {
    width: 60px;
  }

  .welc {
    display: block;
  }

  .welcome {
    width: 110px;
    float: right;
  }

  .grid-grow {
    width: 90% !important;
  }

  .revo {
    text-align: center;
    font-size: 4.5vw;
  }
}
</style>
