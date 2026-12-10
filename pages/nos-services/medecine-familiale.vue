<template>
  <div>
    <section class="masthead" role="" aria-label="Image Description">
      <div class="">
        <div class="wrap-title">
          Médecine familiale
        </div>
      </div>
    </section>
    <article class="page-wrap">
      <div class="title-border">
        <h1>Médecine familiale</h1>
      </div>
      <div class="paragraph">
        <p>Votre médecin ou IPSPL pratique à la Clinique Médicale Mères et Monde et vous voulez prendre rendez-vous avec
          lui/elle. Lisez bien ce qui suit pour mieux orienter votre choix de plage de rendez-vous.</p>
      </div>


      <div class="grid-choix-list">
        <div>
          <div>
            <img src="" alt="">
          </div>
          <div>
            <div class="hard-color">
              <p class="title">
                SUIVI RAPIDE
              </p>
            </div>
            <div class="med-color">

              <p>
                Pour une seule raison de consultation simple<br>
                <small>Courte durée de rendez-vous (moins de 15 min.)</small>
              </p>
            </div>
            <div class="light-color">
              <p>Rendez-vous disponibles dans un délai rapproché</p>


            </div>
            <div class="bottom-color">
              <p>Exemple:</p>
              <ul>
                <li>- Suivi d'une seule condition de santé qui est déjà connue de votre médecin (hypertension, diabète,
                  cholesterol, TDAH, dépression ou anxiété, etc.)</li>
                <li>- Suivi CNESST/SAAQ</li>
                <li>- Suivi d'arrêt de travail ou de retour progressif au travail</li>
                <li>- Problématique de santé nouvelle et mineure (infection urinaire, bronchite, pharyngite, entorse
                  lombaire, vaginite, etc.)</li>
                <li>- Ajustement ou renouvellement d’un seul médicament</li>
              </ul>
            </div>
          </div>
        </div>
        <div>
          <div>
            <img src="" alt="">
          </div>
          <div>
            <div class="hard-color-blue steel-blue">
              <p class="title">
                CONSULTATION
              </p>
            </div>
            <div class="med-color-blue steel-blue">
              <p>
                Pour plus d'une raisons de consultation ou une consultation complexe
                <small>Durée : 30 minutes</small>
              </p>
            </div>
            <div class="light-color-blue steel-blue">
              <p>Rendez-vous offerts dans un délais variable, selon le besoin</p>

            </div>
            <div class="bottom-color-blue steel-blue">
              <p>Exemple:</p>
              <ul>
                <li>Suivi annuel ou périodique (incluant les examens préventifs)</li>
                <li>

                  - Suivi de plusieurs conditions de santé lors du même rendez-vous</li>
                <li>

                  - Ajustement ou renouvellement de plusieurs médicaments</li>
                <li>

                  - Évaluation pour un trouble de santé mentale (humeur dépressive, anxiété, TDAH etc)</li>
                <li>

                  - Suivi de douleur chronique</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </article>
  </div>
</template>

<style scoped>
h1 {
  font-family: var(--mont);
  font-weight: 600;
  font-size: 2.8rem;
  color: var(--main-dark-2);
  padding-bottom: 8px;
}

.title-border {
  border-bottom: 4px solid var(--ligne-pale);
  /* opacity: 0.3; */
}

h3 {
  color: var(--main);
  font-family: var(--mont);
  font-size: 1.6rem;
}

ul {
  padding-left: 20px;
}

li {
  padding-bottom: 20px;
}

p {
  max-width: 100%;
}

.paragraph {
  margin-top: 50px;
}

.title-border {
  border-bottom: 4px solid var(--ligne-pale);
  /* opacity: 0.3; */
}

.grid-choix-list {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
}

.grid-choix-list p {
  font-size: 1.1rem;
  padding-bottom: 0;
  margin-bottom: 0;
}

.grid-choix-list li {
  font-size: 1.1rem;
}

.title {
  font-weight: 600;
}

.hard-color {
  background-color: orange;
  padding: 25px
}

.med-color {
  background-color: rgba(255, 166, 0, 0.775);
  padding: 25px;
}

.light-color {
  background-color: rgba(255, 166, 0, 0.458);
  padding: 25px;
}

.bottom-color {
  background: rgb(255, 197, 0);
  background: linear-gradient(180deg, rgba(255, 197, 0, 0.2749693627450981) 0%, rgba(255, 255, 255, 1) 82%);
  padding: 25px;
}

.hard-color-blue {
  background-color: #003865ce;
  padding: 25px
}

.med-color-blue {
  background-color: #0038659c;
  padding: 25px;
}

.light-color-blue {
  background-color: #00386572;
  padding: 25px;
}

.bottom-color-blue {
  background: #003865;
  background: linear-gradient(180deg, rgba(0, 56, 101, 0.232) 0%, rgba(255, 255, 255, 1) 82%);
  padding: 25px;
}










.grid-liste {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0rem 6rem;
}

.sub {
  font-weight: 600;
  padding: 10px 0 5px;
}

.score {
  font-weight: 400;
  padding-bottom: 8px !important;
  margin-bottom: 16px;
}

.masthead {
  background: url('~assets/images/piq.jpg') no-repeat center right;
  background-size: cover;
}




@media only screen and (max-width:1024px) {
  a {
    font-size: 1.1rem;
  }
}

@media only screen and (max-width: 820px) {
  h1 {
    margin-bottom: 0px;
  }

  a {
    width: fit-content;
  }

  .grid-choix-list {
    grid-template-columns: 1fr;
  }
}

@media only screen and (max-width: 734px) {


  h1 {
    font-size: 8vw;
    margin-bottom: 0rem;
    font-weight: 500 !important;
    font-family: var(--sophia);
    /* line-height: 1.21; */
  }

  button {
    padding: 12px 20px 12px;
    margin: 0;
    text-decoration: none;
    color: #ffffff;
    font-size: 0.9rem;
    line-height: 1.4;
    font-weight: 600;
    cursor: pointer;
    text-align: center;
    -webkit-appearance: none;
    -moz-appearance: none;
  }

  a {
    /* background: none;
        border: 2px solid var(--main-grey); */
    font-size: 18px;
    /* color: var(--main-grey); */
    margin-top: 0px;
    font-weight: 600;
    transition: 250ms;
    font-size: 1rem;
    padding: 8px 10px 8px;
    border-radius: 3px;
  }


  p,
  li {
    font-size: 1rem;
  }


  h1 {
    font-size: 1.2rem;
    font-weight: 500;
    padding-bottom: 15px;
  }

  .page-wrap {
    padding: 50px 0 50px
  }

  .page-wrap p {
    padding-bottom: 26px;
    margin-bottom: 0;
  }

  .score {
    font-weight: 400;
    padding-bottom: 14px !important;
  }

  ul {
    padding-left: 21px;
  }

  li {
    padding-bottom: 10px;
  }

  li {
    padding-bottom: 5px;
  }

  .grid-liste {
    display: grid;
    grid-template-columns: 1fr;
    gap: 0rem 0rem;
  }
}
</style>