<template>
  <div>
    <div class="qui-block">
      <h2>Notre équipe</h2>
      <div class="team">
        <div>
          <div>
            <img src="~assets/images/av1.png" alt="">
            <p class="nom">Anakin Lavoie</p>
            <p class="job">Urologue</p>
          </div>
        </div>
        <div>
          <div>
            <img src="~assets/images/av2.png" alt="">
            <p class="nom">Anakin Lavoie</p>
            <p class="job">Urologue</p>
          </div>
        </div>
        <div>
          <div>
            <img src="~assets/images/av1.png" alt="">
            <p class="nom">Anakin Lavoie</p>
            <p class="job">Urologue</p>
          </div>
        </div>
        <div>
          <div>
            <img src="~assets/images/av2.png" alt="">
            <p class="nom">Anakin Lavoie</p>
            <p class="job">Urologue</p>
          </div>
        </div>

      </div>
    </div>
  </div>
</template>

<style scoped>
.qui-block {
  width: 90%;
  max-width: 1040px;
  padding: 100px 25px;
  margin: 0 auto;
}

.team {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 1fr;
  gap: 2rem;
  width: 100%;
  max-width: 1450px;
  margin: 0 auto;
}

.team>div>div {
  /* background-color: var(--orange); */
}

img {
  width: 100%;
  height: auto;
  border-radius: 1000px;
  border: 10px dotted var(--orange);
}

p {
  text-align: center;
  margin-bottom: 4px;
  color: var(--blue);
}

.nom {
  font-weight: 500;
}


@media only screen and (max-width:620px) {
  .qui-block {
  width: 86%;
  max-width: 1040px;
  padding: 30px 0px;
  margin: 0 auto;
}
.team {
  display: grid;
  grid-template-columns:1fr 1fr;
  gap: 2rem;
  width: 100%;
  max-width: 1450px;
  margin: 0 auto;
}
}
</style>