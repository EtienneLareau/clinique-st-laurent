<template>
  <div>
    <section class="masthead" role="" aria-label="Image Description">
      <div class="">
        <div class="wrap-title">
          Notre histoire
        </div>
      </div>
    </section>

    <article class="page-wrap">
      <div class="title-border">
        <h1>Notre histoire</h1>
      </div>
      <div class="grid-with-image">
        <div>
          <img class="skate" src="~assets/illustrations/notre-histoire.svg" alt="">
        </div>
        <div class="paragraph">
          <p>
            Ce projet est né de la rencontre de jeunes médecins de famille œuvrant déjà depuis quelques années dans les
            Laurentides et ayant comme désir d’offrir des soins de qualité à la population grandissante des
            Basses-Laurentides.</p>
          <p>
            La clinique médicale Mères & Monde a pour mission d’optimiser le temps des médecins au bénéfice de l’accès
            aux
            soins de santé.</p>
          <p>
            Nous accompagnerons les patients, tout au long de leur vie, et ce, dès le tout début avec nos services en
            obstétrique et pédiatrie, en médecine générale et même en soins palliatifs et soins à domicile.
          </p>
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

li {
  padding-bottom: 5px;
}

p {
  max-width: 100%;
}

img {
  max-height: 300px;
  width:100%;
}

.skate {
  position: relative;
  transform: scaleX(-1);
}

.grid-with-image {
  display: grid;
  grid-template-columns: 2fr 3fr;
  gap: 2rem;
  margin-top: 30px;
}

.grid-with-image>div:first-child {
  margin-top: 100px;
  width:100%;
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
  background: url('~assets/images/osteopathe.jpg') no-repeat center right;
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

img {
  max-height: 300px;
  width:60%;
}

.grid-with-image>div:first-child {
  margin-top: 30px;
  width:100%;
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

  .grid-with-image {
    grid-template-columns: 1fr;
    gap:0rem;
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