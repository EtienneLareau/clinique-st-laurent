<template>
  <div id="facturant">
    <div class="to-the-left-grid">
      <div>
        <h2>
          Pourquoi venir travailler avec nous ?
        </h2>
        <div class="liste-pq">
          <ul class="list">
            <li>Située à Prévost, près de la route 117 et de l’autoroute 15 (Voisin du
              Canac)
            </li>
            <li>GMF (groupe de médecine familiale) regroupant plusieurs
              professionnels où le travail interdisciplinaire est valorisé :
              <ul>
                <li>Médecins omnipraticiens ayant une expertise en médecine
                  familiale, obstétrique, pédiatrie, hospitalisation, urgence et soins
                  palliatifs</li>
                <li>Infirmier/infirmières cliniciennes et auxiliaires</li>
                <li>Infirmières praticiennes spécialisées en première ligne (IPSPL)</li>
                <li>Pharmacien, pharmacienne</li>
                <li>Travailleur/euse social/e </li>
                <li>Médecins spécialistes</li>
                <!-- <li>
                Et plus encore … </li> -->
              </ul>
            </li>
            <li>
              Technologies et environnement de travail réfléchis pour optimiser le
              temps du médecin et vous permettre de pratiquer une médecine de
              qualité. <ul>
                <li>Différents types de bureaux disponibles conçus spécifiquement
                  pour des pratiques en médecine familiale, obstétrique/pédiatrie
                  ou urgence ambulatoire
                </li>
              </ul>
            </li>
            <li>
              Prix de location concurrentiels et adaptés à VOTRE pratique (mixte,
              temps partiel, temps plein)
            </li>
            <li> Désir d’offrir des soins de qualité et d’être accessible à la population</li>
          </ul>
        </div>
      </div>
      <!-- <div id="right-img-pq">
        
      </div> -->
    </div>
  </div>
</template>

<style scoped>

img {
  width: 100%;
  height: auto;
}

h2 {
  font-size: 3.2rem;
}


ul {
  padding-left: 18px;
  font-weight: 600;
}

ul>li {
  margin-bottom: 1.5rem;
}

ul>li>ul {
  margin-top: 1.8rem;
  margin-bottom: 1.8rem;
  color: var(--text-grey);
  font-weight: 600;
  list-style: none !important;
  /* background-color: hsla(32, 7%, 63%, 0.1); */
}

ul>li>ul>li {
  margin-bottom:0.8rem;
  color:var(--text-grey);
}

ul>li>ul>li::before {
  content: "-";
  color: var(--orange);
  font-weight: bold;
  display: inline-block;
  width: 1.2rem;
  margin-left: -1.2rem;
}

/* 
.list>li::before {
  content: "";
  background-image: url('~assets/icons/PLA_CliniqueMeresMonde_NormesGraphique_V1_acompleter-3.png');
  background-size: contain;
  display: inline-block;
  width: 0.8em;
  height: 0.8em;
  position: relative;
  top: 0.1rem;
  margin-right: 0.2rem;
  margin-left: -1.5em;
} */


/* 
ul>li>ul>li {
  list-style-type: square;
  line-height:1.4;
  color: var(--orange);
  font-weight: 500;
  margin-bottom: 13px;
  color: var(--text-grey);
} */




@media only screen and (max-width:620px) {


  li {
    font-size: 1.1rem;
    margin-bottom: 22px;
    letter-spacing: 0.1px;
    color: var(--text-grey);
    line-height: 1.5;
    font-weight: 400;
    list-style-type: none;
  }

  .list>li::before {
    content: "";
    background-image: url('~assets/icons/PLA_CliniqueMeresMonde_NormesGraphique_V1_acompleter-3.png');
    background-size: contain;
    background-repeat: no-repeat;
    display: inline-block;
    width: 0.6em;
    height: 0.6em;
    position: relative;
    top: 0.1rem;
    margin-right: 0.2rem;
    margin-left: -1.5em;

  }

  ul {
    padding-left: 25px;
  }

  ul>li {}

  ul>li>ul {
    margin-top: 30px;
    padding-left: 10px;
  }

  ul>li>ul>li {
    list-style-type: disc;
    color: var(--orange);
    font-weight: 500;
    padding-left: 0;
  }
}
</style>