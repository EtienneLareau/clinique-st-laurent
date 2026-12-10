<template>
  <div>
    <section class="masthead" role="" aria-label="Image Description">
      <div class="">
        <div class="wrap-title">
          Mission et valeurs
        </div>
      </div>
    </section>
    <div class="overflow">
      <article class="page-wrap">
        <!-- <div class="title-border">
        <h1>Mission et valeurs</h1>
      </div> -->
        <div class="paragraph dead-center">
          <h2 class="miss">Notre mission</h2>
          <p>
            Prodiguer des soins de santé de qualité de première ligne en temps opportun et adaptés aux besoins de la
            population.
          </p>
          <p>
            La Clinique Médicale Mères & Monde propose un modèle organisationnel distinctif basé sur le principe de "la
            bonne consultation au bon moment". Cela est rendu possible grâce à des salles d'examen diversifiées et une
            constante collaboration entre le personnel de la clinique, les patients et les médecins.
          </p>
        </div>
      </article>
      <article class="mid-wrap">
        <div class="paragraph dead-center">
          <h2 class="miss">Notre vision</h2>
          <p>Définir le standard d'expérience-patient concernant l'accès et la qualité des soins de santé ambulatoires
            de
            première ligne.
          </p>
        </div>
      </article>

      <article class="page-wrap">
        <div class="img-view">
          <div class="grid-deux-col-img">
            <div class="flip1">
              <img class="img1" src="~assets/icons/dockid.svg" alt="">
            </div>
            <div class="flip2">
              <div class="floating-circle">
                <div class="the-circle-orange"></div>
                <div class="inside-circle">
                  <p class="titre-value">Nos piliers</p>
                  <ul>
                    <li><span class="orange-first">A</span>ccessibilité</li>
                    <li><span class="orange-first">C</span>ollaboration</li>
                    <li><span class="orange-first">E</span>xpertise</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="img-view">
          <div class="grid-deux-col-img-right">

            <div>
              <div class="floating-circle">
                <div class="the-circle-blue"></div>
                <div class="inside-circle">
                  <p class="titre-value blue">Nos Valeur</p>
                  <ul>
                    <li><span class="blue-first">C</span>ollaboration</li>
                    <li><span class="blue-first">R</span>espect</li>
                    <li><span class="blue-first">I</span>ntégrité</li>
                    <li><span class="blue-first">P</span>rofessionnalisme</li>
                  </ul>
                </div>
              </div>
            </div>
            <div>
              <img class="img2" src="~assets/icons/docillust.svg" alt="">
            </div>
          </div>
        </div>
      </article>
    </div>

  </div>
</template>

<style scoped>
h1,
.miss {
  font-family: var(--mont);
  font-weight: 600;
  font-size: 2.8rem;
  color: var(--main-dark-2);
  padding-bottom: 26px;
  text-decoration: none;
}

/* 
h2 {
  text-decoration: none;
  text-transform: uppercase;
  text-align: right;
} */

h3 {
  color: var(--main);
  font-family: var(--mont);
  font-size: 1.6rem;
}

li {
  padding-bottom: 5px;
  font-size: 1.6rem;
}

p {
  max-width: 100%;
}

img {
  z-index: 2;
  position: relative;
  display: block;
  width: 100%;
}

.overflow {
  overflow: hidden;
}

.img1 {
  left: 50px;
}

.img2 {
  right: 70px;
}

.blue {
  color: var(--main) !important;
}

.orange-first {
  color: var(--main-pale);
  font-weight: 600;
  font-size: inherit;
}

.blue-first {
  color: var(--main);
  font-weight: 600;
  font-size: inherit;
}

.paragraph {
  margin-top: 50px;
}

.dead-center {
  text-align: center;
  margin-bottom: 0px;
  /* max-width: 400px; */
}

.dead-center p {
  font-size: 1.7rem;
}

.mid-wrap {
  width: 100%;
  /* background: var(--main-pale); */
  /* background: radial-gradient(circle, rgba(255, 197, 0, 0.2749693627450981) 50%, rgba(255, 255, 255, 1) 65%); */
  padding: 0px 5vw;
}

.mid-wrap p {
  max-width: 900px;
  left: 50%;
  position: relative;
  transform: translateX(-50%);
}

.grid-deux-col-img {
  display: grid;
  grid-template-columns: 4fr 2fr;
  grid-template-areas: "flip1 flip2";
  gap: 0rem;
  margin-bottom: 150px;
}

.flip1 {
  grid-area: flip1;
}

.flip2 {
  grid-area: flip2;
}

.grid-deux-col-img-right {
  display: grid;
  grid-template-columns: 2fr 4fr;
  gap: 0rem;
}



.titre-value {
  font-weight: 600;
  /* text-align: right; */
  text-transform: uppercase;
  font-size: 2.1rem;
  padding-bottom: 0;
}

.floating-circle {
  /* background-color: grey; */
  width: 100%;
  height: 100%;
  position: relative;
}

.the-circle-orange {
  width: 500px;
  height: 500px;
  border-radius: 1000px;
  background-color: var(--main-pale);
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 1;
  opacity: 0.1;
}

.the-circle-blue {
  width: 500px;
  height: 500px;
  border-radius: 1000px;
  background-color: var(--main);
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 1;
  opacity: 0.1;
}

.inside-circle {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  z-index: 10;
  width: 100%;
}

.inside-circle p {
  color: var(--main-pale);
  text-align: center;
}

ul {
  padding-left: 0;
}

li {
  text-align: center;
  font-weight: 600;
  letter-spacing: 1px;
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
  background: url('~assets/images/heal.jpg') no-repeat center right;
  background-size: cover;
}

@media only screen and (max-width:1250px) {
  .paragraph {
    max-width: 780px;
    margin: 0 auto;
  }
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

  .dead-center p {
    font-size: 1rem;
    text-align: left;

  }

  .wrap-title {
    width: 100%;
    font-size: 1.8rem;
    text-align: center;
  }

  .miss {
    font-size: 1.4rem;
    margin-bottom:0;
    padding-bottom:1rem;
  }

  .paragraph {
    margin-top: 0px;
  }

  .grid-deux-col-img {
    display: grid;
    grid-template-columns: 1fr;
    grid-template-areas: "flip2" "flip1";
    gap: 1.4rem;
    margin-bottom: 100px;
    margin-top: 40px;
  }

  .grid-deux-col-img-right {
    display: grid;
    grid-template-columns: 1fr;
    gap: 0rem;
  }


  .inside-circle {
    position: relative;
    left: 0%;
    top: 0%;
    transform: none;
    z-index: 10;
    width: 100%;
  }

  .img1,
  .img2 {
    left: 0;
    right: 0;
    /* z-index: 1; */
  }

  .titre-value {
    font-size: 1.4rem;
    padding-bottom: 5px !important;
  }


  .the-circle-orange {
    width: 300px;
    height: 300px;
    border-radius: 1000px;
    background-color: #fef3e8;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    z-index: 1;
    opacity: 1;
  }


  .the-circle-blue {
    width: 300px;
    height: 300px;
    border-radius: 1000px;
    background-color: #e6ebef;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    z-index: 1;
    opacity: 1;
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

  /* 
  ul {
    padding-left: 21px;
  } */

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
