<template>
  <div class="ohboy">
    <div class="circle-logo">
      <img src="~assets/icons/PLA_CliniqueMeresMonde_NormesGraphique_V1_acompleter-3.png" alt="">
    </div>
    <div class="orange-block">
      <div class="to-the-right-grid">
        <div>
          <h2>
            Nouveau facturant ?
          </h2>
        </div>
        <div class="grid-cta">
          <div class="">
            <div class="text">
              <!-- <p>Vous êtes nouveau facturant ou un médecin déjà en pratique? </p>
            <p>Vous êtes un autre professionnel de la santé et seriez intéressé à une
              pratique en GMF?</p> -->
              <p>Vous êtes nouveau facturant ou déjà en pratique et seriez intéressé à travailler en GMF ? Faites partie
                de l'équipe et réservez votre place.</p>

            </div>
            <!-- <div>
            <p>Faites partie de l'équipe et réservez votre place.
             </p>
          </div> -->
            <!-- Au plaisir de travailler avec vous. -->
          </div>
          <div class="cta lin">

            <div class="cta-center">
              <button>
                Contactez-nous
              </button>
              <!-- <a href="">
              Cmmm.gmfprevost@outlook.com
            </a> -->
            </div>
          </div>
        </div>
      </div>


    </div>
  </div>
</template>

<style scoped>
img {
  width: 100%;
  height: auto;
  max-width: 40px;
  left: 50%;
  top: 50%;
  position: relative;
  transform: translate(-50%, -50%);

}

.ohboy {
  position: relative;
  width: 100%;
  margin-top: 100px;
  /* margin-bottom:50px; */
}

.to-the-right-grid {
  display: grid;
  grid-template-columns: 2fr 3fr;
  gap: 6rem;
  width: 70%;
  margin: 0 auto;
  padding: 200px 25px 125px;
}

h2 {
  text-align: right;
  color: #fff;
}

.circle-logo {
  width: 60px;
  height: 60px;
  border-radius: 1000px;
  background-color: #fff;
  left: 50%;
  transform: translateX(-50%);
  position: absolute;
  z-index: 100;
  top: -30px;
}

.cercle {}

.orange-block {
  position: relative;
  background-color: var(--grey);
  /* color: #fff; */
  width: 100%;
  /* max-width: 1150px; */
  /* padding: 60px 100px 40px; */
  /* margin: 0 auto; */
  /* border-radius: 50px; */
}

p {
  font-size: 1.4rem;
  margin: 0;
  font-weight: 700;
  color: #fff;
  text-align: left;
}

.grid-cta {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
}

.line {
  border-width: 0 0px 0 10px;
  border-style: dotted;
  border-color: #fff;
}

.cta {
  padding: 0 0px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.cta-center {
  text-align: center;
}


button {
  background: var(--orange);
  transition: background ease .25s;
  border-radius: 5px;
  display: inline-block;
  border: none;
  font-weight: bold;
  padding: 0.75rem 1.5rem;
  margin: 0 0 0px;
  text-decoration: none;
  color: #ffffff;
  font-size: 1.2rem;
  cursor: pointer;
  text-align: center;
  -webkit-appearance: none;
  -moz-appearance: none;
}

button:hover {
  background: var(--blue);
}

button:focus {
  outline: 1px solid #fff;
  outline-offset: -4px;
}


@media only screen and (max-width:620px) {
  img {
    width: 100%;
    height: auto;
    max-width: 30px;
    left: 52%;
    top: 52%;
    position: relative;
    transform: translate(-50%, -50%);

  }

  .ohboy {
    position: relative;
    width: 100%;
    margin-bottom: 25px;
  }

  .circle-logo {
    width: 70px;
    height: 70px;
    border-radius: 1000px;
    background-color: #fff;
    left: 50%;
    transform: translateX(-50%);
    position: absolute;
    z-index: 100;
    top: -35px;
    border: none;
  }

  .cercle {}

  .orange-block {
    position: relative;
    background-color: var(--grey);
    color: #fff;
    width: 95%;
    max-width: 1650px;
    padding: 70px 20px 30px;
    margin: 0 auto;
    border-radius: 20px;
  }

  p {
    font-size: 1.1rem;
    font-weight: 700;
    color: #fff;
  }

  .grid-cta {
    display: grid;
    grid-template-columns: 1fr;
    gap: 1rem;
  }

  .line {
    border-width: 0;
    border-style: none;
    border-color: none;
  }

  .cta {
    padding: 0 0px;
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .cta-center {
    text-align: center;
  }


  button {
    background: var(--orange);
    transition: background ease .25s;
    border-radius: 5px;
    display: inline-block;
    border: none;
    font-weight: bold;
    padding: 0.75rem 1.5rem;
    margin: 0 0 10px;
    text-decoration: none;
    color: #ffffff;
    font-size: 1.2rem;
    cursor: pointer;
    text-align: center;
    -webkit-appearance: none;
    -moz-appearance: none;
  }

  button:hover {
    background: var(--blue);
  }

  button:focus {
    outline: 1px solid #fff;
    outline-offset: -4px;
  }




}
</style>