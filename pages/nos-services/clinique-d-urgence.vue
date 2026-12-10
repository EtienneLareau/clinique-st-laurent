<template>
  <div>
    <section class="masthead" role="" aria-label="Image Description">
      <div class="">
        <div class="wrap-title">
          Clinique d'urgence
        </div>
      </div>
    </section>
    <article class="page-wrap">
      <div class="title-border">
        <h1>Clinique d'urgence</h1>
      </div>
      <div class="paragraph">


        <p class="faux-titre">Ouverture automne 2024</p>
        <p>
          La Clinique Médicale Mères et Monde offre un service de consultations urgentes pour les patients sans médecin
          de famille ou inscrits à
          un autre GMF, via le programme GMF-A. La clinique d'urgence fonctionne
          7 jours par semaine, en journée, et les places sont limitées.
        </p>
        <p>
          Veuillez prendre rendez-vous en composant le <a class="phone" href="tel:811">811</a> ou rendez vous sur le
          site
          du <a class="ici" rel="noreferrer noopener" href="https://rvsq.gouv.qc.ca/accueil/index.html">RVSQ
            (Rendez-vous
            Santé Québec)</a>. Seules les consultations pour des plaies mineures (ex:
          coupure simple à un doigt) sont prises directement en appelant la clinique au <a class="phone"
            href="tel:579-995-0789">579-995-0789</a>.

        </p>
        <p>Les services de consultations urgentes sont assurés par la Régie de l'Assurance Maladie du Québec (RAMQ).</p>




        <!-- 
        Note au programmeur: Mettre le mot RVSQ en hyperlien: https://rvsq.gouv.qc.ca/accueil/index.html
        (https://rvsq.gouv.qc.ca/accueil/index.html) -->

      </div>
    </article>

    <div class="more-grey">
      <img src="~assets/icons/PLA_CliniqueMeresMonde_NormesGraphique_V1_acompleter-3.png" class="flying-logo"></img>

      <div class="dispo-grid">
        <div>
          <img src="~assets/illustrations/wheelchair.svg" alt="">
        </div>
        <div class="more-grey-text-wrap">
          <p>
            Si votre médecin de famille pratique à la clinique, veuillez prendre un rendez-vous urgent via le portail
            patient <a class="ici" rel="noopener noreferrer"
              href="https://gmfmem.portail.medfarsolutions.com/fr/login">ICI</a> ou
            en
            téléphonant à la clinique au <a class="phone" href="tel:579-995-0789">579-995-0789</a>
          </p>
        </div>
      </div>
    </div>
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

li {
  padding-bottom: 5px;
}

p {
  max-width: 100%;
}

img {
  display: block;
  width: 100%;
}

.flying-logo {
  max-width: 200px;
}

.paragraph {
  margin-top: 50px;
}

.title-border {
  border-bottom: 4px solid var(--ligne-pale);
  /* opacity: 0.3; */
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

.more-grey {
  /* border-radius: 20px; */
  padding: 70px 25px 50px;
  background-color: #b4b4b42e;
  margin-top: 0px;
  position: relative;
}

.more-grey-text-wrap {
  /* background-color: red; */
  display: flex;
  align-items: center;
}

.dispo-grid {
  display: grid;
  grid-template-columns: 2fr 3fr;
  gap: 1rem;
  margin: 0 auto 0;
  max-width: 1180px;
  padding: 0 5vw;
}

a.ici {
  font-weight: 700;
  color: var(--main-pale);
  text-decoration: underline;
  font-size: 1.2rem;
  /* letter-spacing: 5px; */
  padding: 0 5px;
}

a.phone {
  color: var(--main-pale);
  font-weight: 700;
  font-size: 1.2rem;
  letter-spacing: 2px;
  white-space: nowrap;
  ;
}

.faux-titre {
  font-size: 1.7rem;
  font-weight: 700;
  padding-bottom: 0;
  margin-bottom: 10px;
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

  .faux-titre {
    font-size: 1.2rem;
    padding-bottom: 0.9rem !important;
  }

  a.phone,
  a.ici {
    font-size: 1rem;
    padding: 0 5px;
  }

  .dispo-grid {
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