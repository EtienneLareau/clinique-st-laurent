<template>
  <div>
    <div class="block">
      <div>
        <div class="contain">
          <div class="grid">
            <div class="wrap-gimg"><img class="gimg" src="~assets/images/messagerecu.svg" alt=""></div>
            <div class="wrap-mess">
              <div>
                <h1>Message Reçu</h1>
                <p>Merci d'avoir contacté la clinique médicale Mères & Monde. L'envoi de votre CV a été effectué avec
                  succès. Nous vous contacterons sous peu.</p>
                <p>Bonne journée</p>
              </div>
            </div>


          </div>

        </div>
        <div class="wrap-button">
          <button>Retournez à l'Accueil</button>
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
      window.location.href = '/#equipe';
    }, 10000);
  },
}
</script>


<style scoped>
h1 {
  margin-bottom: 25px;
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
  padding: 80px 35px 80px;
  width: 100%;
  max-width: 900px;
  z-index: 100;
  background-color: #fff;
  border: 2px solid var(--blue);
  border-radius: 3px;
}

.grid {

  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;

}


.wrap-gimg {
  display: flex;
  justify-content: center;
  align-items: center;
}

.wrap-mess {
  display: flex;
  align-items: center;
}

.gimg {
  width: 70%;
}

.flip {
  transform: rotateY(180deg);
}
</style>