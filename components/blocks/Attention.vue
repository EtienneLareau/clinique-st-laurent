<template>
  <div>
    <div class="box">
      <div id="attention" class="rinja"></div>
      <div class="message">
        <h2>ATTENTION</h2>
        <p>
          À compter du 1er octobre 2024, en conformité avec la Loi sur l'assurance maladie du Québec, des frais de 5 $
          seront facturés aux patients pour le transport d'un prélèvement vers l'hôpital. <b>Ces frais ne sont pas
            couverts
            par la RAMQ.</b>
        </p>
        <p class="last">*Certaines exceptions s'appliquent.</p>


      </div>
    </div>
  </div>
</template>

<style scoped>
h2 {
  font-size: 2rem;
  color: red;
  text-align: center;
}

.box {
  background-color: #eaedf1;
  padding: 50px 25px 15px;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
}

.rinja {
  position: absolute;
  left: 0;
  top: 0;
  top: -35vh;
  /* height: 0px; */
  /* width: 100%; */
  background-color: red;
  ;
}

.message {
  max-width: 700px;
}

.message p {
  /* font-size: 1.7rem; */
}

.last {
  text-align: center;
}

@media only screen and (max-width:550px) {
  h2 {
    font-size: 1.6rem;
    padding-bottom: 10px;
    ;
    /* text-align: left; */
  }
}
</style>