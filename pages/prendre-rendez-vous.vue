<template>
  <div>
    <section class="masthead" role="" aria-label="Image Description">
      <div class="">
        <div class="wrap-title">
          Prendre rendez-vous
        </div>
      </div>
    </section>
    <article class="page-wrap">
      <div class="title-border">
        <h1>Prendre rendez-vous</h1>
      </div>
      <div class="paragraph">
        <p>Votre médecin ou IPSPL pratique à la Clinique Médicale Mères et Monde et vous voulez prendre rendez-vous avec
          lui/elle. Lisez bien ce qui suit pour mieux orienter votre choix de plage de rendez-vous.</p>
      </div>

      <div class="grid-choix-list">
        <div>
          <div>
            <img src="~assets/illustrations/high.svg" alt="">
          </div>
          <div>
            <p class="section-title-choix">Patient possédant un médecin de famille de la Clinique Médicale Mères et
              Monde*
            </p>
            <!-- <a class="button" href="https://rvsq.gouv.qc.ca/prendrerendezvous/Principale.aspx?culture=fr">Prenez
              rendez-vous</a> -->




            <div>
              <div class="options">
                <label class="special" for="specialistList">Choisissez votre spécialiste</label>
                <!-- <p class="arrowdown">&#8595;</p> -->
                <select name="specialistList" id="specialistList" v-model="selectedOption">
                  <option value="optionA">Choisir une option</option>
                  <option value="optionA">Dr Richard Beaulieu</option>
                  <option value="optionA">Dr Maude Bélanger</option>
                  <option value="optionA">Dr Ariane Bourassa</option>F
                  <option value="optionA">Dr Pierre-Charles Deschênes</option>
                  <option value="optionA">Dr Anne Gosselin-Brisson</option>
                  <option value="optionA">Dr Noémy Gascon</option>
                  <option value="optionA">Dr Charles Matthieu Grégoire</option>
                  <option value="optionA">Dr Véronique Jacob</option>
                  <option value="optionA">Dr Marie-France Laberge</option>
                  <option value="optionA">Dr Geneviève Lavoie</option>
                  <option value="optionA">Dr Sébastien Lavoie</option>
                  <option value="optionA">Dr Cynthia Lemay</option>
                  <option value="optionA">Dr Marie-Pier Paris</option>
                  <option value="optionA">Dr Geneviève Payeur</option>
                  <option value="optionA">Dr Tanya Vigeant</option>
                  <option value="optionA">Dr Sinead Vigeant</option>
                  <option value="optionB"> Dr Christine Larocque</option>
                  <!-- <option value="optionB">Valérie Huot</option>
                  <option value="optionB">Caroline Normand</option>
                  <option value="optionB">Ariane Thibault</option> -->
                  <!-- 
                  <option value="optionC">Pour les infirmières cliniciennes
                  </option>
                  <option value="optionC">Pour les médecins spécialistes
                  </option>
                  <option value="optionC">Pour les pharmaciens(nes)
                  </option>
                  <option value="optionC">Pour les travailleurs(euses) sociale</option> -->

                </select>
              </div>
              <div v-if="selectedOption === 'optionA'">
                <a class="button" href="https://rvsq.gouv.qc.ca/prendrerendezvous/Principale.aspx?culture=fr">
                  Prenez rendez-vous
                </a>
              </div>
              <div v-if="selectedOption === 'optionB'">
                <a class="button" href="https://gmfmem.portail.medfarsolutions.com/fr/login/">
                  Prenez rendez-vous
                </a>
              </div>
              <div v-if="selectedOption === 'optionC'">
                <div>
                  <p class="option-c">
                    Pour les infirmières cliniciennes, médecins spécialistes, pharmacienne et travailleuse sociale :
                    Veuillez communiquer directement avec la clinique, dans les heures ouvrables, en composant le
                    579-995-0789.
                  </p>
                </div>
              </div>
            </div>







          </div>
        </div>

        <div class="sec">
          <div>
            <img src="~assets/illustrations/positive.svg" alt="">
          </div>
          <div>
            <p class="section-title-choix">Patient inscrit à un IPSPL de la Clinique Médicale Mères et Monde*</p>
            <div>
              <div class="options">
                <label class="special" for="specialistListISPL">Choisissez votre spécialiste</label>
                <!-- <p class="arrowdown">&#8595;</p> -->
                <select name="specialistListISPL" id="specialistListISPL" v-model="selectedOptionISPL">
                  <option value="optionISPLB">Choisir une option</option>
                  <!-- <option value="optionA">Dr Richard Beaulieu</option>
                  <option value="optionA">Dr Maude Bélanger</option>
                  <option value="optionA">Dr Ariane Bourassa</option>F
                  <option value="optionA">Dr Pierre-Charles Deschênes</option>
                  <option value="optionA">Dr Anne Gosselin-Brisson</option>
                  <option value="optionA">Dr Noémy Gascon</option>
                  <option value="optionA">Dr Charles Matthieu Grégoire</option>
                  <option value="optionA">Dr Véronique Jacob</option>
                  <option value="optionA">Dr Marie-France Laberge</option>
                  <option value="optionA">Dr Geneviève Lavoie</option>
                  <option value="optionA">Dr Cynthia Lemay</option>
                  <option value="optionA">Dr Geneviève Payeur</option>
                  <option value="optionA">Dr Tanya Vigeant</option>
                  <option value="optionA">Dr Sinead Vigeant</option> -->

                  <!-- <option value="optionB"> Dr Christine Larocque</option> -->
                  <option value="optionISPLB">Valérie Huot</option>
                  <option value="optionISPLB">Caroline Normand</option>
                  <option value="optionISPLB">Ariane Thibault</option>
                  <!-- 
                  <option value="optionC">Pour les infirmières cliniciennes
                  </option>
                  <option value="optionC">Pour les médecins spécialistes
                  </option>
                  <option value="optionC">Pour les pharmaciens(nes)
                  </option>
                  <option value="optionC">Pour les travailleurs(euses) sociale</option> -->

                </select>
              </div>
              <!-- <div v-if="selectedOptionISPL === 'optionISPLA'">
                <a class="button" href="https://rvsq.gouv.qc.ca/prendrerendezvous/Principale.aspx?culture=fr">
                  Prenez rendez-vous
                </a>
              </div> -->
              <div v-if="selectedOptionISPL === 'optionISPLB'">
                <a class="button" href="https://gmfmem.portail.medfarsolutions.com/fr/login/">
                  Prenez rendez-vous
                </a>
              </div>
              <!-- <div v-if="selectedOptionISPL === 'optionISPLC'">
                <div>
                  <p class="option-c">
                    Pour les infirmières cliniciennes, médecins spécialistes, pharmacienne et travailleuse sociale :
                    Veuillez communiquer directement avec la clinique, dans les heures ouvrables, en composant le
                    579-995-0789.
                  </p>
                </div>
              </div> -->
            </div>
            <!-- <a class="button" href="https://gmfmem.portail.medfarsolutions.com/fr/login/">Prenez rendez-vous</a> -->
          </div>
        </div>

        <div class="third">
          <div>
            <img src="~assets/illustrations/onlinecomp.svg" alt="">
          </div>
          <div>
            <p class="section-title-choix">Patient non-inscrit à la Clinique Médicale Mères et Monde</p>
            <a class="button" href="https://rvsq.gouv.qc.ca/accueil/index.html">Rendez-vous Santé Québec</a>
          </div>
        </div>

        <div>
          <div>
            <img src="~assets/illustrations/phonedraw.svg" alt="">
          </div>
          <div>
            <p class="section-title-choix"> Pour les infirmières cliniciennes, médecins spécialistes, pharmacienne et
              travailleuse sociale :
              Veuillez communiquer directement avec la clinique, dans les heures ouvrables, en composant le
              579-995-0789.</p>

          </div>
        </div>
      </div>
      <div class="more">
        <p>
          * Appuyez <a class="ici" href="/nos-services/medecine-familiale/">ici</a> pour la description des types de
          rendez-vous
          disponibles en médecine familiale pour les patients
          inscrits à un médecin/IPSPL de la clinique.


        </p>
      </div>
    </article>


    <div class="more-grey">
      <img src="~assets/icons/PLA_CliniqueMeresMonde_NormesGraphique_V1_acompleter-3.png" class="flying-logo"></img>
      <div class="dispo-grid">
        <div>
          <img src="~assets/illustrations/byphone.svg" alt="">
        </div>
        <div class="more-grey-text-wrap">
          <p>
            Si vos critères de rendez-vous ne correspondent à aucune disponibilité ou pour assistance, SVP communiquez
            avec nos téléphonistes au <a class="phone" href="tel:579-995-0789">579-995-0789</a>
          </p>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref } from 'vue';

const selectedOption = ref('optionA');
const selectedOptionISPL = ref('optionISPLB');
</script>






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

ul {
  padding-left: 20px;
}

li {
  padding-bottom: 20px;
}

p {
  max-width: 100%;
}

img {
  width: 100%;
  max-height: 170px;
  position: relative;
  margin: 0 auto 30px;
}

.special {
  font-size: 1.1rem;
  font-weight: 600;
  color: #333 !important;
  margin-bottom: 0.7rem;
  text-align: center;
  margin-top: 0.7rem;
}

.arrowdown {
  font-weight: 700;
}

.option-c {
  font-size: 1rem;
}

.page-wrap {
  padding-bottom: 0;
}

.masthead {
  background: url('~assets/images/contactnous.jpg') no-repeat center right;
  background-size: cover;
}

.paragraph {
  margin-top: 50px;
}

.title-border {
  border-bottom: 4px solid var(--ligne-pale);
  /* opacity: 0.3; */
}

.grid-choix-list {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  margin-top: 50px;
  margin-bottom: 50px;
}

.grid-choix-list>div:first-child {
  /* border: 1px solid var(--main-pale); */
  border-radius: 20px;
  padding: 70px 25px;
  background-color: #f48d250e;
  transition: 350ms;
}

.grid-choix-list>div.sec {
  /* border: 1px solid var(--main-pale); */
  border-radius: 20px;
  padding: 70px 25px;
  background-color: #113b620e;
  transition: 350ms;
}

.grid-choix-list>div.third {
  /* border: 1px solid var(--main-pale); */
  border-radius: 20px;
  padding: 70px 25px;
  background-color: #113b620e;
  transition: 350ms;
}

.grid-choix-list>div:last-child {
  /* border: 1px solid var(--main-pale); */
  border-radius: 20px;
  padding: 70px 25px;
  background-color: #f48d250e;
  transition: 350ms;
}

.grid-choix-list>div:first-child:hover {
  background-color: #f48d2525;
}

.grid-choix-list>div.sec:hover {
  background-color: #113b6225;
}

.grid-choix-list>div.third:hover {
  background-color: #113b6225;
}

.grid-choix-list>div:last-child:hover {
  background-color: #f48d2525;
}

.more {
  border-radius: 20px;
  padding: 25px;
  background-color: #b4b4b42e;
}

.more p {
  margin: 0;
  padding: 0;
  font-size: 1.2rem;
}



.section-title-choix {
  text-align: center;
  font-weight: 600;
  line-height: 1.5;
  font-size: 1.3rem;
  /* min-height: 116px; */
}


.grid-choix-list p {
  /* font-size: 1.1rem; */
  /* padding-bottom: 0; */
  margin-bottom: 0;
}

a.button {
  background-color: var(--main-pale);
  padding: 10px 20px;
  font-weight: 700;
  color: #000;
  color: #fff;
  border-radius: 3px;
  /* text-align: center; */
  display: inline-block;
  left: 50%;
  position: relative;
  transform: translateX(-50%);
  transition: 250ms;
  /* width: 90%; */
  text-align: center;
  line-height: 1.5;
}

a.button:hover,
a.button:active,
a.button:focus {
  background-color: #333;
}

a.ici {
  font-weight: 700;
  color: var(--main-pale);
  text-decoration: underline;
  font-size: 1.4rem;
  /* letter-spacing: 5px; */
  padding: 0 5px;
}

a.phone {
  color: var(--main-pale);
  font-weight: 700;
  font-size: 1.2rem;
  letter-spacing: 2px;
  white-space: nowrap;
  ;
}

.more-grey {
  /* border-radius: 20px; */
  padding: 70px 25px 50px;
  background-color: #b4b4b42e;
  margin-top: 100px;
  position: relative;
}

.more-grey-text-wrap {
  /* background-color: red; */
  display: flex;
  align-items: center;
}

.dispo-grid {
  display: grid;
  grid-template-columns: 2fr 3fr;
  gap: 1rem;
  margin: 0 auto 0;
  max-width: 1180px;
  padding: 0 5vw;
}

.grid-choix-list li {
  font-size: 1.1rem;
}

.title {
  font-weight: 600;
}

.hard-color {
  background-color: orange;
  padding: 25px
}

.med-color {
  background-color: rgba(255, 166, 0, 0.775);
  padding: 25px;
}

.light-color {
  background-color: rgba(255, 166, 0, 0.458);
  padding: 25px;
}

.bottom-color {
  background: rgb(255, 197, 0);
  background: linear-gradient(180deg, rgba(255, 197, 0, 0.2749693627450981) 0%, rgba(255, 255, 255, 1) 82%);
  padding: 25px;
}

.hard-color-blue {
  background-color: #003865ce;
  padding: 25px
}

.med-color-blue {
  background-color: #0038659c;
  padding: 25px;
}

.light-color-blue {
  background-color: #00386572;
  padding: 25px;
}

.bottom-color-blue {
  background: #003865;
  background: linear-gradient(180deg, rgba(0, 56, 101, 0.232) 0%, rgba(255, 255, 255, 1) 82%);
  padding: 25px;
}










/* .grid-liste {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0rem 6rem;
} */

.sub {
  font-weight: 600;
  padding: 10px 0 5px;
}

.score {
  font-weight: 400;
  padding-bottom: 8px !important;
  margin-bottom: 16px;
}

@media only screen and (max-width:1000px) {

  .grid-choix-list {
    display: grid;
    grid-template-columns: 1fr;
    gap: 1rem;
    margin-top: 50px;
  }

  .grid-choix-list>div {
    display: grid;
    grid-template-columns: 1fr 2fr;
    gap: 1rem;
  }


}


@media only screen and (max-width:1024px) {
  a {
    font-size: 1.1rem;
  }

}

@media only screen and (max-width:820px) {
  a.button {
    padding: 10px 20px;
  }

  a.ici {
    font-weight: 700;
    color: var(--main-pale);
    text-decoration: underline;
    font-size: 0.9rem;
    /* letter-spacing: 5px; */
    padding: 0 3px;
    font-style: italic;
  }

  a.phone {
    color: var(--main-pale);
    font-weight: 700;
    font-size: 1rem;
    letter-spacing: 2px;
    white-space: nowrap;
    padding: 0;
    ;
  }

  .more {
    background-color: #fff;
    padding-top: 0;
  }

  .more p {
    margin: 0;
    padding: 0;
    font-size: 0.9rem;
    font-style: italic;
    color: grey;
    line-height: 1.3;
  }

  .grid-choix-list {
    margin-bottom: 1rem;
  }

  .more-grey {
    margin-top: 0;
  }

  .dispo-grid {
    grid-template-columns: 1fr;
  }

  .dispo-grid img {
    max-height: 130px;
  }
}


@media only screen and (max-width: 634px) {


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
    max-height: 70px;
    margin-bottom: 0px;
  }

  .page-wrap {
    padding: 50px 0 50px
  }

  .page-wrap p {
    padding-bottom: 1rem;
    margin-bottom: 0;
  }

  .grid-choix-list {
    display: grid;
    grid-template-columns: 1fr;
    gap: 1.5rem;
    margin-top: 30px;
  }

  .grid-choix-list>div {
    display: grid;
    grid-template-columns: 1fr;
    gap: 1rem;
  }

  .grid-choix-list>div:first-child {
    /* border: 1px solid var(--main-pale); */
    border-radius: 20px;
    padding: 30px 25px;
    background-color: #f48d2525;
  }



  .grid-choix-list>div.sec {
    /* border: 1px solid var(--main-pale); */
    border-radius: 20px;
    padding: 30px 25px;
    background-color: #113b6225;
  }

  .grid-choix-list>div.third {
    /* border: 1px solid var(--main-pale); */
    border-radius: 20px;
    padding: 30px 25px;
    background-color: #f48d2525;
  }

  .grid-choix-list>div:last-child {
    /* border: 1px solid var(--main-pale); */
    border-radius: 20px;
    padding: 30px 25px;
    background-color: #113b6225;
  }

  .section-title-choix {
    text-align: center;
    font-weight: 600;
    line-height: 1.5;
    font-size: 1rem;
    min-height: auto;
  }

  label.special {
    font-size: 0.9rem;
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




.options>label {
  /* line-height: 2; */
  /* font-size: 1.3rem; */
  color: #1d5f69;
}

select {
  display: block;
  font-size: 16px;
  font-family: sans-serif;
  font-weight: 700;
  color: #444;
  line-height: 1.3;
  padding: 0.9em 1.4em 0.8em 0.8em;
  width: 80%;
  max-width: 80%;
  left: 50%;
  position: relative;
  transform: translateX(-50%);
  box-sizing: border-box;
  margin: 0 0 0px;
  border: 2px solid var(--main);
  box-shadow: 0 1px 0 1px rgba(0, 0, 0, 0.04);
  border-radius: 3px;
  cursor: pointer;
  -moz-appearance: none;
  -webkit-appearance: none;
  appearance: none;
  background-color: rgba(255, 255, 255, 0.507);
  background-image: url("data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23007CB2%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E");
  background-repeat: no-repeat, repeat;
  background-position: right 0.7em top 50%, 0 0;
  background-size: 0.65em auto, 100%;
  margin-bottom: 1rem;
}

select::-ms-expand {
  display: none;
}

select:hover {
  border-color: #888;
}

select:focus {
  border-color: #aaa;
  box-shadow: 0 0 1px 3px rgba(59, 153, 252, 0.7);
  box-shadow: 0 0 0 3px -moz-mac-focusring;
  color: #222;
  outline: none;
}

select option {
  font-weight: normal;
}

label,
input,
textarea {
  display: block;
}

label {
  font-size: 1.1em;
  color: #1d5f69;
}
</style>