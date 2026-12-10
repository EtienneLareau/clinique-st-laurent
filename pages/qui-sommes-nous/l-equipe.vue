<template>
  <div>
    <section class="masthead" role="" aria-label="Image Description">
      <div>
        <div class="wrap-title">
          L'Équipe
        </div>
      </div>
    </section>

    <div class="page-wrap">

      <div class="title-border">
        <h1>L'Équipe</h1>
      </div>

      <div class="grid-spec-list">
        <div>
          <p class="groupe-spec-list">Nos médecins omnipraticiens</p>
        </div>
        <div>
          <ul>
            <li>Dr Maroun Abi-Saad</li>
            <li>Dr Richard Beaulieu</li>
            <li>
              Dre Maude Bélanger</li>

            <li>
              Dre Ariane Bourassa</li>
            <li>
              Dre Anne Gosselin-Brisson</li>
            <li>
              Dr Charles-Matthieu Grégoire</li>
            <li>
              Dr Marie-France Laberge</li>
            <li>
              Dr Simon-Pierre Landry</li>
            <li>
              Dre Geneviève Lavoie</li>
            <li>Dr Sébastien Lavoie</li>
            <li>Dr Pierre Olivier Lebel</li>
            <li>Dre Cynthia Lemay</li>
            <li>Dre Eva Lizeth Irigoyen Lopez</li>
            <li>Dr Marie-Pier Paris</li>
            <li>
              Dre Geneviève Payeur</li>
            <li>Dr Anouk Tastet</li>
            <li>
              Dre Sinead Vigeant</li>
            <li>
              Dre Tanya Vigeant</li>
            <li>Dr Emmanuel Deraspe</li>

            <li>Dre Noémy Gascon</li>
            <li>Dr Pierre-Charles Deschênes</li>
            <li>Dre Christine Larocque<span class="sosmall">(Hors-GMF)</span></li>
            <li>Dre Véronique Jacob</li>
          </ul>
        </div>
      </div>

      <div class="grid-spec-list">
        <div>
          <p class="groupe-spec-list">Nos médecins spécialistes</p>
        </div>
        <div>
          <ul>
            <li>Dre Geneviève Aubin<br>(Pédiatre)</li>
            <li>Dr Catherine Audet<br>(pédiatre)</li>
            <li>Dr Anne-Marie Cossette<br>(Pédiatre)</li>
            <li>Dr Amy Ducharme<br>(Dermatologue)</li>
            <li>Dre Vanessa Gadoury-Lévesque <br>(Allergologue pédiatrique)</li>
            <!--
            <li>Dr Amy Ducharme<br>(Dermatologue)</br></li> ( retirez fin mars)-->
          </ul>
        </div>
      </div>

      <div class="grid-spec-list">
        <div>
          <p class="groupe-spec-list">
            Nos infirmiers(ères) praticiens(nes) spécialisés(ées)
          </p>
        </div>
        <div>
          <ul>
            <!-- <li>Mme Ariane De la Durantaye</li> -->
            <li>
              Mme Valérie Huot</li>
            <li>
              Mme Caroline Normand</li>

            <li>
              Mme Ariane Thibault
            </li>
          </ul>
        </div>
      </div>

      <div class="grid-spec-list">
        <div>
          <p class="groupe-spec-list">
            Nos infirmières cliniciennes
          </p>
        </div>
        <div>
          <ul>
            <!-- <li>Mme Stéphanie Côté-Daigneault</li> -->
            <li>Claudia Barbeau</li>
            <li>Stéphanie Côté-Daigneault (inf. Cheffe des infirmières auxiliaires)</li>
            <li>Mme Annie Gervais</li>
            <li>
              Mme Kate Gingras</li>
            <li>
              Mme Josiane Rudolph
            </li>
            <li>Anna Vinitsky</li>

          </ul>
        </div>
      </div>

      <div class="grid-spec-list">
        <div>
          <p class="groupe-spec-list">
            Nos infirmières auxiliaires
          </p>
        </div>
        <div>
          <ul>

            <li>Mme Fanny Despins</li>
            <li>Samantha Dubois</li>
            <li>Mme Megan Lauzon</li>

            <li>Nadine Desjardins</li>

            <li>Charles Matte</li>
            <li>Mme Cathy Richer</li>
            <li>Mme Marie-Philippe Roy-Lafortune</li>


          </ul>
        </div>
      </div>


      <div class="grid-spec-list">
        <div>
          <p class="groupe-spec-list">
            Notre personnel administratif
          </p>
        </div>
        <div>
          <ul>
            <li>Mme Tanéa Brown (Coordonatrice Médicale)</li>
            <li>Mme Valérie Beauchamp</li>
            <!-- <li>Mme Valérie Caillard</li> -->
            <li>Mme Suzanne Cabral</li>
            <li>
              Mme Sylvie Grisolet</li>
            <li>Mme Hélène</li>
            <li>Mme Nathalie Lavergne</li>
            <li>Mme Geneviève Martimbeau</li>
            <li>Mme Roseanna</li>
            <li>Mme Nathalie</li>
            <li>
              Mme Lilyann Sigouin</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>



<script>

export default {
  methods: {
    Revealdesfosses() {
      document.querySelector('.show-un').classList.toggle('show-me-un')
      document.querySelector('.bouton-un').style.display = "none"
      // if (document.querySelector('.bouton-un').innerHTML != 'Voir moins') {
      //   document.querySelector('.bouton-un').innerHTML = 'Voir moins'
      // } else {
      //   document.querySelector('.bouton-un').innerHTML = 'Voir plus'
      // }

    },

    Revealdestess() {
      document.querySelector('.show-deux').classList.toggle('show-me-deux')
      document.querySelector('.bouton-deux').style.display = "none"
      // if (document.querySelector('.bouton-un').innerHTML != 'Voir moins') {
      //   document.querySelector('.bouton-un').innerHTML = 'Voir moins'
      // } else {
      //   document.querySelector('.bouton-un').innerHTML = 'Voir plus'
      // }

    }
  }
}
</script>

<style scoped>
h1 {
  font-family: var(--mont);
  font-weight: 600;
  font-size: 2.8rem;
  color: var(--main-dark-2);
  padding-bottom: 8px;
  text-align: left;
}

.sosmall {
  font-size: 1rem;
}

.grid-spec-list {
  display: grid;
  grid-template-columns: 2fr 3fr;
  gap: 45px;
  margin: 100px 0 150px;
}

.grid-spec-list>div:last-child {
  border-left: 10px solid var(--main-pale);
}

.grid-spec-list li {
  font-size: 1rem;
}

.groupe-spec-list {
  font-weight: 600;
  text-align: right;
  font-size: 1.1rem;
}

.grid-spec-list ul {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0 4rem;
}

.title-border {
  border-bottom: 4px solid var(--ligne-pale);
  /* opacity: 0.3; */
}

.page-wrap {
  max-width: calc(1500px + 10vw);
  padding-bottom: 0;
}

p {
  /* margin-bottom: 0; */
  text-align: left;
  font-weight: 300;
  font-size: 1.4rem;
}

img {
  border-radius: 2px;
  height: auto;
  width: 100%;

}

button {
  background-color: var(--main-dark-2);
  padding: 10px 25px;
  border-radius: 3px;
  border: 1px solid var(--main-dark-2);
  color: #fff;
  font-weight: 400;
  text-transform: uppercase;
  cursor: pointer;
}

.hero-img-top {
  max-width: 2100px;
  margin: 0 auto;
}

.slag {
  padding-top: 60px;







}

.grid-equipe {
  display: grid;
  grid-template-columns: 1fr 1fr auto;
  gap: 5vw;
  width: 90%;
  max-width: 1500px;
  margin: 100px auto 0px;
}

.grid-equipe:last-child {
  margin-bottom: 100px;
}

.wight {
  grid-template-columns: auto 1fr 1fr !important;
}

.floaty {
  width: 5vw;
}


.pull-left {
  left: 0px;
  position: relative;
}


.pull-right {
  right: 0;
  position: relative;

}

.show-un,
.show-deux {
  height: 0;
  overflow: hidden;
}

.show-me-un {
  transition: 200ms ease-in-out;
  /* height: 410px; */
  height: auto;
  padding: 0px 0;
}


.show-me-deux {
  transition: 200ms ease-in-out;
  /* height: 1580px; */
  height: auto;

  padding: 0px 0;
}

.nom {
  font-size: 2rem;
  color: var(--main-dark-2);
  /* font-weight:600; */
  font-family: var(--audrey-bold);
  margin-bottom: 0px;
}

.job {
  font-weight: 400;
}

.wrap-comp-logo {
  padding: 30px 0 20px;
  width: 100%;
  height: 80px;
  position: relative;
  margin-bottom: 20px;
}

.comp-logo {
  width: 90%;
  height: auto;
  /* border-radius: 100px; */
  position: absolute;
  left: 50%;
  bottom: 0;
  transform: translateX(-50%);
}

.bump-top {
  bottom: 5px;
}

.grid-team {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 6rem;
  width: 90%;
  max-width: 1380px;
  margin: 100px auto;

}

.masthead {

  background: url('~assets/images/highfive.jpg') no-repeat center center;
  background-size: cover;

}




@media only screen and (max-width:1280px) {

  .grid-equipe {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 5vw;
    width: 90%;
    max-width: 1500px;
    margin: 100px auto 0px;
  }

  .grid-equipe:last-child {
    margin-bottom: 100px;
  }

  .wight {
    grid-template-columns: 1fr 1fr !important;
  }

  .floaty {
    display: none;
    width: 5vw;
  }

}
</style>


<style scoped>
/* h1 {
  font-size: 6.5rem;
  text-align: center;
  font-weight: 300;
  color: #333;
  letter-spacing: 10px;
  position: relative;
  z-index: 10;
} */

h2 {
  font-size: 4rem;
  margin-bottom: 1.5rem;
  padding-top: 1rem;
  color: grey
}

.title {
  width: 90%;
  max-width: 1120px;
  margin: 0 auto;
  padding-top: 30px;
}

.title-left {
  text-align: left;
  margin-bottom: 0;
  line-height: 1.4;
}

.title-right {
  text-align: right;
  padding-right: 10%;
  line-height: 1.2;
  color: var(--main-dark-2);
  top: 0px;
}

@media only screen and (max-width:1580px) {
  /* h1 {
    font-size: 3rem;
    text-align: center;
    font-weight: 300;
    color: #333;
    letter-spacing: 10px;
    position: relative;
    z-index: 10;
  } */
}

@media only screen and (max-width:820px) {
  h1 {
    font-family: var(--mont);
    font-weight: 600;
    font-size: 1.2rem;
    color: var(--main-dark-2);
    padding-bottom: 8px;
    text-align: left;
  }

  .grid-spec-list li {
    font-size: 1rem;
  }


  .page-wrap {
    max-width: auto;
    padding-left: 0;
    padding-right: 0;
    padding-top: 50px;
  }

  .grid-spec-list {
    display: grid;
    grid-template-columns: 1fr;
    gap: 0;
    margin: 50px 0 50px;
  }


  .grid-spec-list>div:last-child {
    border-left: 4px solid var(--main-pale);
    /* border-left:none; */
  }

  .grid-spec-list ul {
    gap: 0rem;
    padding-left: 5%;
    grid-template-columns: 1fr;
  }



  .groupe-spec-list {
    font-weight: 600;
    text-align: left;
    font-size: 1.1rem;
  }







}


@media only screen and (max-width:717px) {


  h2 {
    font-size: 1.1rem;
    margin-bottom: 1.5rem;
    padding-top: 1rem;
    color: grey
  }

  p {
    font-size: 1rem;
    margin-bottom: 1rem;
  }

  ul {
    padding-left: 30px;
  }

  li {
    font-size: 1rem;
    padding-bottom: 10px;
  }

  .bump-on-mobile {
    padding-bottom: 70px;
  }

  .sosmall {
    font-size: 0.9rem;
  }

  /* 
  .show-me-un {
    transition: 200ms ease-in-out;
    height: 370px;
    padding: 0px 0;
  } */
  /* 
  .show-me-deux {
    height: 1396px;
  } */


  .nom {
    font-size: 1.4rem;
    color: var(--main-dark-2);
    /* font-weight:600; */
    font-family: var(--audrey-bold);
    margin-bottom: 0px;
  }

  .job {
    font-weight: 400;
    font-size: 1rem;
  }

  .grid-equipe {
    display: grid;
    grid-template-columns: 1fr;
    gap: 1rem;
    width: 90%;
    max-width: 1300px;
    margin: 0px auto 0px;
    padding-top: 50px;
  }

  .grid-equipe:last-child {
    margin-bottom: 0px;
  }


  .wight {
    grid-template-columns: 1fr !important;
  }

  .pull-left {
    left: 0px;
    position: relative;
  }


  .pull-right {
    left: 0px;
    position: relative;
  }


  .grid-team {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1rem;
    width: 90%;
    max-width: 1380px;
    margin: 20px auto 50px;
  }


  .wrap-comp-logo {
    padding: 30px 0 20px;
    width: 100%;
    height: 80px;
    position: relative;
    margin-bottom: 20px;
  }

  .comp-logo {
    width: 90%;
    height: auto;
    /* border-radius: 100px; */
    position: absolute;
    left: 50%;
    bottom: 0;
    transform: translateX(-50%);
  }
}

@media only screen and (max-width:1024px) {
  a {
    font-size: 1.1rem;
  }

}

@media only screen and (max-width: 820px) {

  a {
    width: fit-content;
  }

}

@media only screen and (max-width: 734px) {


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
    font-size: 0.9rem;
    padding: 8px 10px 8px;
    border-radius: 3px;
  }
}
</style>