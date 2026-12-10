<template>
  <div class="navigation-wrap">
    <!-- for use with <use> -->
    <svg xmlns="http://www.w3.org/2000/svg" hidden>
      <symbol id="arrow" viewbox="0 0 16 16">
        <polyline points="4 6, 8 10, 12 6" stroke="#828282" stroke-width="2" fill="transparent"
          stroke-linecap="round" />
      </symbol>
    </svg>
<!-- 
    <div class="swim">
      <img class="overrule" src="~/assets/images/PLA_logo_MeresMonde_Logo_RVB_renverser.png" alt="" width="230" height="55" />
    </div> -->



    <nav role="navigation">
      <!-- <button class="hamb" role="button" aria-label="Menu" @click="toggleMenu">
        
        <div>
          <div class="bar-one"></div>
          <div class="bar-two"></div>
          <div class="bar-three"></div>
        </div>
      </button> -->

      <div class="nav-bar">
        <span>
          <a href="/">
            <img class="classy" src="~/assets/images/PLA_logo_MeresMonde_Logo_RVB_renverser.png" alt="" width="230" height="55" />
          </a>
        </span>

        <ul class="navi">
          <!-- <li class="mobile-logo dice-logo">
            <span class="logo-wrap" @click="toggleMenu" @keyup="toggleMenu">
              <a href="/" class="logo-wrap-mobile">
                <img src="~/assets/images/PLA_logo_MeresMonde_Logo_RVB_renverser.png" alt="" width="230" height="55" />
              </a>
            </span>
          </li> -->

          <li class="push-up-menu dice centered-start">
          <li class="dice">
            <a href="/">Accueil</a>
          </li>
          </li>
          <li class="dice">
            <a href="#a-propos">Qui sommes-nous</a>
          </li>
          <!-- <li class="dice">
            <nuxt-link :to="{ path: '/',hash:'#nos-services'}">Nos services</nuxt-link>
            </li> -->
          <!-- <li class="dice">
            <nuxt-link :to="{ path: '/',hash:'#notre-equipe'}">Notre équipe</nuxt-link>
            </li> -->
          <li class="dice">
            <a href="#facturant">Pourquoi venir travailler avec nous</a>
          </li>

          <!-- 
          <li @mouseleave="openMenuDesktopUnLeave" class="dice">
            <button @click="openMenuDesktopUn" @keyup="openMenuDesktopUn">
              Polyclinique
              <svg class="arrow-first" aria-hidden="true" width="16" height="16">
                <use xlink:href="#arrow" />
              </svg>
            </button>
            <ul class="dropdown menu-desktop-un">
              <li class="drop">
                <a href="/la-polyclinique/historique-de-la-clinique">Historique de la clinique</a>
              </li>
              <li class="drop" @click="toggleMenu">
                <a href="/la-polyclinique/notre-vision">Notre vision</a>
              </li>

              <li class="drop">
                <a href="/la-polyclinique/fonctionnement-general">Fonctionnement général</a>
              </li>
              <li class="drop">
                <a href="/la-polyclinique/frais-accessoires">Frais accessoires</a>
              </li>
            </ul>
          </li>

          <li @mouseleave="openMenuDesktopTroisLeave" class="dice">
            <button @click="openMenuDesktopTrois" @keyup="openMenuDesktopTrois">
              Services
              <svg class="arrow-third" aria-hidden="true" width="16" height="16">
                <use xlink:href="#arrow" />
              </svg>
            </button>
            <ul class="dropdown menu-desktop-trois">
              <li class="drop">
                <a class="bold-rdv" href="/prendre-un-rendez-vous/">Prendre un rendez-vous</a>
              </li>
              <li class="drop">
                <a href="/services/groupe-de-medecine-familiale">Groupe de médecine familiale (GMF)</a>
              </li>

              <li class="drop">
                <a href="/services/clinique-d-urgence-sans-rendez-vous">Clinique d’urgence sans rendez-vous</a>
              </li>

              <li class="drop">
                <a href="/services/clinique-de-medecins-specialistes">Clinique de médecins spécialistes</a>
              </li>

              <li class="drop">
                <a href="/services/clinique-de-perfusion">Clinique de perfusion</a>
              </li>

              <li class="drop">
                <a href="/services/prelevement-sanguin">*Prélèvement sanguin*</a>
              </li>
            </ul>
          </li>

          <li class="dice">
            <a href="/notre-equipe/" @focus="openMenuDesktopUnLeave">Équipe</a>
          </li>

          <li class="dice" @mouseleave="openMenuDesktopDeuxLeave" @focus="openMenuDesktopUnLeave">
            <button @click="openMenuDesktopDeux" @keyup="openMenuDesktopDeux" @focus="openMenuDesktopUnLeave">
              Ressources
              <svg class="arrow-second" aria-hidden="true" width="16" height="16">
                <use xlink:href="#arrow" />
              </svg>
            </button>
            <ul class="dropdown menu-desktop-deux">
              <li class="drop">
                <a href="/ressources/pour-les-patients/">
                  Ressources patient
                </a>
              </li>
              <li class="drop">
                <a href="/ressources/qui-peut-m-aider/">
                  Qui peut m'aider
                </a>
              </li>
              <li class="drop">
                <a href="/ressources/je-nai-pas-de-MD-de-famille">
                  Je n'ai pas de médecin de famille
                </a>
              </li>
              <li class="drop">
                <a href="/ressources/mes-informations-medicales">
                  Mes informations médicales
                </a>
              </li>
              <li class="drop">
                <a href="/foire-aux-questions/">
                  Foire aux questions
                </a>
              </li>
            </ul>
          </li>
          <li class="dice">
            <a href="/contactez-nous/" @focus="openMenuDesktopDeuxLeave">Contactez-nous</a>
          </li> -->
        </ul>
      </div>
    </nav>
  </div>
</template>

<script>
// import SwitchLang from '~/components/UI/SwitchLang.vue'
export default {
  components: {
    // SwitchLang,
  },

  methods: {
    openMenuDesktopUn() {
      console.log('Test Menu Un Open on click and close on mouse leave')
      if (
        document.querySelector('.menu-desktop-un').style.visibility !==
        'visible'
      ) {
        document.querySelector('.menu-desktop-un').style.visibility =
          'visible'
        document.querySelector('.menu-desktop-un').style.opacity = '1'
        document.querySelector('.menu-desktop-un').style.height = 'auto'
        document.querySelector('.arrow-first').style.transform =
          'rotateX(180deg)'

        document.querySelector('.menu-desktop-deux').style.visibility =
          'hidden'
        document.querySelector('.menu-desktop-deux').style.opacity = '0'
        document.querySelector('.menu-desktop-deux').style.height = '0'
        document.querySelector('.menu-desktop-trois').style.visibility =
          'hidden'
        document.querySelector('.menu-desktop-trois').style.opacity =
          '0'
        document.querySelector('.menu-desktop-trois').style.height = '0'
      } else {
        document.querySelector('.menu-desktop-un').style.visibility =
          'hidden'
        document.querySelector('.menu-desktop-un').style.opacity = '0'
        document.querySelector('.menu-desktop-un').style.height = '0'
        document.querySelector('.arrow-first').style.transform =
          'rotateX(0deg)'
      }
    },

    openMenuDesktopUnLeave() {
      document.querySelector('.menu-desktop-un').style.visibility =
        'hidden'
      document.querySelector('.menu-desktop-un').style.opacity = '0'
      document.querySelector('.menu-desktop-un').style.height = '0'
      document.querySelector('.arrow-first').style.transform =
        'rotate(0deg)'
    },

    openMenuDesktopDeux() {
      console.log('Test Menu Deux Open on click and close on mouse leave')
      if (
        document.querySelector('.menu-desktop-deux').style
          .visibility !== 'visible'
      ) {
        document.querySelector('.menu-desktop-deux').style.visibility =
          'visible'
        document.querySelector('.menu-desktop-deux').style.opacity = '1'
        document.querySelector('.menu-desktop-deux').style.height =
          'auto'
        document.querySelector('.arrow-second').style.transform =
          'rotateX(180deg)'

        document.querySelector('.menu-desktop-un').style.visibility =
          'hidden'
        document.querySelector('.menu-desktop-un').style.opacity = '0'
        document.querySelector('.menu-desktop-un').style.height = '0'
        document.querySelector('.menu-desktop-trois').style.visibility =
          'hidden'
        document.querySelector('.menu-desktop-trois').style.opacity =
          '0'
        document.querySelector('.menu-desktop-trois').style.height = '0'
      } else {
        document.querySelector('.menu-desktop-deux').style.visibility =
          'hidden'
        document.querySelector('.menu-desktop-deux').style.opacity = '0'
        document.querySelector('.menu-desktop-deux').style.height = '0'
        document.querySelector('.arrow-second').style.transform =
          'rotateX(0deg)'
      }
    },

    openMenuDesktopDeuxLeave() {
      document.querySelector('.menu-desktop-deux').style.visibility =
        'hidden'
      document.querySelector('.menu-desktop-deux').style.opacity = '0'
      document.querySelector('.menu-desktop-deux').style.height = '0'
      document.querySelector('.arrow-second').style.transform =
        'rotate(0deg)'
    },

    openMenuDesktopTrois() {
      console.log(
        'Test Menu Trois Open on click and close on mouse leave'
      )
      if (
        document.querySelector('.menu-desktop-trois').style
          .visibility !== 'visible'
      ) {
        document.querySelector('.menu-desktop-trois').style.visibility =
          'visible'
        document.querySelector('.menu-desktop-trois').style.opacity =
          '1'
        document.querySelector('.menu-desktop-trois').style.height =
          'auto'
        document.querySelector('.arrow-third').style.transform =
          'rotateX(180deg)'

        document.querySelector('.menu-desktop-un').style.visibility =
          'hidden'
        document.querySelector('.menu-desktop-un').style.opacity = '0'
        document.querySelector('.menu-desktop-un').style.height = '0'

        document.querySelector('.menu-desktop-deux').style.visibility =
          'hidden'
        document.querySelector('.menu-desktop-deux').style.opacity = '0'
        document.querySelector('.menu-desktop-deux').style.height = '0'
      } else {
        document.querySelector('.menu-desktop-trois').style.visibility =
          'hidden'
        document.querySelector('.menu-desktop-trois').style.opacity =
          '0'
        document.querySelector('.menu-desktop-trois').style.height = '0'
        document.querySelector('.arrow-third').style.transform =
          'rotateX(0deg)'
      }
    },

    openMenuDesktopTroisLeave() {
      document.querySelector('.menu-desktop-trois').style.visibility =
        'hidden'
      document.querySelector('.menu-desktop-trois').style.opacity = '0'
      document.querySelector('.menu-desktop-trois').style.height = '0'
      document.querySelector('.arrow-third').style.transform =
        'rotate(0deg)'
    },

    // MOBILE DOWN
    toggleMenu() {
      if (document.querySelector('.navi').style.display !== 'block') {
        this.openMenu()
      } else {
        this.closeIt()
      }
    },

    openMenu() {
      document.querySelector('.hamb').style.opacity = '0'
      document.querySelector('.navi').style.display = 'block'
      // document.querySelector('.hamb').style.position = 'fixed'
      document.querySelector('body').style.position = 'fixed'
      // document.querySelector('.hamb').style.top = '83px'
      // document.querySelector('.bar-two').style.transform =
      // 'rotate(45deg)'
      // document.querySelector('.bar-two').style.width = '23px'
      // document.querySelector('.bar-two').style.marginBottom = '14px'
      // document.querySelector('.bar-one').style.opacity = 0
      // document.querySelector('.bar-two').style.transform = 'rotate(-90deg)'

      // document.querySelector('.bar-two').style.transform = 'rotate(90deg)'
      // document.querySelector('.bar-three').style.transform = 'rotate(-45deg)'
      // document.querySelector('.bar-three').style.width = '23px'
      setTimeout(function () {
        document.querySelector('.navi').style.opacity = '1'
      }, 50)
    },

    closeIt() {
      // document.querySelector('.hamb').style.opacity = '1'
      // document.querySelector('.hamb').style.position = 'absolute'
      // document.querySelector('.hamb').style.top = '27px'
      // document.querySelector('.bar-two').style.transform =
      //     'rotate(360deg)'
      // document.querySelector('.bar-two').style.width = '25px'
      // document.querySelector('.bar-two').style.marginBottom = '4px'

      // document.querySelector('.bar-one').style.opacity = 1
      // // document.querySelector('.bar-two').style.transform = 'rotate(0deg)'

      // // document.querySelector('.bar-two').style.transform = 'rotate(0deg)'
      // document.querySelector('.bar-three').style.transform =
      //     'rotate(-360deg)'
      // document.querySelector('.bar-three').style.width = '25px'
      // setTimeout(function () {
      //     document.querySelector('.navi').style.opacity = '0'
      // }, 10)
      // setTimeout(function () {
      //     document.querySelector('.navi').style.display = 'none'
      // }, 600)
    },
  },
}
</script>

<style scoped>

nav {
  position: relative;
  z-index: 1000;
  width: 100%;
  /* max-width: 1840px; */
  margin: 0 auto;
  /* background-color: #fff; */
}

svg[hidden] {
  display: none;
  position: absolute;
}

svg {
  margin: 0;
  padding: 0;
  position: relative;
  top: 3px;
  left: -2px;
  color: #9f9f9f;
}


img {
  /* position: absolute; */
  /* top: -31px; */
  /* left: calc(5% - 20px); */
  width: 230px;
  /* used to be 260px... */
  height: auto;
  padding-top: 16px;
  /* display:inline-block; */
  /* height: auto; */
  /* transition: width 0.3s ease-in-out; */
}

ul.navi {
  padding-left: 0;
  display: flex;
  align-items: center;
  padding-top: 12px;
  margin-left: auto;
  /* background-color: paleturquoise; */
}

a {
  transition: 400ms;
  /* padding-bottom:5px !important; */
}

a:hover,
a:focus {
  color: var(--orange);
  /* border-bottom: 2px solid var(--orange); */
}

.navigation-wrap {
  /* border-width: 20px 20px 0 20px; */
  /* border-style: solid; */
  /* border-color: var(--blue); */
  padding-bottom: 12px;
  background-color: none;
  /* background-color: var(--blue); */
}

.arrow-first,
.arrow-second,
.arrow-third {
  transition: 0.5s;
}

.nav-bar {
  display: grid;
  grid-template-columns: 230px 1fr;
  gap: 0;

  width: 95%;
  margin: 0 auto;

  /* background-color: palegreen; */
}

.mobile-lang,
.mobile-logo {
  display: none;
}

.bottom-mobile {
  display: none;
}

.centered-start {
  background-color: paleturquoise !important;
}

.shadow {
  display: none;
}

.logo-wrap-mobile {
  padding: 0;
}

ul::after {
  content: '';
  display: block;
  clear: both;
}

ul li {
  position: relative;
  display: inline;
}

ul li a,
ul li button {
  display: inline;
  padding: 1.2rem 0.9rem;
  text-decoration: none;
  color: #333;
  color: var(--main-grey);
  font-weight: 600;
  font-size: 1rem;
  /* transition-duration: 0.5s; */
}

.logo-wrap-mobile {
  padding-left: 0 !important;
  padding-right: 0;
}

.drop>a {
  display: block;
  margin: 0;
  padding: 12px 20px;
  color: var(--main-second);
}

.drop>a:hover {
  /* background-color: rgb(240, 240, 240);
  background-color: var(--main-blue-tw20); */
  background-color: rgb(246, 246, 246);
  /* background-color: var(--main-pale); */
}

.menu-desktop-un,
.menu-desktop-deux,
.menu-desktop-trois {
  visibility: hidden;
  opacity: 0;
  height: 0;
  min-width: 18rem;
  position: absolute;
  z-index: 2000;
  /* padding: 10px 0 10px; */
  margin-top: 0rem;
  left: 0;
  background: rgb(255, 255, 255);
  padding-inline-start: 0px;
  transition: 0.25s ease;
  box-shadow: 0 0.15em 0.25em rgb(0 0 0 / 25%);
  border-radius: 3px;
}

.menu-desktop-un,
.menu-desktop-trois,
.menu-desktop-deux {
  min-width: 22rem;
}

.menu-desktop-deux {
  left: auto;
  right: 0%;
}

/* 
ul li:hover > ul,
ul li:focus-within > ul,
ul li ul:hover {
  visibility: visible;
  opacity: 1;
  height: auto;
} */

ul li ul li {
  clear: both;
  width: 100%;
}

ul>li>ul>li {
  /* padding: 10px 15px 10px 15px; */
  display: block;
  /* font-size: 0.9em; */
}

ul>li>ul>li>a {
  display: block;
}

li.drop a {
  font-size: 1.1rem;
}

i {
  position: relative;
  top: 2px;
  left: 3px;
}

button {
  border: none;
  background-color: none;
  color: none;
  padding: 20px;
  margin-bottom: 0;
  font-size: 1.1rem;
  cursor: pointer;
}

/* 
.pop {
  display: none;
  position: fixed;
  z-index: 20000;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  background: #f4f7f9;
  margin: 0;
  padding: 0;
  overflow-y: scroll;
  -webkit-overflow-scrolling: touch;
  transition: all 0.5s ease-in-out;
} */

.fly-butt {
  position: absolute;
  top: 30px;
  right: 30px;
  z-index: 30000;
}

.top-menu>a,
.top-menu {
  font-size: 1.1rem;
  color: #333;
  /* text-transform: uppercase; */
}

.dropdown {
  display: block;
  padding: 12px 0;
}

.hamb {
  position: absolute;
  z-index: 100000;
  top: 27px;
  right: 5.3%;
  padding: 0;
  /* width: 40px;
  height: 37px; */
  display: none;
  cursor: pointer;
  transition: transform 0.4s ease;
  /* background: palegreen; */
}

.bar-one,
.bar-two,
.bar-three {
  height: 2px;
  width: 25px;
  background: var(--main-second);
  margin-bottom: 4px;
  transition: 250ms;
  position: relative;
  transform-origin: left;
}

.close-btn {
  position: absolute;
  z-index: 21001;
  top: 48px;
  right: 6%;
  padding: 0;
  width: 40px;
  height: 40px;
  display: block;
  cursor: pointer;
  background: none;
  border: none;
  transition: transform 0.4s ease;
}

.close-btn>i {
  font-size: 1.9rem;
  color: var(--main-blue);
}

.bar-top,
.bar-mid,
.bar-low {
  position: relative;
  background: var(--main-grey);
  border-radius: 100px;
  width: 2rem;
  height: 2px;
  right: 0px;
  padding: 0;
  transform-origin: left;
  transition: all 0.3s ease;
}

.bar-mid {
  top: 10px;
}

.bar-low {
  top: 20px;
}

.point {
  cursor: pointer;
}

.dropdown>li>a {
  font-weight: 400;
}

.offer {
  /* background: #006988; */
  max-width: 19.1rem;
}

.gras {
  font-weight: 700 !important;
}

/* Green abr and sub */

.green-bar {
  width: 100px;
  height: 6px;
  background-color: var(--main-green);
  color: var(--green);
  position: relative;
  margin-bottom: 35px;
}

.icon-contact {
  margin-bottom: 20px;
  color: var(--main-blue);
}

i {
  margin-right: 5px;
}

.more-push {
  margin: 0 4px 0 -4px;
}

.face-push {
  margin: 0 8px 0 0px;
}

@media only screen and (max-width: 888px) {

  /* .navigation-wrap {
    display: none;
  } */

  ul.navi {
    display:none;
  }

  .push-up-menu {
    margin-top: 10px;
  }

  .dice-logo {
    padding-left: 2.5%;
  }

  .dice {
    padding-left: 20px;
    display:none;
  }

  img {
    margin-top: 5px;
  }

  .dropdown li a {
    display: block;
    padding: 0rem 0.8rem 0.6rem 1.8rem;
    text-decoration: none;
    color: #333;
    color: var(--main-grey);
    font-size: 1rem;
    /* background: palegoldenrod; */
    /* transition-duration: 0.5s; */
  }

  svg {
    margin: 0;
    padding: 0;
    position: relative;
    top: 3px;
    color: #424242;
  }

  .nav-bar > span {
    position: relative;
    display:block;
  }
  .classy {
    width:100px;
    position:relative;
    /* left: 50%;
    transform: translateX(-50%); */
    display: inline-block;
  }
}

@media only screen and (max-width:889px) {
  .navigation-wrap {
    display:none;
  }
}

@media only screen and (max-width: 900px) and (max-height: 500px) and (orientation: landscape) {
  p {
    margin-bottom: 0;
    font-weight: 400;
    color: #002b4f;
  }
}
</style>
