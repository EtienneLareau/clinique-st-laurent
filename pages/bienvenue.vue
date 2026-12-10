<template>
  <div>
    <div>
      <h1>
        BIENVENUE CHEZ NOUS
      </h1>
    </div>
    <div class="hyver">
      <VideoPlayer src="https://www.youtube.com/watch?v=-z-XOx0R6ZI" preload />
      <!-- <VideoPlayer src="https://www.youtube.com/watch?v=4shi8t9BzjE" preload /> -->
      <!-- <VideoPlayer src="https://www.youtube.com/watch?v=8Eu5uOVVkiY" preload /> -->
    </div>
    <div class="hyver-trois">
      <VideoPlayer src="https://www.youtube.com/watch?v=-z-XOx0R6ZI" preload />
      <VideoPlayer src="https://www.youtube.com/watch?v=DkX91_oNFV0" preload />
      <VideoPlayer src="https://www.youtube.com/watch?v=xTWxbKkzYP8" preload />
    </div>
  </div>

</template>

<script>
import VideoPlayer from 'nuxt-video-player'
require('nuxt-video-player/src/assets/css/main.css')

export default {

  components: {
    VideoPlayer
  }
}
</script>

<style scoped>
h1 {
  font-size: 4rem;
  text-align: center;
  font-weight: 200;
  padding: 200px 0 70px;
}

.hyver {
  width: 90%;
  max-width: 1480px;
  margin: 0 auto 100px;
  display: grid;
  /* grid-template-columns: repeat(3, 1fr); */
  grid-template-columns: 1fr;
  gap: 1rem;
}

.hyver-trois {
  width: 90%;
  max-width: 1480px;
  margin: 0 auto 100px;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  /* grid-template-columns: 1fr; */
  gap: 1rem;
}

@media only screen and (max-width: 1018px) {
  h1 {
    padding: 100px 0 40px;
  }

  .hyver {
    width: 90%;
    margin: 0 auto 50px;
    grid-template-columns: 1fr;
    gap: 2rem;
  }
}

@media only screen and (max-width:700px) {
  h1 {
    font-size: 1.5rem;
  }

  .hyver-trois {
    grid-template-columns: 1fr;
  }
}
</style>