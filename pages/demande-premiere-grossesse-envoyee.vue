<template>
  <div>
    <div class="block">
      <div>
        <div class="contain">
          <div class="grid">
            <div class="wrap-gimg"><img class="gimg" src="~assets/illustrations/family.svg" alt=""></div>
            <div class="wrap-mess">
              <div>
                <h1>Demande reçu</h1>
                <p>Merci d'avoir contacté la Clinique Médicale Mères & Monde. Votre demande de <span
                    style="color:var(--main-pale);font-weight:600;">rendez-vous de
                    suivi de
                    grossesse </span> a été effectuée avec
                  succès. </p>
                <p>Soyez sans crainte, nous
                  vous
                  contacterons d'ici les sept(7) prochains jours. Si vous êtes inquiète et que nous n'avez pas reçu de
                  retour d'appel, communiquez avec nous au (579) 995-0788.</p>
                <p>Bonne journée !</p>
              </div>
            </div>


          </div>

        </div>
        <div class="wrap-button">
          <button>
            <a href="/">Retournez à l'Accueil</a></button>
        </div>
      </div>


    </div>
  </div>
</template>
<script>
export default {
  layout: "message",

  mounted: function () {
    setTimeout(function () {
      window.location.href = '/nos-services/suivi-de-grossesse/#premier';
    }, 25000);
  },
}
</script>


<style scoped>
h1 {
  margin-bottom: 25px;
}

p {
  line-height: 1.6;
}

a {
  font-weight: 600;
  color: var(--main)
}

img {
  width: 100%;
  display: block;
}

.wrap-button {
  display: flex;
  justify-content: center;
  padding: 40px 0 30px;
}

.block {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100vh;
}

.contain {
  padding: 80px 5% 80px;
  width: 90%;
  max-width: 1180px;
  margin: 0 auto;
  z-index: 100;
  background-color: #fff;
  border: 2px solid var(--main-pale);
  border-radius: 3px;
}

.grid {

  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;

}



.wrap-mess {
  display: flex;
  align-items: center;
}

.flip {
  transform: rotateY(180deg);
}

@media only screen and (max-width:820px) {
  img {
    width: 40%;
    margin: 0 auto;
  }

  h1 {
    font-size: 1.4rem;
    margin-bottom: 10px;
  }

  .grid {

    display: grid;
    grid-template-columns: 1fr;
    gap: 1rem;
  }

  .contain {
    height: 95%;
    max-height: 95vh;
  }
}
</style>