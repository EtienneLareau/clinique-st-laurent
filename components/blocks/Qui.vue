<template>
  <div id="a-propos" class="bord">
    <div class="to-the-right-grid">
      <div>
        <h2>Qui sommes-nous</h2>
      </div>

      <div class="contain-text">
        <p>
          Ce projet est né de la rencontre de jeunes médecins de famille
          œuvrant déjà depuis quelques années dans les Laurentides et ayant
          comme désir d’offrir des soins de qualité à la population grandissante des
          Basses-Laurentides.
        </p>
        <p>
          La clinique médicale Mères & Monde a pour mission d’optimiser le
          temps des médecins au bénéfice de l’accès aux soins de santé.
        </p>
        <p>
          Nous accompagnerons les patients, tout au long de leur vie, et ce, dès
          le tout début avec nos services en obstétrique et pédiatrie, en médecine
          générale et même en soins palliatifs et soins à domicile.
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.to-the-right-grid {
  display: grid;
  grid-template-columns: 2fr 3fr;
  gap: 6rem;
  width: 90%;
  max-width: 1660px;
  margin: 0 auto;
  padding: 200px 25px 125px;
}

.bord {
  background-color: hsla(32, 7%, 63%, 0.1);
}

h2 {
  text-align: right;
  font-size: 3.2rem;
  color: var(--bleu);
}


@media only screen and (max-width:1450px) {}

@media only screen and (max-width:1165px) {
  h2 {
    /* text-align: right; */
    font-size: 2.1rem;
  }
}

@media only screen and (max-width:1020px) {

  .to-the-right-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 1rem;
    width: 90%;
    /* max-width: 1660px; */
    margin: 0 auto;
    padding: 150px 25px 125px;
  }

  h2 {
    text-align: center;
    font-size: 2.1rem;
    color: var(--bleu);
  }

  .contain-text {
    max-width: 820px;
    margin: 0 auto;
  }
}




@media only screen and (max-width:620px) {

  h2 {
    text-align: center;
    font-size: 1.2rem;
    color: var(--bleu);
    margin-bottom:25px;
  }
  .to-the-right-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 0rem;
    width: 85%;
    /* max-width: 1660px; */
    margin: 0 auto;
    padding: 80px 0px 50px;
  }
}
</style>