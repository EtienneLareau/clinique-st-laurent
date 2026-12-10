<template>
  <div class="bg">
    <section class="masthead" role="" aria-label="Image Description">
      <div class="wrap-title">Contactez-nous</div>
    </section>
    <div class="container">

      <div class="title-border">
        <h1>Contactez-nous</h1>
      </div>

      <div class="grid-contact-adresse">
        <div>
          <div>
            <!-- <h3>ADRESSE</h3> -->
            <p>2432 Boulevard Curé-Labelle <br>Prévost, (Québec)<br>
              J0R 1T0
            </p>
            <div>
              <a href="tel:579-995-0789">Téléphone: <span style="font-weight:500">579-995-0789</span></a>
            </div>
            <div>
              <p>Télécopieur: 450-500-0776</p>
            </div>
          </div>

          <div class="buump">
            <p>Le stationnement est GRATUIT</p>
            <p class="small-side">Nous sommes les voisins immédiats du CANAC</p>
          </div>
        </div>


        <div>
          <p style="padding:0;">
            Heures d'ouvertures
          </p>
          <div class="grid-hours">
            <div>
              <ul>
                <li>Lundi</li>
                <li>Mardi</li>
                <li>
                  Mercredi
                </li>
                <li>Jeudi</li>
                <li>Vendredi</li>
                <li>Samedi</li>
                <li>Dimanche</li>
              </ul>
            </div>
            <div>
              <ul>
                <li>8h00 à 20h00</li>
                <li>8h00 à 20h00</li>
                <li>8h00 à 20h00</li>
                <li>8h00 à 20h00</li>
                <li>8h00 à 20h00</li>
                <!-- <li>Fermé</li> -->
                <!-- <li>Fermé</li> -->
                <li>8h00 à 16h00</li>
                <li>8h00 à 16h00</li>
              </ul>
            </div>
          </div>
          <p class="small-side">
            * Les heures d'ouvertures peuvent varier en fonction des jours fériés.
          </p>
        </div>
      </div>
      <!-- <div class="form-contact">
        <div class="title-border">
          <h1>Écrivez-nous</h1>
        </div>
        <form name="Contactez-nous" method="POST" data-netlify="true" netlify-honeypot="bot-field" action="/">
          <input type="hidden" name="form-name" value="Contactez-nous" data-remove-prefix>
          <div class="grid-form">
            <div>
              <label for="nom">NOM</label>
              <input id="nom" type="text" name="Nom">
            </div>
            <div>
              <div>
                <label for="prenom">PRÉNOM</label>
                <input id="prenom" type="text" name="Prénom">
              </div>
            </div>
            <div>
              <div>
                <label for="email">ADRESSE COURRIEL</label>
                <input id="email" type="email" name="Courriel">
              </div>
            </div>
            <div>
              <div>
                <label for="">TÉLÉPHONE</label>
                <input id="phone" type="number" name="Téléphone">
              </div>
            </div>
          </div>
          <div>
            <label for="votre-message">VOTRE MESSAGE</label>
            <textarea name="Message" id="votre-message" cols="30" rows="10"></textarea>
          </div>
          <div>
            <button type="submit">ENVOYER</button>
          </div>
        </form>
      </div> -->
      <!-- <div id="lamap" class="nous-trouver">
        <h2>OÙ NOUS TROUVER</h2>
      </div> -->


      <div class="title-border">
        <p class="second">Trouvez-nous</p>
      </div>
    </div>
    <Maps />
  </div>
</template>

<script>
import Maps from '~/components/blocks/Maps'
export default {
  components: {
    Maps,
  }
}
</script>

<style scoped>
h1,
.second {
  font-family: var(--mont);
  font-weight: 600;
  font-size: 2.8rem;
  color: var(--main-dark-2);
  padding-bottom: 8px;
  text-align: left;
}

.title-border {
  border-bottom: 4px solid var(--ligne-pale);
  /* opacity: 0.3; */
}

h3 {
  font-size: 1.6rem;
  font-weight: 300;
  margin-bottom: 30px;
  letter-spacing: 8px;
  ;
}

form {
  padding: 10px 0;
  position: relative;
  margin-bottom: 100px;
}

a,
p,
li,
span {
  font-size: 1.4rem;
  text-decoration: none;
  color: #333;
  padding-bottom: 10px;
}

ul {
  padding-left: 1rem;
}

label {
  display: block;
  padding-bottom: 5px;
  font-size: 1.2rem;
}

input {
  height: 44px;
  width: 100%;
  background-color: transparent;
  border: 1px solid #333;
  text-decoration: none;
  border-radius: 2px;
  padding-left: 20px;
}

textarea {
  width: 100%;
  background-color: transparent;
  border: 1px solid #333;
  padding-left: 20px;
  padding-top: 20px;
}

button {
  text-decoration: none;
  color: #fff;
  cursor: pointer;
  font-weight: 400;
  padding: 16px 50px 17px;
  border: 1px solid var(--main-dark-2);
  border-radius: 1px;
  font-size: 1.2rem;
  line-height: 1;
  margin: 1rem 0 0;
  background-color: var(--main-dark-2);
  transition: 400ms;
  letter-spacing: 2px;
}

button:hover,
button:focus {
  background-color: var(--hover);
  border-color: var(--hover);
}


.bg {
  background-color: #5fbd751e;
  background-color: #fff;
  /* background-color: #fff; */
  /* background-color: var(--main-dark-2); */
  /* padding: 100px 0 0; */
}

.masthead {
  background: url('~assets/images/contactnous.jpg') no-repeat center right;
  background-size: cover;
}

.container {
  width: 90%;
  max-width: 980px;
  margin: 100px auto 0px;
}

.grid-contact-adresse {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6rem;
  padding-top: 50px;
  padding-bottom: 50px;
}

.grid-hours {
  display: grid;
  grid-template-columns: 100px 1fr;
  gap: 3rem;
  max-width: 400px;
}

.small-side {
  color: rgb(147, 147, 147);
  font-style: italic;
  font-size: 1rem;
  max-width: 400px;
  margin-top: 20px;
}

.grid-form {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  padding-top: 50px;
  padding-bottom: 2rem;
}

.nous-trouver {
  padding-top: 150px;
}

.buump {
  margin-top: 26px;
}

.buump p:first-child {
  margin-bottom: 0;
  padding-bottom: 0;
  color: var(--main-pale);
  font-weight: 500;
}

.buump p:last-child {
  color: grey;
  max-width: 320px;

  font-style: italic;
}


@media only screen and (max-width: 820px) {

  a,
  p,
  span,
  li {
    font-size: 1rem;
  }

  .buump p:last-child,
  p.small-side {
    color: grey;
    max-width: 320px;
    font-size: 0.9rem;
    font-style: italic;
  }
}

@media only screen and (max-width: 734px) {

  h1,
  .second {
    font-size: 1.4rem;
    text-align: left;
    font-weight: 500;
    padding-bottom: 15px;
    letter-spacing: 5px;
    text-align: left;
    margin-bottom: 0;
  }

  h3 {
    font-size: 1.2rem;
    font-weight: 300;
    margin-bottom: 10px;
    letter-spacing: 8px;
    ;
  }

  label {
    display: block;
    padding-bottom: 2px;
    font-size: 0.9rem;
    padding-left: 10px;
  }

  input {
    height: 44px;
    width: 100%;
    background-color: transparent;
    border: 1px solid #333;
    text-decoration: none;
    border-radius: 2px;
    padding-left: 20px;
  }

  textarea {
    width: 100%;
    background-color: transparent;
    border: 1px solid #333;
    padding-left: 20px;
    padding-top: 20px;
  }

  button {
    text-decoration: none;
    color: #fff;
    cursor: pointer;
    font-weight: 400;
    padding: 16px 26px 17px;
    /* border:1px solid var(--main); */
    border-radius: 1px;
    font-size: 1rem;
    line-height: 1;
    margin: 1rem 0 0;
    /* background-color: var(--main); */
    transition: 400ms;
    letter-spacing: 2px;
  }

  button:hover,
  button:focus {
    background-color: #333;
    border-color: #333;
  }


  .bg {
    /* background-color: #5fbd751e; */
    /* padding: 100px 0 0; */
  }

  .container {
    width: 90%;
    padding-top: 0px;
    margin-top: 50px;
  }

  .grid-contact-adresse {
    display: grid;
    grid-template-columns: 1fr;
    gap: 2rem;
    padding-bottom: 10px;
  }

  .grid-form {
    display: grid;
    grid-template-columns: 1fr;
    gap: 2rem;
    padding-top: 30px;
    padding-bottom: 2rem;
  }

  .nous-trouver {
    padding-top: 150px;
  }
}
</style>