<template>
  <div id="equipe" class="bord">
    <div class="to-the-right-grid">
      <div>
        <h2>Faite partie <br>de l'équipe</h2>
      </div>

      <div>
        <div class="grid-choice uline">
          <div>
            <img class="card-img" src="~assets/images/emp.svg" alt="">
          </div>
          <div>
            <p>Si vous recherchez une expérience de travail et de vie enrichissante et souhaitez faire partie de notre
              équipe administrative ou de notre équipe médicale, contactez-nous dès maintenant.</p>
            <button @click="openModalEmp">Contactez-nous</button>
          </div>
        </div>


        <div class="grid-choice">
          <div>
            <img class="card-img" src="~assets/images/doc.svg" alt="">
          </div>
          <div>
            <p>Vous êtes médecins, vous voulez travailler avec des coéquipiers dynamiques et offrir des soins de qualité
              à la population, n'hésitez pas à nous contacter.</p>
            <button @click="openModalDoc">Contactez-nous</button>
          </div>
        </div>
      </div>
    </div>








    <!-- Modal Window -->
    <div class="modal modal-un closed" id="modal-un">
      <div class="modal-guts">
        <img class="circled-x" src="~assets/images/circled-x.svg" alt="" @click="closedModalEmp">
        <div class="grid-form">
          <div class="wrap-gimg"><img class="gimg" src="~assets/images/resume.svg" alt=""></div>
          <div>
            <p class="form-titre">Contactez-nous</p>
            <form name="application-employes" action="/demande-envoyee" method="POST" netlify
              enctype="multipart/form-data" netlify-honeypot="bot-field">
              <input type="hidden" name="form-name" value="application-employes" data-remove-prefix />
              <div>
                <label for="nom">Nom</label>
                <input id="application-employes-nom" type="text" name="application-employes-nom" required>
              </div>
              <div>
                <label for="courriel">Adresse courriel</label>
                <input id="application-employes-courriel" type="email" name="application-employes-courriel" required>
              </div>
              <div>
                <label for="application-employes-cv-fake">Joindre votre CV</label>
                <!-- <p id="application-employes-cv-fake" @click="uploadEmp">Téléverser votre application</p> -->
                <div class="poker-face">
                  <input id="application-employes-cv" style="cursor:pointer;" type="file" name="application-employes-cv"
                    accept=".pdf,.doc,.docx,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document">
                  <!-- <span class="trick" @click="uploadEmp">Choisissez :</span> -->
                </div>

              </div>

              <button class="button" type="submit" value="application-employes-sent">
                Envoyez
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>

    <div class="modal-large modal-deux closed" id="modal-deux">
      <div class="modal-guts">
        <img class="circled-x" src="~assets/images/circled-x.svg" alt="" @click="closedModalDoc">

        <div class="grid-form">
          <div class="wrap-gimg flip"><img class="drool" src="~assets/images/dockid.svg" alt=""></div>
          <div>
            <p class="form-titre">Contactez-nous</p>
            <form name="application-docteurs" action="/demande-envoyee" method="POST" netlify
              enctype="multipart/form-data" netlify-honeypot="bot-field">
              <input type="hidden" name="form-name" value="application-docteurs" data-remove-prefix />
              <div>
                <label for="application-docteurs-nom">Nom</label>
                <input id="application-docteurs-nom" type="text" name="application-docteurs-nom" required>
              </div>
              <div>
                <label for="application-docteurs-courriel">Adresse courriel</label>
                <input id="application-docteurs-courriel" type="email" name="application-docteurs-courriel" required>
              </div>
              <div>
                <label for="application-docteurs-description">Nous voulons en savoir plus</label>
                <!-- <p id="application-employes-cv-fake" @click="uploadEmp">Téléverser votre application</p> -->
                <!-- <div class="poker-face">
                  <input id="application-docteurs-cv" style="cursor:pointer;" type="file" name="application-docteurs-cv"
                    accept=".pdf,.doc,.docx,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document">
                  <span class="trick" @click="uploadDoc">Choisissez :</span>
                </div> -->
                <textarea name="description" id="application-docteurs-description" cols="30" rows="15"
                  placeholder="Bonjour, je me présente..."></textarea>
              </div>

              <button class="button" type="submit" value="application-employes-sent">
                Envoyez
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
    <div class="modal-overlay closed" id="modal-overlay" @click="closedModalEmp"></div>
  </div>
</template>
<script>
export default {
  methods: {
    openModalEmp() {
      document.querySelector('.modal-un').classList.toggle('closed')
      document.querySelector('.modal-overlay').classList.toggle('closed')
    },
    closedModalEmp() {
      document.querySelector('.modal-un').classList.add('closed')
      document.querySelector('.modal-deux').classList.add('closed')
      document.querySelector('.modal-overlay').classList.add('closed')
    },
    uploadEmp() {
      document.getElementById('application-employes-cv').click()
    },
    openModalDoc() {
      document.querySelector('.modal-deux').classList.toggle('closed')
      document.querySelector('.modal-overlay').classList.toggle('closed')
    },
    closedModalDoc() {
      document.querySelector('.modal-deux').classList.add('closed')
      document.querySelector('.modal-overlay').classList.add('closed')
    },
    uploadDoc() {
      document.getElementById('application-docteurs-cv').click()
    }
  }

}

</script>
<style scoped>
.to-the-right-grid {
  display: grid;
  grid-template-columns: 2fr 3fr;
  gap: 6rem;
  width: 90%;
  max-width: 1660px;
  margin: 0 auto;
  padding: 200px 25px 125px;
}

.bord {
  background-color: hsla(32, 7%, 63%, 0.1);
  background-color: var(--peach);
}

h2 {
  text-align: right;
  font-size: 3.2rem;
  color: var(--bleu);
}

p {
  margin-bottom: 13px;
}

.grid-choice {
  display: grid;
  grid-template-columns: 140px 1fr;
  gap: 3rem;
}


.card-img {
  width: 100%;
  /* max-width: 100px; */
  max-height: 140px;
  left: 50%;
  transform: translateX(-50%);
  margin-bottom: 20px;
  position: relative;
}

.uline {
  border-bottom: 2px solid var(--orange-fade);
  padding-bottom: 65px;
  margin-bottom: 54px;
}




@media only screen and (max-width:1450px) {}

@media only screen and (max-width:1165px) {
  h2 {
    /* text-align: right; */
    font-size: 2.1rem;
  }
}

@media only screen and (max-width:1100px) {

  .to-the-right-grid {
    display: grid;
    grid-template-columns: 1fr 2fr;
    gap: 4rem;
    width: 90%;
    /* max-width: 1660px; */
    margin: 0 auto;
    padding: 150px 25px 125px;
  }
}

@media only screen and (max-width:860px) {

  .to-the-right-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 3rem;
    width: 90%;
    /* max-width: 1660px; */
    margin: 0 auto;
    padding: 100px 25px 95px;
  }

  h2 {
    text-align: center;
    font-size: 2.1rem;
    color: var(--bleu);
  }

  h2 br {
    display: none;
  }

  .contain-text {
    max-width: 820px;
    margin: 0 auto;
  }
}




@media only screen and (max-width:620px) {

  h2 {
    text-align: center;
    font-size: 1.2rem;
    color: var(--bleu);
    margin-bottom: 25px;
  }

  .to-the-right-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 0rem;
    width: 85%;
    /* max-width: 1660px; */
    margin: 0 auto;
    padding: 80px 0px 50px;
  }
}

@media only screen and (max-width:450px) {
  .to-the-right-grid {
    width: 95%;
  }

  .grid-choice {
    display: grid;
    grid-template-columns: 50px 1fr;
    gap: 1rem;
  }

}
</style>








<style scoped>
.modal {
  display: flex;
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 900px;
  height: 435px;
  max-height: 90%;
  max-width: 90%;
  z-index: 100;
  background-color: #fff;
  border: 1px solid var(--orange);
  border-radius: 3px;
}

.modal-large {
  display: flex;
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 1100px;
  height: 695px;
  max-height: 90%;
  max-width: 90%;
  z-index: 100;
  background-color: #fff;
  border: 1px solid var(--orange);
  border-radius: 3px;
}


.closed {
  display: none;
}

.modal-guts {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  padding: 20px 20px 20px 20px;
  overflow: auto;
}

.modal-overlay {
  z-index: 90;
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(255, 255, 255, 0.46);

}

.circled-x {
  width: 40px;
  position: absolute;
  top: 10px;
  right: 12px;
  cursor: pointer;
}

.form-titre {
  font-size: 1.9rem;
  font-weight: 500;
  margin-top: 15px;
  margin-bottom: 25px;
}

form>div {
  margin-bottom: 24px;
}

label {
  display: block;
  margin-bottom: 4px;
}

input {
  border: 2px solid var(--orange);
  /* height:40px; */
  width: 80%;
  padding: 5px;
  border-radius: 3px;
  /* box-shadow: 2px 2px var(--grey) */
}

textarea {
  border: 2px solid var(--orange);
  /* height:40px; */
  width: 100%;
  padding: 10px;
  border-radius: 3px;
  color: #000;
  font-size: 1rem;
}

textarea::placeholder {
  color: grey;
  font-style: italic;
}

#application-employes-cv {
  /* border: none; */
  width: 100%;
  padding: 5px 5px;
  /* box-shadow: none; */
}

.poker-face {
  position: relative;
}

.trick {
  border-radius: 3px;
  background-color: #efefef;
  top: 6px;
  left: 3px;
  position: absolute;
  z-index: 1000;
  font-size: 14px;
  padding: 3px 6px;
  border: 1px solid #000;
  border: none;
  background-color: #fff;
  cursor: pointer;
}

button {
  margin-top: 5px;
}

.grid-form {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
}

.wrap-gimg {
  display: flex;
  justify-content: center;
  align-items: center;
}

.gimg {
  width: 70%;
}

.drool {
  width: 90%;
}

.flip {
  transform: rotateY(180deg);
}

@media only screen and (max-width:620px) {
  label {
    font-size: 0.85rem;
    font-weight: 500;
  }

  input {
    width: 100%;
  }

  form>div {
    margin-bottom: 18px;
  }

  .modal {
    width: 900px;
    height: auto;
    max-height: 90%;
    max-width: 90%;
  }

  .modal-guts {
    position: relative;
  }

  .modal-large {

    width: 1100px;
    height: auto;
    max-height: 90%;
    max-width: 90%;
  }

  .grid-form {
    grid-template-columns: 1fr;
  }


  .trick {
    display: none;
  }

  .wrap-gimg {
    display: none;
  }

  .form-titre {
    font-size: 1.2rem;
    font-weight: 600;
    margin-top: 0px;
    margin-bottom: 18px;
  }

  .circled-x {
    width: 30px;
    position: absolute;
    top: 10px;
    right: 12px;
    cursor: pointer;
  }

  textarea {
    font-size: 0.85rem;
  }


  textarea {
    border: 2px solid var(--orange);
    height: 100px;
    width: 100%;
    padding: 10px;
    border-radius: 3px;
    color: #000;
    font-size: 1rem;
  }

  textarea::placeholder {
    color: grey;
    font-style: italic;
    font-size: 0.85rem;
  }

  .uline {
    margin-bottom: 0;
  }
}
</style>