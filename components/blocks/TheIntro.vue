<template>
  <div class="relative">
    <!-- <img src="~assets/icons/PLA_CliniqueMeresMonde_NormesGraphique_V1_acompleter-3.png" class="flying-logo"></img> -->
    <!-- <div class="brown-block"></div> -->
    <article class="grid-2-to-3">
      <div class="center-by-margin">
        <p>
          Notre approche consiste à vous aider à trouver des solutions spécifiques aux difficultés que vous pouvez
          rencontrer dans votre quotidien. Chaque client pris en charge à la clinique est reconnu comme une personne
          unique et singulière.
        </p>
        <P>Si vous en ressentez le besoin, vous pourrez aborder tous les domaines de votre vie, tant privée que
          professionnelle.</P>
        <!-- <p>La clinique Médicale Mères & Monde propose un modèle de pratique dynamique avec une intégration adaptée de la
          pluralité des soins de première ligne. Nous nous distinguons par le principe de "la bonne consultation au bon
          moment avec le bon professionnel".</p>
        <p>Cela est rendu possible grâce à la collaboration entre les différents
          professionnels, mais également avec celle des patients qui contribuent activement au succès de ce modèle. De
          plus, la clinique contient plusieurs sections distinctes avec des salles d'examen et un fonctionnement propre
          à chacun. Ainsi, les rendez-vous sont octroyés aux patients selon le type de raison de consultation, le délai
          d'urgence de situation et la durée nécessaire au rendez-vous."</p> -->
      </div>
    </article>
  </div>
</template>

<style scoped>
.relative {
  position: relative;
  overflow: hidden;
}

.flying-logo {
  position: absolute;
  rotate: 10deg;
  width: 20%;
  right: 10%;
  bottom: 2%;
  opacity: 0.1;
}

.grid-2-to-3 {
  padding: 250px 0 250px;
  width: 80%;
  z-index: 2;
  position: relative;
  margin: 0 auto;
  /* background-color: green; */
}

.center-by-margin {

  max-width: 1080px;
  /* background-color: red; */
  margin: 0 auto;
}

img {
  width: 80%;
}

p,
span {
  font-size: 2rem;
  font-weight: 400;
  line-height: 1.51;
  color: #333;
  margin-bottom: 1.3rem;
}


h2 {
  font-style: normal;
  font-size: 3.375rem;
  letter-spacing: 6px;
  /* font-size: 3.441rem; */
  /* max-width: 650px; */
  font-weight: 400;
  line-height: 1.11;
  color: #333;
  margin-bottom: 50px;
  max-width: 610px;
  text-align: left;
  padding-top: 10px;
}

img {
  /* box-shadow: 40px 10px var(--dark-brown), 80px 20px var(--beige), 120px 30px var(--fond); */
}


.blockus {
  width: 200px;
  height: 4px;
  margin-top: 50px;
  background-color: #fff;
}

@media only screen and (max-width:1300px) {

  .grid-2-to-3 {
    display: flex;
    justify-content: center;
    padding: 50px 0 50px;
    max-width: 1040px;
    margin: 100px auto;
    width: 80%;
    z-index: 2;
    position: relative;
  }

  /* p,
  span {
    font-size: 1.2rem;
  } */
}

@media only screen and (max-width:830px) {

  p,
  span {
    font-size: 1.4rem;
    line-height: 1.7;
    ;
  }
}

@media only screen and (max-width:620px) {
  section {
    background-color: #f6f6f6;
    padding: 100px 0 100px
  }

  .blockus {
    width: 100px;
    height: 6px;
    margin-top: 25px;
    display: none;
  }

  .grid-2-to-3 {
    display: grid;
    grid-template-columns: 1fr;
    gap: 0rem;
    padding: 60px 0 20px;
    /* padding-bottom: 0; */
    width: 90%;
    margin: 0 auto;
    border-top: none;
    border-bottom: none;
  }


  .grid-2-to-3>div:first-child {
    /* padding-top: 0px; */
  }

  p,
  span {
    font-size: 1.1rem;
  }

  span {
    font-weight: 500;
  }

  .grid-2-to-3>div:last-child {
    /* display: none; */
  }
}
</style>