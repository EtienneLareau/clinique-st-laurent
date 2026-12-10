<template>
  <div id="Annonce" class="bord">
    <div class="borderland" @click="openModalAnnonce">
      <!-- <div class="float"></div> -->
      <div class="ban-cnt">
        <div>
          <p class="first">
            <!-- <img src="~assets/images/leaf.png" alt="" />  -->
            ATTENTION | À compter du 1er août 2025


            <!-- <img src=" ~assets/images/leaf.png" alt=""> -->
          </p>
          <!-- <div class="mid-line"></div> -->
          <!-- <p>Appelez dès maintenant pour céduler un rendez-vous</p> -->
        </div>
      </div>
    </div>

















    <!-- Modal Window -->
    <div class="modal modal-anonce closed" id="modal-anonce">
      <img src="~assets/icons/PLA_CliniqueMeresMonde_NormesGraphique_V1_acompleter-3.png" class="flying-logo"></img>
      <div class="modal-guts">
        <img class="circled-x" src="~assets/images/circled-x.svg" alt="" @click="closedModalAnnonce">
        <div class="txttxt">
          <p class="sub-titre">À TOUS NOS PATIENTS</p>
          <h2>Changement de plateforme pour la prise de rendez-vous</h2>
          <p>
            À compter du <b>1er août 2025</b>, la prise de rendez-vous en ligne se fera désormais sur la
            plateforme <a href="https://rvsq.gouv.qc.ca/accueil/index.html" class="link-rvsq">Rendez-vous Santé
              Québec</a>.
          </p>


          <!-- <a class="rvsq-button" href="https://rvsq.gouv.qc.ca/accueil/index.html">Rendez-vous Santé Québec</a> -->
          <p>
            Durant le mois de juillet, les rendez-vous seront disponibles à la fois sur notre portail patient actuel et
            sur
            Rendez-vous Santé Québec. Nous vous invitons à visiter les deux plateformes pour voir toutes les
            disponibilités de rendez-vous.
          </p>
          <p class="bump-it">
            Merci de votre compréhension face à ce changement !
          </p>
          <p class="bump-it">

            L'Équipe de la Clinique Médicale Mères et Monde
          </p>
        </div>
      </div>
    </div>
    <div class="modal-overlay-annonce closed" id="modal-overlay-annonce" @click="closedModalAnnonce"></div>
  </div>
</template>
<script>
export default {
  methods: {
    openModalAnnonce() {
      document.querySelector('.modal-anonce').classList.toggle('closed')
      document.querySelector('.modal-overlay-annonce').classList.toggle('closed')
    },
    closedModalAnnonce() {
      document.querySelector('.modal-anonce').classList.add('closed')
      // document.querySelector('.modal-deux').classList.add('closed')
      document.querySelector('.modal-overlay-annonce').classList.add('closed')
    },
    // uploadEmp() {
    //   document.getElementById('application-employes-cv').click()
    // },
    // openModalDoc() {
    //   document.querySelector('.modal-deux').classList.toggle('closed')
    //   document.querySelector('.modal-overlay-annonce').classList.toggle('closed')
    // },
    // closedModalDoc() {
    //   document.querySelector('.modal-deux').classList.add('closed')
    //   document.querySelector('.modal-overlay-annonce').classList.add('closed')
    // },
    // uploadDoc() {
    //   document.getElementById('application-docteurs-cv').click()
    // }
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

.flying-logo {
  position: absolute;
  rotate: 10deg;
  width: 20%;
  right: 10%;
  bottom: 2%;
  opacity: 0.1;
}

.bord {
  background-color: hsla(32, 7%, 63%, 0.1);
  background-color: var(--peach);
}

h2 {
  text-align: center;
  font-size: 1.7rem;
  color: var(--bleu);
}

p {
  margin-bottom: 1rem;
  text-align: center;
  font-size: 1.3rem;
}

.link-rvsq {
  font-weight: 700;
  font-size: 1.3rem !important;
  /* margin: 30px 0; */
  color: #095797;
  padding: 0;
  text-decoration: none !important;
}

.sub-titre {
  font-size: 1rem;
  color: grey;
  font-weight: 700;
}

.rvsq-button {
  background-color: #095797;
  border-radius: 100px;
  padding: 20px 25px 19px;
  line-height: 1;
  text-decoration: none !important;
  display: inline-block;
  font-weight: 600 !important;
  text-transform: uppercase;
  font-size: 1rem !important;
  transform: translateX(-50%);
  left: 50%;
  font-family: 'Roboto', sans-serif;
  margin-bottom: 50px;
}

.bump-it {
  color: rgb(47, 47, 47);
  margin-top: 30px;
}

.grid-choice {
  display: grid;
  grid-template-columns: 140px 1fr;
  gap: 3rem;
}

.txttxt {
  padding: 30px 20px;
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
    font-size: 1.1rem;
    color: var(--bleu);
    margin-bottom: 25px;
  }

  p {
    font-weight: 500 !important;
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

  .link-rvsq {
    font-weight: 700;
    font-size: 0.9rem !important;
    /* margin: 30px 0; */
    color: #095797;
    padding: 0;
    text-decoration: none !important;
  }

  .txttxt {
    padding: 30px 0;
  }

  .sub-titre {
    font-size: 0.8rem;
    margin-bottom: 1rem;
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
  height: auto;
  max-height: 90%;
  max-width: 90%;
  z-index: 100002;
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
  width: 100003px;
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
  position: relative;
  top: 0;
  left: 0;
  width: 90%;
  height: 100%;
  padding: 20px 20px 20px 20px;
  overflow: auto;
  margin: 0 auto
}

.modal-overlay-annonce {
  z-index: 100001;
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(255, 255, 255, 0.95);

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
  background-color: none;
  background: none;
  text-decoration: underline;
}

/* 
button {
  margin-top: 5px;
} */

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

<style scoped>
a {
  color: #fff;
  font-weight: 400;
  font-size: 1.2rem !important;
  line-height: 1;
  text-decoration: underline !important;
  position: relative;
}

/* 
img {
  max-width: 20px;
  position: relative;
  top: 5px;
  display: inline-block;
  margin: 0 5px;
} */

.borderland {
  background-color: #fa2200;
  position: relative;
  z-index: 100;
  /* margin-top: -2px; */
  padding: 5px 0 0;
  /* height:50px; */
  display: flex;
  align-items: center;
  cursor: pointer;
}

.float {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  /* background: url('~assets/images/fondbar.png') no-repeat center; */
  background-color: var(--main);
  background-size: cover;
  z-index: 101;
  /* opacity: 0.6; */
}

.ban-cnt {
  width: 95%;
  max-width: 2100px;
  margin: 0 auto;
  /* padding: 9px 0 9px; */
  text-align: center;
  padding: 0.1rem 0 0.2rem;
  padding: 10px 0 10px;
  z-index: 102;
}

.trunk {
  padding-left: 0 !important;
}

.lang-wrap {
  padding: 0;
  margin: 0;
  display: inline-block;
  box-sizing: border-box;
}

.nav-tx {
  color: #fff !important;
  font-size: 0.9rem;
}

a {
  text-decoration: none;
  /* border-bottom: 2px solid rgba(255, 255, 255, 0.379); */
  cursor: pointer;
  font-size: 1rem;
  /* line-height:1; */
  color: #fff;
  font-weight: 500;
  transition: 300ms;
  padding: 0px 0.9rem 2px;
  box-sizing: border-box;
  /* border-bottom: 2px solid #fff; */

  /* margin: 0 8px 0 8px; */
}

.glow-line {
  /* border-left: 2px solid var(--main-blue); */
  box-sizing: border-box;
  /* padding-right: 5px; */
}

/* 
a:hover {
  
  color: var(--main-blue);
} */

p.first {
  color: #fff;
  font-weight: 700;
  padding-bottom: 5px;
  margin: 0;
}


@media only screen and (max-width: 767px) {
  img {
    width: 12px;
  }

  .ninja-mobile {
    display: none;
  }

  .ban-cnt {
    width: 94%;
  }

  .request-doc {
    display: none;
  }

  a {
    color: var(--main-grey);
    color: #fff;
    font-weight: 500;
    font-size: 0.9rem;

  }


  p {
    color: #333;
    font-size: 0.9rem;
    font-weight: 400;
    /* padding-bottom: 5px; */
    margin: 0;
    /* line-height: 1.2; */

    /* opacity: 0.5; */
  }

  p.first {
    padding-bottom: 3px;
    padding-top: 0px;
  }
}

@media only screen and (max-width:525px) {
  a {
    font-size: 0.8rem !important;
  }
}
</style>