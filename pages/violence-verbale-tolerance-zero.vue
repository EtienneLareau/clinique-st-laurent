<template>
  <div class="cond">
    <h2>Violence verbale : TOLÉRANCE ZÉRO</h2>

    <p>
      Chers patients, <br>
      Nous tenons à vous rappeler que notre clinique s'engage à offrir un environnement respectueux et bienveillant pour
      tous, aussi bien pour nos patients que pour nos équipes. Nous croyons fermement que des échanges courtois et
      respectueux sont essentiels pour une bonne communication et une prise en charge optimale de votre santé.
    </p>

    <p class="sous-titre">Dans cette optique, nous appliquons une politique de tolérance zéro envers toute forme de
      violence verbale.</p>

    <p>
      Nous comprenons que des situations peuvent parfois être frustrantes ou stressantes, mais nous insistons sur le
      fait que toute forme d'agression verbale, qu’il s’agisse d'insultes, de menaces ou de propos humiliants, ne sera
      pas tolérée. Cela inclut, mais ne se limite pas à, des comportements tels que crier, proférer des injures ou
      adopter une attitude dégradante à l’égard de notre personnel.</p>
    <p>
      Nous souhaitons que chaque interaction avec nos équipes soit constructive et respectueuse. Si, pour quelque raison
      que ce soit, vous vous sentez insatisfait ou avez une question à propos de nos services, nous vous encourageons à
      nous faire part de vos préoccupations de manière calme et respectueuse. Nous sommes là pour vous écouter et pour
      trouver des solutions ensemble.
    </p>

    <p class="sous-titre">Que se passe-t-il en cas de comportement inapproprié ?</p>
    <ul>
      <li>
        Si un comportement agressif se manifeste, notre personnel se réserve le droit de mettre fin à la conversation.
      </li>
      <li>
        En cas de récidive, des mesures pourront être prises, telles que l'interdiction d'accès aux services
        téléphoniques ou la restriction de certains services.
      </li>
    </ul>
    <p>
      Nous comptons sur votre coopération pour faire de notre clinique un lieu de bien-être pour tous. Merci de votre
      compréhension et de votre collaboration.
    </p>
    <p>
      Bien cordialement,<br>
      <strong> L’équipe de la Clinique Mères et Monde</strong>
    </p>
  </div>
</template>

<style scoped>
h2 {
  text-align: center;
  font-size: 3.2rem;
  color: var(--bleu);
  margin-bottom: 100px;
}

ul,
li {
  list-style-type: disc;
}

ul {
  margin-bottom: 90px;
  list-style-position: outside !important;

}

ul>li {
  margin-bottom: 19px;
}

li {
  list-style-type: disc;
  font-weight: 600 !important;
  line-height: 1.58;

}

li::before {
  content: "• ";
  font-size: 1.5rem;
  /* The bullet character */
  color: var(--orange);
  position: absolute;
  transform: translate(-1rem, -0.3rem);
  /* The desired color for the bullet */
  /* You can add other styling here, like font-size, margin, etc. */
}

li::marker {
  color: orange;
}

p {
  overflow-wrap: break-word;
}

a {
  color: var(--orange);
}

.cond {
  padding: 150px 25px 100px;
  width: 90%;
  margin: 0 auto;
  max-width: 1160px;
}

.sous-titre {
  font-size: 1.3rem;
  color: var(--bleu);
  letter-spacing: 2px;
  margin-top: 90px;
}

@media only screen and (max-width:700px) {
  h2 {
    font-size: 1.2rem;
    margin-bottom: 40px;
  }

  ul {
    padding-left: 20px;
    margin-bottom: 50px;
  }

  li {
    font-size: 0.95rem;
    margin-bottom: 10px;

  }

  .cond {
    padding: 100px 0 50px;
    width: 86%;
  }

  .sous-titre {
    font-size: 1rem;
    letter-spacing: 1px;
    margin-top: 50px;
    font-weight: 600;
  }


}
</style>