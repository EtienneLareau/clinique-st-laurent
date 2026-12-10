<template>
  <div>
    <div class="foo">
      <div class="foo-grid">
        <div class="foo-logo">
          <img src="~assets/images/PLA_logo_MeresMonde_Logo_RVB_renverser.png" alt="" width="200" />
        </div>
        <!-- <div>
          <h3>MENU</h3>
          <section>
            <ul>
              <li>
                <a href="/#a-propos">
                  Qui sommes-nous ?
                </a>

              </li>
              <li>
                <a href="/#facturant">
                  Travaillez avec nous
                </a>
              </li>
            </ul>
          </section>
        </div> -->
        <!-- <div>
          <h3>CONTACTEZ-NOUS</h3>
          <ul>
            <li>
              <a href="mailto:Cmmm.gmfprevost@outlook.com">Envoyez un courriel</a>
            </li>
          </ul>
        </div> -->
        <!-- <div>
          <h3>FAITE PARTIE DE L'ÉQUIPE</h3>
          <div class="">
            <ul>
              <li><a
                  href="mailto:cmmm.gmfprevost@outlook.com?subject=Je suis un médecin et j'aimerais faire partie de l'équipe.&body=Bonjour,"><span><img
                      class="file" src="~assets/icons/file-lines-solid.svg" alt=""></span> Médecin</a></li>
              <li><a
                  href="mailto:projet.st-jerome@outlook.com?subject=Je suis un infirmier/une infirmière et j'aimerais faire partie de l'équipe.&body=Bonjour,"><span><img
                      class="file" src="~assets/icons/file-lines-solid.svg" alt=""></span> Infirmière auxiliaire</a>
              </li>
              <li> <a
                  href="mailto:projet.st-jerome@outlook.com?subject=J'aimerais faire partie de l'équipe administrative de la clinique.&body=Bonjour,"><span><img
                      class="file" src="~assets/icons/file-lines-solid.svg" alt=""></span> Personnel</a>
                administratif</li>
            </ul>
          </div>
        </div> -->
      </div>

      <div class="copy-grid">
        <div>
          <p class="small">Clinique médicale Mères & Monde</p><br>
          <p class="small">2025 - Tous droits réservés</p><br>
          <p class="small"><a href="/politique-de-confidentialite">Politique de confidentialité</a> - <a
              href="/conditions-d-utilisations">Conditions d'utilisations</a></p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
img {
  width: 100%;
  height: auto;
  max-width: 300px;
  margin-top: -20px;
  cursor: pointer;
  position: relative;
  left: 50%;
  transform: translateX(-50%);
}


a {
  color: #fff;
  text-decoration: none;
  font-weight: 400;
}

h3 {
  font-size: 1.4rem;
  color: var(--grey);
  margin-bottom: 1.8rem;
  font-weight: 600;
}

ul {
  list-style-type: none;
  padding-left: 0px;
}

li {
  margin-bottom: 18px;
  /* font-weight: 400; */
  padding-left: 0;
  cursor: pointer;
}

.foo {
  /* background: #333; */
  background-color: #423f3c;
  width: 100%;
  padding: 70px 0 0px;
}

.foo-grid {
  position: relative;
  display: grid;
  grid-template-columns: 1fr;
  gap: 4rem;
  width: 90%;
  max-width: 1860px;
  margin: 0 auto 50px;
}

.app {
  width: 90%;
  max-width: 1460px;
  margin: 50px auto;
}

.app-grid {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 4rem;
}


.copy-grid {
  width: 90%;
  max-width: 1460px;
  margin: 0 auto;
  padding-bottom: 20px;
}

.small {
  font-size: 1rem;
  color: var(--grey);
  margin: 0;
  padding: 0;
  /* margin-bottom:20px; */
  line-height: 1;
  text-align: center;
}

.small a {
  font-size: 1rem;
  color: var(--grey);
  margin: 0;
  padding: 0;
  /* margin-bottom:20px; */
  line-height: 1;
  text-align: center;
  font-weight: 600;
}

p,
li {
  color: #fff;
}

.file {
  position: relative;
  width: 12px;
  height: auto;
  top: 3px;
  left: 1px;
  margin-right: 7px;
}



@media only screen and (max-width: 1450px) {

  /* .foo-grid {
    grid-template-columns: 1fr 1fr 1fr;
    gap: 2rem;
    width: 80%;
  } */
  /* 
  .foo-logo {
    display: none;
  } */


  h3 {
    font-size: 1.05rem;
    color: var(--grey);
    margin-bottom: 1rem;
    font-weight: 600;
  }

  p,
  li,
  a {
    color: #fff;
    font-size: 0.9rem;
    /* color: var(--orange); */
    font-weight: 600;
  }

  a {
    /* color: var(--orange); */
    text-decoration: none;
    font-weight: 500;
  }

  ul {
    list-style-type: none;
    /* padding-left: 0px; */
  }

  li {
    margin-bottom: 12px;
    /* font-weight: 400; */
    padding-left: 0;
    cursor: pointer;
    text-decoration: none;
  }

  .small {
    font-size: 0.9rem;
    color: var(--grey);
    margin: 0;
    padding: 0;
    /* margin-bottom:20px; */
    line-height: 0.3;
    text-align: center;
  }
}

@media only screen and (max-width:620px) {
  img {
    max-width: 150px;
  }

  .foo-grid {
    position: relative;
    display: grid;
    grid-template-columns: 1fr;
    gap: 11rem;
    width: 90%;
    max-width: 1860px;
    margin: 0 auto 30px;
  }

  .small,
  .small a {
    font-size: 0.6rem;
    color: var(--grey);
    margin: 0;
    padding: 0;
    /* margin-bottom:20px; */
    line-height: 0.3;
    text-align: center;
  }
}
</style>