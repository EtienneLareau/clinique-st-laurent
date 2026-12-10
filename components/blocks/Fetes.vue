<template>
  <div id="fete">
    <div class="container">

      <div class="grid">
        <div class="bgimg"></div>
        <div class="text-wrap">
          <h2>Horaire des Fêtes 2025</h2>
          <div class="fintxt">
            <p>
              L'équipe de la Clinique Médicale Mères et Monde vous souhaite de joyeuses fêtes et une merveilleuse année
              2026 remplie de succès, de bonheur et de santé.
            </p>
          </div>
          <div class="sub-grid">
            <div>
              <p class="title"> Semaine 1</p>
              <div>
                <ul>
                  <li>
                    Lundi 22 décembre: 8h à 20h</li>
                  <li>
                    Mardi 23 décembre: 8h à 20h</li>
                  <li>
                    Mercredi 24 décembre: 8h à 15h</li>
                  <li style="color: red;font-weight:900;">
                    <span><img class="gui gui-left" src="~assets/illustrations/gui.png" alt=""></span>
                    Jeudi 25 décembre: 11h à 15h
                    <span><img class="gui" src="~assets/illustrations/gui.png" alt=""></span>
                  </li>
                  <li>
                    Vendredi 26 décembre: 10h à 15h</li>
                  <li>
                    Samedi 27 décembre: 8h à 12h</li>
                  <li>
                    Dimanche 28 décembre: 8h à 16h</li>
                </ul>
              </div>
            </div>
            <div>
              <p class="title">Semaine 2</p>
              <div>
                <ul>
                  <li>
                    Lundi 29 décembre: 8h à 20h</li>
                  <li>
                    Mardi 30 décembre: 8h à 20h</li>
                  <li>
                    Mercredi 31 décembre: 8h à 15h</li>
                  <li class="supa">🍾
                    Jeudi 1er janvier: 11h à 15h
                    🍾
                  </li>
                  <li>
                    Vendredi 2 janvier: 10h à 15h</li>
                  <li>
                    Samedi 3 janvier: 8h à 12h</li>
                  <li>
                    Dimanche 4 Janvier: 8h à 12h
                  </li>

                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
export default {

}
</script>

<style scoped>
h2 {

  font-weight: 400;
  font-style: normal;
  font-size: 4rem;
  text-align: center;
  color: red;
  text-shadow: 3px 4px #bddfd1;
  line-height: 1.1;
}

ul {
  padding-left: 0;
}

li {
  text-align: center;

  font-weight: 500;
  font-style: normal;
  font-size: 1.5rem;
  line-height: 1.6;
  ;
}

p {

  font-weight: 500;
  font-style: normal;
  font-weight: 2rem;
  color: red;
  /* text-shadow: 2px 2px #bddfd1; */
}

.fintxt {
  padding: 25px 25px 0px;
  max-width: 800px;
  text-align: center;
  left: 50%;
  position: relative;
  transform: translateX(-50%);
}

.fintxt p {
  font-size: 1.5rem;
  ;
}

.gui {
  width: 20px;
  display: inline-block;
}

.gui-left {
  transform: rotateY(180deg);
}

.title {
  text-align: center;
  font-size: 2rem;
}

.text-wrap {
  padding: 50px;
}

.container {
  margin-top: 1.2rem;
  margin-bottom: 1.2rem;
}

.grid {
  display: grid;
  grid-template-columns: 30% 70%;
  gap: 0;
  width: 100%;
  /* max-width: 1680px; */
  margin: 0 auto;
}

.sub-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  max-width: 1000px;
  left: 50%;
  position: relative;
  transform: translateX(-50%);
}

.sub-grid>div {
  padding: 50px 0;
}

.bgimg {
  background: url('~assets/images/perno.jpg') no-repeat center center;
  background-size: cover;
  width: 100%;
  height: 100%;
}

@media only screen and (max-width:1730px) {

  p,
  li {
    font-size: 1.6rem;
  }

  .title {
    font-size: 2rem;
  }

  .sub-grid {
    gap: 1.5rem;
  }

  .text-wrap {
    padding: 50px 20px;
  }
}

@media only screen and (max-width:1310px) {
  .sub-grid {
    grid-template-columns: 1fr;
    gap: 0;
  }

  p {
    margin: 0;
  }

  li {
    line-height: 1.3;
  }

  .sub-grid>div {
    padding: 20px 0;
  }
}

@media only screen and (max-width:717px) {
  h2 {
    font-size: 2.8rem;
  }

  .title {
    font-size: 1.15rem;
  }

  li {
    font-size: 1rem;
  }

  .grid {
    grid-template-columns: 1fr;
  }

  .grid>div:first-child {
    height: 200px;
    background-position: center -50px;
  }

  .fintxt {
    padding-bottom: 15px;
  }

  .fintxt p {
    font-size: 1rem;
  }


}





















@-webkit-keyframes animationgradienttitle {
  0% {
    background-position: 0 1600px;
  }

  100% {
    background-position: 1600px 0;
  }
}

@keyframes animationgradienttitle {
  0% {
    background-position: 0 1600px;
  }

  100% {
    background-position: 1600px 0;
  }
}


.supa {
  color: #fc3735;
  background: -webkit-linear-gradient(left, #fe3b3b, #105bdd, #f8e255, #3dff43, #fe3b3b);
  background-size: 1600px 200px;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  -webkit-animation-duration: 3s;
  animation-duration: 3s;
  -webkit-animation-name: animationgradienttitle;
  animation-name: animationgradienttitle;
  -webkit-animation-iteration-count: infinite;
  animation-iteration-count: infinite;
  -webkit-animation-fill-mode: forwards;
  animation-fill-mode: forwards;
}
</style>