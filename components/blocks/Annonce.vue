<template>
  <div>
    <div class="wrap-annonce">
      <div class="grid-annonce">
        <div>
          <img class="under" src="~assets/icons/under.svg" alt="">
        </div>
        <article>
          <!-- <p class="small">Clinique Médicale Mères et Monde</p> -->
          <h2>
            Une nouvelle clinique médicale située à Prévost
          </h2>

          <p>La Clinique Médicale Mères et Monde ouvrira ses portes à l'hiver 2024.
            Nous savons que vous avez hâte et nous avons tout aussi hâte de vous rencontrer !</p>
          <p>
            Il n'y aura aucune prise en charge de patient faite directement par l'entremise de la clinique. Veuillez vous
            référer au <a href="https://www.quebec.ca/sante/trouver-une-ressource/guichet-acces-medecin-famille"
              rel="noopener noreferrer" target="_blank">Guichet Accès à un Médecin de Famille (GAMF)</a>
            pour être sur la liste pour l'obtention d'un médecin de famille. C'est la seule façon d'obtenir une prise en
            charge avec l'un de nos médecin lors de l'ouverture de la clinique. <span class="italii">*Assurez-vous d'avoir une carte
              d'assurance maladie valide.</span>
          </p>
          <p>
            En attendant de pouvoir vous accueillir dans nos nouveaux locaux, si vous présentez un problème de santé, nous
            vous référons au <a
              href="https://www.quebec.ca/sante/trouver-une-ressource?gclid=EAIaIQobChMI0s2H7fW-_wIVY8njBx3KzgweEAAYASAAEgKL_PD_BwE"
              rel="noopener noreferrer" target="_blank">811</a> où
            plusieurs nouveaux services sont disponibles pour les patients sans médecin.

          </p>
          <p>
            Suivez l'évolution du projet directement sur notre site web. Les
            informations contenues ici seront mises à jour régulièrement et demeureront votre ressource la plus fiable.
          </p>
          <p>
            Au plaisir de vous rencontrer et de prendre soin de vous.</p>
          <div class="wrap-grid-choix">
            <div>
              <img src="~assets/icons/gamf.svg" alt="">
              <p class="sub-titre">
                Guichet Accès à un Médecin de Famille
              </p>
              <a href="https://www.quebec.ca/sante/trouver-une-ressource/guichet-acces-medecin-famille"
                rel="noopener noreferrer" target="_blank"><button>S'inscrire</button></a>
            </div>
            <div>
              <img src="~assets/icons/phone2.svg" alt="">
              <p class="sub-titre">811</p>

              <a href="https://www.quebec.ca/sante/trouver-une-ressource?gclid=EAIaIQobChMI0s2H7fW-_wIVY8njBx3KzgweEAAYASAAEgKL_PD_BwE"
                rel="noopener noreferrer" target="_blank"><button>Contactez</button></a>
            </div>
          </div>
        </article>
      </div>
    </div>
  </div>
</template>

<style scoped>
a {
  color: var(--orange);
  font-weight: 600;
  text-decoration: underline;
}

h2 {
  /* text-decoration: underline; */
}

p {}

img.under {
  width: 100%;
}

.italii {
  font-style: italic;
  font-weight: 500;
}

.small {
  font-size: 1rem;
  font-weight: 700;
  opacity: 0.8;
  text-transform: uppercase;
  color: var(--grey);
  padding-bottom: 0px;
}

.wrap-annonce {
  /* background-color: rgb(249, 249, 249); */
  padding: 100px 0;
}

.grid-annonce {
  display: grid;
  grid-template-columns: 2fr 3fr;
  gap: 6rem;
  width: 90%;
  max-width: 1860px;
  margin: 0 auto;
}

.wrap-grid-choix {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  padding-top: 50px;
}

.wrap-grid-choix img {
  width: 100%;
  /* max-width: 150px; */
  max-height: 125px;
  position: relative;
  left: 50%;
  transform: translateX(-50%);
  padding-bottom: 10px;
}

p.sub-titre {
  text-align: center;
  font-weight: 600;
  height:50px;
}

button {
  position: relative;
  left: 50%;
  transform: translateX(-50%);
}

@media only screen and (max-width:1020px) {

  img.under {
    width: 200px;
    display: none;
  }

  .grid-annonce {
    display: grid;
    grid-template-columns: 1fr;
    gap: 2rem;
  }

}

@media only screen and (max-width:620px) {
  h2 {
    font-size: 1.2rem;
  }

  .wrap-annonce {
    /* background-color: rgb(249, 249, 249); */
    padding: 50px 0;
  }

  .italii {
    font-weight: 600;
  }

  .wrap-grid-choix {
    gap: 1rem;
  }

  .wrap-grid-choix img {
    width: 100%;
    /* max-width: 150px; */
    min-height: 100px;
    max-height: 100px;
    position: relative;
    left: 50%;
    transform: translateX(-50%);
    padding-bottom: 10px;
    padding: 0 10px 10px;
  }

}
</style>