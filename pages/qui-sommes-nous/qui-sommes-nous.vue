<template>
  <div>
    <section class="masthead" role="" aria-label="Image Description">
      <div class="">
        <div class="wrap-title">
          Qui sommes-nous
        </div>
      </div>
    </section>
    <article class="page-wrap">
      <div class="title-border">
        <h1>Qui sommes-nous</h1>
      </div>
      <div class="paragraph">
        <p>

          La Clinique Médicale Mères & Monde, c'est :</p>

        <div class="grid-with-image">
          <div>
            <img class="skate" src="~assets/illustrations/patient.svg" alt="">
          </div>
          <div class="paragrap">
            <p class="qui-titre">
              Une expérience patient</p>
            <div>
              <ul>
                <li>Une vision dynamique et réfléchie qui transformera l'expérience de la population concernant les
                  soins de
                  santé de première ligne.</li>
                <li>Une clinique médicale de soins de première ligne complète, proche des patients et de leur famille
                  dans un
                  environnement accueillant, collaboratif et respectueux.</li>
                <li>Une équipe de médecins et professionnels engagés, polyvalente et rehaussée par des expertises
                  diversifiées
                  (suivi obstétrical et pédiatrique, médecine d'urgence, médecine locomoteur, suivi gériatrique, soins
                  palliatifs, etc.)</li>
              </ul>
            </div>
          </div>
        </div>


        <div class="grid-with-image-sec">
          <div class="paragr txt">
            <p class="qui-titre">

              Une expérience professionnelle</p>
            <div>
              <ul>
                <li>Une organisation du travail collaborative en tout temps permettant des échanges efficaces,
                  adaptés et
                  dynamiques entre les médecins et les professionnels.</li>
                <li>De la formation continue organisée, adaptée et accessible pour ses médecins et professionnels.
                </li>
                <li>Une clinique mettant de l'avant les meilleures techniques d'organisation et d'efficacité pour
                  vous permettre
                  d’avoir la pratique médicale que vous avez toujours souhaitée et vous élever à votre plein potentiel.
                </li>
              </ul>
            </div>
          </div>
          <div class="img">
            <img class="skate" src="~assets/illustrations/family.svg" alt="">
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

ul,
ul li {
  box-sizing: inherit !important;
  list-style-type: disc;
}

li {
  padding-bottom: 20px;
  line-height: 1.5;
  display: list-item;
}

li::marker {
  color: var(--main-pale);
  /* content: "•"; */
}

p {
  max-width: 100%;
}

img {
  max-height: 300px;
  width: 100%;
}

.qui-titre {
  color: var(--main-pale);
  text-transform: uppercase;
  font-weight: 600;
  font-size: 1.7rem;
  margin-bottom: 0;
}

.paragraph {
  margin-top: 50px;
}

.grid-with-image {
  display: grid;
  grid-template-columns: 2fr 3fr;
  gap: 2rem;
  margin-top: 0px;
  margin-bottom: 100px;
}

.grid-with-image>div:first-child {
  margin-top: 100px;
  width: 100%;
}

.grid-with-image-sec {
  display: grid;
  grid-template-columns: 3fr 2fr;
  grid-template-areas: "txt img";
  gap: 2rem;
  margin-top: 30px;
}

.grid-with-image-sec>div:last-child {
  margin-top: 100px;
  width: 100%;
}

.txt {
  grid-area: txt;
}

.img {
  grid-area: img;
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
  background: url('~assets/images/osteopathe.jpg') no-repeat center right;
  background-size: cover;
}



@media only screen and (max-width:1024px) {
  a {
    font-size: 1.1rem;
  }

  .grid-with-image {
    grid-template-columns: 1fr 4fr;
    gap: 4rem;
  }

  .grid-with-image-sec {
    grid-template-columns: 4fr 1fr;
    gap: 4rem;
  }

}

@media only screen and (max-width: 820px) {
  h1 {
    margin-bottom: 0px;
  }

  a {
    width: fit-content;
  }


  img {
    max-height: 300px;
    width: 60%;
  }

  .grid-with-image>div:first-child {
    margin-top: 30px;
    width: 100%;
  }

  .grid-with-image-sec>div:first-child {
    margin-top: 0px;
    width: 100%;
  }

  .grid-with-image-sec>div:last-child {
    margin-top: 0px;
    width: 100%;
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

  img {
    max-width: 200px;
    position: relative;
    left: 50%;
    transform: translateX(-50%);
  }

  .qui-titre {
    font-size: 1.1rem;
    padding-bottom: 1rem !important;
  }


  .grid-with-image {
    grid-template-columns: 1fr;
    gap: 2rem;
    margin-bottom: 70px;
  }

  .grid-with-image-sec {
    grid-template-columns: 1fr;
    gap: 2rem;
    grid-template-areas: "img"
      "txt";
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
    padding-bottom: 10px;
  }

  .grid-liste {
    display: grid;
    grid-template-columns: 1fr;
    gap: 0rem 0rem;
  }
}
</style>