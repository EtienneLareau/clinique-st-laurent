<template>
  <div id="equipe" class="bord">
    <button @click="openModalEmp">Premier rendez-vous</button>
    <!-- Modal Window -->
    <div class="modal modal-un closed" id="modal-un">
      <img class="circled-x" src="~assets/illustrations/circled-x.svg" alt="" @click="closedModalEmp">
      <div class="modal-guts">

        <div class="grid-form">
          <!-- <div class="wrap-gimg"><img class="gimg" src="~assets/illustrations/pregnant.svg" alt=""></div> -->
          <div>
            <p class="form-titre">SUIVI DE GROSSESSE | Prise de rendez-vous</p>

            <form name="premiere-grossesse" action="/demande-premiere-grossesse-envoyee/" method="POST" netlify
              enctype="multipart/form-data" netlify-honeypot="bot-field">
              <input type="hidden" name="form-name" value="premiere-grossesse" data-remove-prefix />

              <div class="col-form-prem-gros">
                <div>
                  <div>
                    <label for="nom">Nom complet</label>
                    <input id="premiere-grossesse-nom" type="text" name="nom" required>
                  </div>

                  <div class="grid-ramq">
                    <div class="left-blo">
                      <label style="display:inline" for="date-de-naissance">Numéro de RAMQ</label>
                      <div class="tooltip-container">
                        <img width="21px" src="~assets/icons/question.svg" class="question-svg " alt="">

                        <span class="tooltip-text">Si vous ne possédez pas de numéro de RAMQ, veuillez indiquer votre
                          date de
                          naissance.</span>
                      </div>

                      <!-- <div class="tooltip-container">
                      Hover me
                      <span class="tooltip-text">This is an info bubble!</span>
                    </div> -->

                      <input id="premiere-grossesse-date-de-naissance" type="text" name="date-de-naissance" required>
                    </div>


                    <div class="right-blo exp-push">
                      <label style="display:inline" for="date-de-naissance">Expiration</label>
                      <input id="premiere-grossesse-date-expiration" type="text" name="RAMQ-date-expiration"
                        placeholder=" - - / - - ">
                    </div>
                  </div>


                  <!-- <div>
                    <label style="display:inline" for="date-de-naissance">Numéro de RAMQ</label>
                    <div class="tooltip-container">
                      <img width="21px" src="~assets/icons/question.svg" class="question-svg " alt="">

                      <span class="tooltip-text">Si vous ne possédez pas de numéro de RAMQ, veuillez indiquer votre
                        date de
                        naissance.</span>
                    </div>
                    <input id="premiere-grossesse-date-de-naissance" type="text" name="date-de-naissance" required>
                  </div> -->


                </div>

                <div>
                  <div>
                    <label for="courriel">Adresse courriel</label>
                    <input id="premiere-grossesse-courriel" type="email" name="courriel" required>
                  </div>
                  <div>
                    <label for="telephone">Numéro de téléphone</label>
                    <input type="phone" id="premiere-grossesse-telephone" name="téléphone" required>
                  </div>
                </div>

                <div>
                  <div>
                    <label for="adresse-postale">Adresse postale</label>
                    <textarea type="text" name="adresse-postale" id="adresse-postale" style="height:113px;"></textarea>
                  </div>
                </div>



              </div>


              <div class="ligne-orange"></div>
              <div class="col-form-prem-gros highliner">
                <div>
                  <div class="premiere-grossesse-block">
                    <label for="premiere-grossesse">Est-ce votre première grossesse ?</label>
                    <div class="butt-grid">
                      <input type="radio" name="Première grossesse ?" id="pgoui" value="oui" checked />
                      <label>OUI</label>
                    </div>
                    <div class="butt-grid">
                      <input type="radio" name="Première grossesse ?" id="pgnon" value="non" />
                      <label>NON</label>
                    </div>
                  </div>


                  <div>
                    <label for="date-derniere-menstruation">Date des dernières
                      menstruations*</label>
                    <input id="premiere-grossesse-date-derniere-menstruation" type="text"
                      name="date des dernieres menstruations ?" required>
                    <br>
                    <p class="small">* la première
                      journée</p>
                  </div>
                </div>

                <div>
                  <div>
                    <label for="premiere-grossesse">Avez-vous eu des complications lors de vos
                      anciennes
                      grossesses
                      ?</label>
                    <div class="butt-check">
                      <input type="checkbox" name="Avez-vous eux des complications ?" id="cg-aucune" value="Aucune" />
                      <label>Aucune complication</label>
                    </div>
                    <div class="butt-check">
                      <input type="checkbox" name="Complication de grossesse" id="cg-fausse-couche"
                        value="Fausse couche" />
                      <label>Fausse couche à répétition (+ de 3)</label>
                    </div>
                    <div class="butt-check">
                      <input type="checkbox" name="Complication grossesse" id="cg-hypertension" value="Hypertension" />
                      <label>Hypertension</label>
                    </div>
                    <div class="butt-check">
                      <input type="checkbox" name="Complication grossesse" id="cg-diabete" value="Diabète" />
                      <label>Diabète</label>
                    </div>
                    <div class="butt-check">

                    </div>
                    <div class="butt-check">
                      <input type="checkbox" name="Complication grossesse" id="cg-autre"
                        value="Autre raison - voir précisions" />
                      <label>Autre - Veuillez préciser</label>

                    </div>
                    <textarea name="Complication grossesse" id="" cols="30" rows="3"></textarea>
                  </div>
                </div>
                <div class="last-div">
                  <label for="">Si l'un de nos professionnel à déjà suivi l'une de vos grossesses
                    :</label>
                  <select class="select-css" name="Nom du professionnel ayant fait le suivi">
                    <option value="Aucun choisi">Liste des professionnels</option>
                    <option value="Dre Maude Bélanger">Dre Maude Bélanger</option>
                    <option value="Dre Ariane Bourassa">Dre Ariane Bourassa</option>
                    <option value="Dre Anne Gosselin-Brisson">Dre Anne Gosselin-Brisson</option>
                    <option value="Dre Geneviève Lavoie">Dre Geneviève Lavoie</option>
                    <option value="Dre Cynthia Lemay">Dre Cynthia Lemay</option>
                    <option value="Dre Geneviève Payeur">Dre Geneviève Payeur</option>
                    <option value="Dre Tanya Vigeant">Dre Tanya Vigeant</option>
                    <option value="Mme Ariane DelaDurantaye">Mme Ariane DelaDurantaye</option>
                    <option value="Mme Valérie Huot">Mme Valérie Huot</option>
                    <option value="Mme Caroline Normand">Mme Caroline Normand</option>
                    <option value="Mme Ariane Thibault">Mme Ariane Thibault</option>
                  </select>
                </div>
              </div>
              <button class="button" type="submit" value="premiere-grossesse-sent">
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
      // document.querySelector('.modal-deux').classList.add('closed')
      document.querySelector('.modal-overlay').classList.add('closed')
    },
    // uploadEmp() {
    //     document.getElementById('application-employes-cv').click()
    // },
    // openModalDoc() {
    //     document.querySelector('.modal-deux').classList.toggle('closed')
    //     document.querySelector('.modal-overlay').classList.toggle('closed')
    // },
    // closedModalDoc() {
    //     document.querySelector('.modal-deux').classList.add('closed')
    //     document.querySelector('.modal-overlay').classList.add('closed')
    // },
    // uploadDoc() {
    //     document.getElementById('application-docteurs-cv').click()
    // }
  }

}

</script>
<style scoped>
/* body {
    overflow: hidden;
} */

.tooltip-container {
  position: relative;
  display: inline;
  /* Adjust as needed */
  cursor: pointer;
}

.tooltip-text {
  visibility: hidden;
  opacity: 0;
  width: 220px;
  background-color: #fff3e7;
  color: #000;
  text-align: left;
  padding: 1rem;
  border-radius: 4px;
  border: 2px solid #f48d25;
  position: absolute;
  z-index: 10000000;
  bottom: 170%;
  /* Position above the container */
  left: 50%;
  font-size: 1rem;
  font-weight: 500;
  margin-left: -110px;
  /* Center the bubble */
  transition: opacity 0.3s;
}

.tooltip-container:hover .tooltip-text {
  visibility: visible;
  opacity: 1;
}

.grid-ramq {
  display: grid;
  gap: 0;
  grid-template-columns: 2fr 100px;
  WIDTH: 90%;
}

.grid-ramq>.left-blo>input {
  width: 90%;
  min-width: 160px;
  margin-right: 10px;
}

.grid-ramq>.right-blo>input {
  width: 100%;
}

.exp-push {
  padding-top: 3px;
}

#premiere-grossesse-date-expiration {}



.tooltip-text::after {
  content: "";
  position: absolute;
  top: 100%;
  /* Position below the bubble */
  left: 50%;
  margin-left: -5px;
  /* Center the arrow */
  border-width: 5px;
  border-style: solid;
  border-color: #f48d25 transparent transparent transparent;
  /* Create a triangle */
}














button {
  background: var(--main-pale);
  transition: background ease .25s;
  border-radius: 5px;
  display: inline-block;
  border: none;
  font-weight: bold;
  padding: 20px;
  margin: 0;
  text-decoration: none;
  color: #ffffff;
  font-size: 1.1rem;
  cursor: pointer;
  text-align: center;
  text-transform: uppercase;
  -webkit-appearance: none;
  -moz-appearance: none;
}

.small {
  color: rgb(179, 179, 179);
  font-style: italic;
  font-size: 0.9rem;
}

.highliner {
  margin-bottom: 0;
}

.highliner label {
  font-weight: 500;
}

.butt-check label {
  /* padding-top: 5px; */
}

button:hover {
  background: #333;
}

button:focus {
  outline: 1px solid #fff;
  outline-offset: -4px;
}

input[type='radio'] {
  accent-color: #036675;
  color: var(--main-pale);
  width: 24px;
  height: 24px;
}

.premiere-grossesse-block {
  margin-bottom: 40px;
}

.col-form-prem-gros {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 1rem;
}

.col-form-prem-gros input {
  margin-bottom: 1rem;
}

.col-form-prem-gros-sec {
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 1rem;
}

input.adresse {
  /* padding: 20px 10px; */
  height: 100px;
}

.butt-grid {
  display: grid;
  grid-template-columns: 24px 1fr;
  gap: 0.5rem;
  margin-bottom: 0.1rem;
  /* background-color: yellowgreen; */
}

.butt-check {
  display: grid;
  grid-template-columns: 24px 1fr;
  gap: 0.5rem;
  margin-bottom: 0.1rem;
  /* background-color: yellowgreen; */
}

.butt-grid input {
  margin-top: 4px;
}


.butt-grid>label {
  padding-top: 4px;
}



input[type='checkbox'] {
  accent-color: var(--main-pale);
}

.ligne-orange {
  width: 100%;
  height: 2px;
  background-color: var(--main-pale);
  margin: 40px 0px 30px;
}
















.to-the-right-grid {
  margin: 0 auto;
  padding: 200px 25px 125px;
}

.bord {
  /* background-color: hsla(32, 7%, 63%, 0.1); */
  /* background-color: var(--main-pale); */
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
  grid-template-columns: 2fr 3fr;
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
  border-bottom: 2px solid var(--main-pale);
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


  .col-form-prem-gros {
    display: grid;
    grid-template-columns: 1fr;
    gap: 1rem;
  }

  .col-form-prem-gros-sec {
    display: grid;
    grid-template-columns: 1fr;
    gap: 1rem;
  }


  button {
    background: var(--main-pale);
    transition: background ease .25s;
    border-radius: 3px;
    display: inline-block;
    border: none;
    font-weight: bold;
    padding: 13px 20px;
    margin: 0;
    text-decoration: none;
    color: #ffffff;
    font-size: 0.9rem;
    cursor: pointer;
    text-align: center;
    text-transform: uppercase;
    -webkit-appearance: none;
    -moz-appearance: none;
  }


  .last-div {
    margin-bottom: 30px;
  }













}




@media only screen and (max-width:620px) {

  h2 {
    text-align: center;
    font-size: 1.2rem;
    color: var(--bleu);
    margin-bottom: 25px;
  }

  .exp-push {
    padding-top: 5px;
    line-height: 1.3;
  }

  .grid-ramq {
    grid-template-columns: 1fr 100px;
    width: 100%;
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
  width: 1640px;
  height: auto;
  max-height: 90%;
  max-width: 90%;
  z-index: 100000;
  background-color: #fff;
  border: 1px solid var(--main-pale);
  border-radius: 3px;
  overflow: auto;
}

/* 
.modal-large {
  display: flex;
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 1300px;
  height: 695px;
  max-height: 90%;
  max-width: 90%;
  z-index: 100;
  background-color: #fff;
  border: 1px solid var(--main-pale);
  border-radius: 3px;
} */


.closed {
  display: none;
}

.modal-guts {
  position: relative;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  margin: 3rem;
  overflow: auto;
}

.modal-overlay {
  z-index: 99999;
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(255, 255, 255, 0.969);

}

.circled-x {
  width: 40px;
  position: absolute;
  top: 10px;
  right: 12px;
  cursor: pointer;
}

.form-titre {
  font-size: 1.4rem;
  font-weight: 600;
  margin-top: 15px;
  margin-bottom: 25px;
}

form>div {
  margin-bottom: 24px;
}

label {
  display: block;
  margin-bottom: 4px;
  font-size: 1rem;
  line-height: 1.5;
}

input {
  border: 2px solid var(--main-pale);
  /* height:40px; */
  width: 90%;
  padding: 5px 10px;
  border-radius: 3px;
  font-size: 1.05rem;
  /* box-shadow: 2px 2px var(--grey) */
}

input::placeholder {
  color: rgb(122, 122, 122);
  font-style: italic;
  font-size: 1rem;
  line-height: 1;
}

textarea {
  border: 2px solid var(--main-pale);
  /* height:40px; */
  width: 95%;
  padding: 7px 10px 8px;
  border-radius: 3px;
  color: #000;
  font-size: 1rem;
  /* margin-top: 10px; */
}

textarea::placeholder {
  /* color: grey; */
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
  grid-template-columns: 1fr;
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

  .tooltip-text::after {
    content: "";
    position: absolute;
    display: none;
    top: 100%;
    /* Position below the bubble */
    left: 50%;
    margin-left: -5px;
    /* Center the arrow */
    border-width: 5px;
    border-style: solid;
    border-color: #f48d25 transparent transparent transparent;
    /* Create a triangle */
  }

  .tooltip-text {
    visibility: hidden;
    opacity: 0;
    width: 220px;
    background-color: #fff3e7;
    color: #000;
    text-align: left;
    padding: 1rem;
    border-radius: 4px;
    border: 2px solid #f48d25;
    position: absolute;
    z-index: 10000000;
    bottom: -100px;
    /* Position above the container */
    left: 50%;
    font-size: 1rem;
    font-weight: 500;
    margin-left: -110px;
    /* Center the bubble */
    transition: opacity 0.3s;
  }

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
    /* width: 900px; */
    /* height: auto; */
    /* max-height: 90%; */
    /* max-width: 90%; */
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
    font-size: 1rem;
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
    border: 2px solid var(--main-pale);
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
}
</style>

<style scoped>
/* THE SELECT MENU */

/* class applies to select element itself, not a wrapper element */
.select-css {
  display: block;
  font-size: 1rem;
  /* font-family: sans-serif; */
  font-weight: 600;
  color: #444;
  line-height: 1.3;
  padding: .6em 1.4em .5em .8em;
  width: 90%;
  max-width: 90%;
  /* useful when width is set to anything other than 100% */
  box-sizing: border-box;
  margin: 0;
  border: 2px solid var(--main-pale);
  box-shadow: 0 1px 0 1px rgba(0, 0, 0, .04);
  border-radius: 3px;
  -moz-appearance: none;
  -webkit-appearance: none;
  appearance: none;
  background-color: #fff;
  /* note: bg image below uses 2 urls. The first is an svg data uri for the arrow icon, and the second is the gradient. 
          for the icon, if you want to change the color, be sure to use `%23` instead of `#`, since it's a url. You can also swap in a different svg icon or an external image reference
          
      */
  background-image: url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23007CB2%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E'),
    linear-gradient(to bottom, #ffffff 0%, #f48d2542 100%);
  background-repeat: no-repeat, repeat;
  /* arrow icon position (1em from the right, 50% vertical) , then gradient position*/
  background-position: right .7em top 50%, 0 0;
  /* icon size, then gradient */
  background-size: .65em auto, 100%;
}

/* Hide arrow icon in IE browsers */
.select-css::-ms-expand {
  display: none;
}

/* Hover style */
.select-css:hover {
  border-color: var(--main);
  cursor: pointer;
}

/* Focus style */
.select-css:focus {
  /* border-color: #aaa; */
  /* It'd be nice to use -webkit-focus-ring-color here but it doesn't work on box-shadow */
  box-shadow: 0 0 1px 2px #f48d25;
  box-shadow: 0 0 0 2px -moz-mac-focusring;
  color: #222;
  outline: none;
}

/* Set options to normal weight */
.select-css option {
  font-weight: normal;
}

/* Support for rtl text, explicit support for Arabic and Hebrew */
*[dir="rtl"] .select-css,
:root:lang(ar) .select-css,
:root:lang(iw) .select-css {
  background-position: left .7em top 50%, 0 0;
  padding: .6em .8em .5em 1.4em;
}

/* Disabled styles */
.select-css:disabled,
.select-css[aria-disabled=true] {
  color: graytext;
  background-image: url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22graytext%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E'),
    linear-gradient(to bottom, #ffffff 0%, #e5e5e5 100%);
}

.select-css:disabled:hover,
.select-css[aria-disabled=true] {
  border-color: #aaa;
}
</style>