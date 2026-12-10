<template>
  <div class="good-blue">
    <section class="masthead" role="" aria-label="Image Description">
      <div class="shadow-ninja"></div>
      <div class="mid">
        <div class="wrap-title">
          <div class="box-wrapee">
            <div>
              <!-- <h1 class="">Clinique médicale<br><span style="font-style: italic; font-weight:400">à Prévost</span>
              </h1> -->

              <!-- GMF Prévost
                Clinique Médecine familiale 0-110 ans -->
              <!-- </h1> -->

              <h1 class="">Pour les résidents de la région d'Halifax</h1>
              <p class="h1-small">Bénéficiez d'un service de consultation virtuel, depuis le confort de
                votre foyer. </p>
              <div>
                <a href="/" class="button">Réserver une consultation virtuelle à domicile</a>
                <!-- <a href="/" class="button">Pour les enfants</a> -->
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
a.button {
  background-color: var(--main-pale);
  background-color: grey;
  padding: 20px 20px;
  font-weight: 700;
  color: #000;
  color: #fff;
  border-radius: 2px;
  border: 1px solid #fff;
  /* text-align: center; */
  display: inline-block;
  /* left: 50%; */
  position: relative;
  /* transform: translateX(-50%); */
  transition: 250ms;
  line-height: 1.4;

  margin-bottom: 10px;
}

a.button:hover,
a.button:active,
a.button:focus {
  background-color: #333;
}

.h1-small {
  font-size: 2.5rem;
  line-height: 1;
  padding: 0;
  margin: 0;
  color: #fff;
  font-weight: 400;
  text-transform: inherit;
  text-align: left;
  font-style: unset;
  line-height: 1.5;
  margin-top: 20px;
  max-width: 800px;
}

.good-blue {
  padding: 0;
  margin: 0;
}

.masthead {
  position: relative;
  width: 100%;
  /* max-width:1840px; */
  padding: 0 0;
  height: calc(55vh - 151px);
  /* if you don't want it to take up the full screen, reduce this number */
  min-height: 900px;
  /* overflow: hidden; */

  background: url('~assets/images/halifax.jpg') no-repeat center center;
  background-size: cover;
  background-color: var(--beige);
  background-color: #fff;
  background-color: var(--fond);
}

.shadow-ninja {
  width: 100%;
  height: 100%;
  position: absolute;
  top: 0;
  left: 0;
  background: linear-gradient(90deg, #000000a7, #ffffff00);
}

.mid {
  position: relative;
  width: 90%;
  max-width: 2100px;
  margin: 0 auto;
  min-height: 800px;
}

.wrap-title {
  position: absolute;
  top: 50%;
  left: 0%;
  transform: translateY(-50%);
  max-width: 900px;
  text-align: left;

}

.box-wrapee {
  padding: 100px 0;
}

h1,
span {
  font-style: normal;
  font-size: 4.375rem;
  /* font-size: 3.441rem; */
  /* max-width: 650px; */
  line-height: 1.31;
  color: #fff;
  /* margin-bottom: 40px; */
  text-align: left;
  text-transform: uppercase;
}

@media only screen and (max-width:1024px) {
  a {
    font-size: 1.1rem;
  }

  .masthead {
    padding-left: 2%;
    padding-right: 2%;
  }

}

@media only screen and (max-width: 820px) {
  h1 {
    margin-bottom: 20px;
    font-size: 3rem;
  }

  a {
    width: fit-content;
  }

  .h1-small {
    font-size: 2rem;
  }


  .wrap-title {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 100%;
  }


  .box-wrapee {
    /* max-width: 100%;
  margin: 0 auto;
  width: 95%; */
    /* background-color: #e1d0be17; */
    padding: 20px;
  }

  .sous {
    margin-bottom: 20px;
  }

  .masthead {
    min-height: 550px;
    /* background: url('~assets/images/hero.jpg') no-repeat center; */
  }

  .mid {
    width: 90%;
    min-height: 550px;
    margin: 0 20px;
  }

  .bottom-wrap {
    display: grid;
    grid-template-columns: repeat(1, 1fr);
    gap: 1rem;
    /* width: 100%; */
    position: relative;
    left: 0;
    transform: translateX(0%);
    bottom: auto;
  }
}

@media only screen and (max-width: 734px) {
  .masthead {}

  /* 
  .box-wrapee {
    padding-top:25vh;
    max-width:90%;
  } */
  .box-wrapee {
    padding: 0;
  }

  .shadow-ninja {
    width: 100%;
    height: 100%;
    position: absolute;
    top: 0;
    left: 0;
    background: linear-gradient(90deg, #000000ad, #00000049);
  }


  .bottom-wrap {
    gap: 0.6rem;
  }

  h1,
  span {
    font-size: 8vw;
    margin-bottom: 1.2rem;
    /* font-weight: 700; */
    /* line-height: 1.21; */
  }

  .h1-small {
    font-size: 5vw;
    font-weight: 500;
    margin-bottom: 10px;
  }

  a.button {
    padding: 10px 10px 9px;
    margin: 0;
    text-decoration: none;
    color: #ffffff;
    font-size: 0.9rem;
    line-height: 1;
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

  .sous {
    font-size: 1.2rem;
    font-weight: 400 !important;
  }
}
</style>