<template>
  <div id="facturant">
    <div class="content">
      <div>
        <h2>
          Pourquoi venir travailler avec nous
        </h2>
      </div>


      <div class="liste-pq-grid">
        <div class="card">
          <img class="card-img" src="~assets/images/prevost.svg" alt="">
          <p>Située à Prévost, près de la route 117 et de l’autoroute 15 (Voisin du
            Canac).</p>
        </div>
        <div class="card">
          <div class="card-img-slot"><img class="card-img-deux" src="~assets/images/wo.svg" alt=""><img
              class="card-img-deux" src="~assets/images/men.svg" alt="" /></div>

          <p>GMF (groupe de médecine familiale) regroupant plusieurs
            professionnels où le travail interdisciplinaire est valorisé.</p>
          <!-- <p class="grey">Consultez la liste des professionnels</p> -->
          <!-- <div class="cercle">
              <div class="cercle-more"></div>
              <img class="card-img-more" src="~assets/images/exclam.svg" alt=""/>
            </div> -->

          <!-- <p> Médecins omnipraticiens ayant une expertise en médecine
            familiale, obstétrique, pédiatrie, hospitalisation, urgence et soins
            palliatifs, Infirmier/infirmières cliniciennes et auxiliaires
            Infirmières praticiennes spécialisées en première ligne (IPSPL)
            Pharmacien, pharmacienne
            Travailleur/euse social/e
            Médecins spécialistes</p> -->
        </div>
        <div class="card">
          <img class="card-img" src="~assets/images/optin.svg" alt="">
          <p> Technologies et environnement de travail réfléchis pour optimiser le
            temps du médecin et vous permettre de pratiquer une médecine de
            qualité.</p>
          <!-- <p>Différents types de bureaux disponibles conçus spécifiquement
            pour des pratiques en médecine familiale, obstétrique/pédiatrie
            ou urgence ambulatoire</p> -->
        </div>
        <div class="card">
          <img class="card-img" src="~assets/images/office.svg" alt="">
          <p>Prix de location concurrentiels et adaptés à VOTRE pratique (mixte,
            temps partiel, temps plein)</p>
        </div>
        <div class="card">
          <img class="card-img" src="~assets/images/pop.svg" alt="">
          <p>Désir d’offrir des soins de qualité et d’être accessible à la population</p>
        </div>

        <div class="card">
          <img class="card-img" src="~assets/images/bureau.svg" alt="">
          <p>Différents types de bureaux disponibles conçus spécifiquement pour des pratiques en médecine familiale,
            obstétrique/pédiatrie ou urgence ambulatoire.</p>
        </div>
      </div>
      <!-- <div class="end">
        <p>
          Vous êtes nouveau facturant ou déjà en pratique et seriez intéressé à travailler en GMF ? Faites partie
          de l'équipe et réservez votre place.<br class="colle"> <a href="mailto:cmmm.gmfprevost@outlook.com?subject=Je suis un nouveau facturant ou déjà en pratique et j'aimerais faire partie de l'équipe.&body=Bonjour,">Contactez-nous</a>
        </p>
      </div> -->
    </div>
  </div>
</template>

<style scoped>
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
  margin-bottom: 0.8rem;
  color: var(--text-grey);
}

ul>li>ul>li::before {
  content: "-";
  color: var(--orange);
  font-weight: bold;
  display: inline-block;
  width: 1.2rem;
  margin-left: -1.2rem;
}

.end {
  margin-top: 70px;
}
/* 
.end>p {
  box-shadow: 0 0 50px rgba(255, 157, 0, 0.167);
  box-shadow: 0 0 50px hsla(207, 100%, 20%, 0.168)
} */



.content h2,
.content p {
  text-align: center;
}

.content h2 {
  font-size: 3.2rem;
  color: var(--bleu);
  margin-bottom: 6rem;
}

.content p {
  max-width: 650px;
  margin: 0 auto 0px;
}

.content a {
  /* font-size: 1.4rem; */
  color: var(--orange);
  font-weight: 600;
}

.grey {
  color: var(--grey);
  font-style: italic;
  text-decoration: underline;
  font-size: 1rem;
}

.content {
  margin: 0px auto;
  padding: 200px 25px 125px;
  width: 90%;
}

.liste-pq-grid {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 0rem 2rem;
  width: 100%;
  max-width: 1860px;
  margin: 50px auto 0;
}

.card {
  padding: 1.4rem;
  border-radius: 12px;
  transition: 300ms ease-in-out;
  /* cursor: pointer; */
}

.card-img {
  width: 100%;
  /* max-width: 100px; */
  max-height: 100px;
  left: 50%;
  transform: translateX(-50%);
  margin-bottom: 20px;
  position: relative;
}

.card-img-deux {
  width: 100%;
  max-width: 100px;
  max-height: 100px;
  margin-bottom: 20px;
  position: relative;
}

.cercle {
  position: relative;
}

.cercle-more {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  width: 55px;
  height: 55px;
  background-color: hsla(32, 7%, 63%, 0.1);
  border-radius: 1000px;

}

.card-img-more {
  width: 100%;
  max-width: 30px;
  max-height: 30px;
  left: 50%;
  top: 10px;
  transform: translateX(-50%);
  margin-bottom: 0px;
  position: relative;
}

.card-img-slot {
  max-width: 200px;
  left: 50%;
  position: relative;
  transform: translateX(-50%);
}

.card:hover {
  /* background-color: hsla(32, 7%, 63%, 0.1);
  box-shadow: 0 10px 0 var(--orange);
  transform: translateY(-12px); */
  box-shadow: 0 0 50px rgba(255, 157, 0, 0.167);
}

p {
  text-align: center;
  margin-bottom: 0;
}


@media only screen and (max-width:1165px) {
  .colle {
    display: none;
  }

  .content {
    margin: 0px auto 50px;
    padding: 150px 25px 25px;
    width: 90%;
  }

  .content h2,
  .content p {
    text-align: center;
  }

  .content h2 {
    font-size: 2.1rem;
    color: var(--bleu);
  }

  .content p {
    max-width: 650px;
    margin: 0 auto 0px;
  }

  .content a {
    /* font-size: 1.23rem; */
    color: var(--orange);
    font-weight: 600;
  }

  .liste-pq-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1rem 2rem;
    width: 100%;
    /* max-width:1860px; */
    margin: 50px auto 0;
  }

  .card {
    padding: 1.4rem;
    border-radius: 12px;
    transition: 300ms ease-in-out;
    cursor: pointer;
  }

  .card-img {
    width: 100%;
    /* max-width: 100px; */
    max-height: 100px;
    left: 50%;
    transform: translateX(-50%);
    margin-bottom: 20px;
    position: relative;
  }

  .card-img-deux {
    width: 100%;
    max-width: 100px;
    max-height: 100px;
    margin-bottom: 20px;
    position: relative;
  }

}


@media only screen and (max-width:860px) {

  .content {
    margin: 0px auto 50px;
    padding: 100px 0px 25px;
    width: 90%;
  }

  .liste-pq-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0.2rem;
    width: 100%;
    /* max-width:1860px; */
    margin: 50px auto 0;
  }

}

@media only screen and (max-width:690px) {

  .liste-pq-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 1rem 0.5rem;
    width: 100%;
    /* max-width:1860px; */
    margin: 50px auto 0;
  }

  .card {
    padding-left: 10%;
    padding-right:10%;
    box-shadow: 0 0 50px rgba(255, 157, 0, 0.167);
  }
  .content h2 {
    margin-bottom:45px;
  }
}

@media only screen and (max-width:620px) {
  /* h2 {
    margin-bottom:1.2rem;
  } */
  .content {
    margin: 0px auto 50px;
    padding: 80px 0px 0px;
    width: 90%;
  }

  .content h2,
  .content p {
    text-align: center;
  }

  .content h2 {
    font-size: 1.2rem;
    color: var(--bleu);
    margin-bottom:0rem;
  }

  .content p {
    max-width: 650px;
    margin: 0 auto 0px;
  }

  .content a {
    /* font-size: 1.23rem; */
    color: var(--orange);
    font-weight: 600;
  }


.end {
  margin-top: 30px;
  border-top: none;
  /* border-bottom: 1px solid var(--bleu); */
  padding: 20px 0 0;
}


.end p {
    padding-left: 10%;
    padding-right: 10%;
  }

  .liste-pq-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 0.5rem 0.5rem;
    gap:1rem;
    width: 100%;
    /* max-width:1860px; */
    margin: 30px auto 0;
  }

  .card {
    padding: 1.4rem 10%;
    border-radius: 12px;
    transition: 300ms ease-in-out;
    cursor: pointer;
    box-shadow: 0 0 15px rgba(255, 157, 0, 0.167);
  }

  .card-img {
    width: 100%;
    /* max-width: 100px; */
    max-height: 70px;
    left: 50%;
    transform: translateX(-50%);
    margin-bottom: 14px;
    position: relative;
  }

  .card-img-deux {
    width: 100%;
    max-width: 70px;
    max-height: 70px;
    margin-bottom: 20px;
    position: relative;
  }


  .grey {
    color: var(--grey);
    font-style: italic;
    text-decoration: underline;
    font-size: 0.95rem;
  }

  /* 
  li {
    font-size: 1.1rem;
    margin-bottom: 22px;
    letter-spacing: 0.1px;
    color: var(--text-grey);
    line-height: 1.5;
    font-weight: 400;
    list-style-type: none;
  } */
  /* 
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

  } */
  /* 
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
  } */
}
</style>
