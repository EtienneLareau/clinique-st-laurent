<template>
  <div>

    <section class="masthead" role="img" aria-label="Image Description">
      <div class="drop">
        <img src="~assets/images/Logo.png" alt="" width="400">
        <h2>
          Ouverture prévue printemps 2024
        </h2>
      </div>
    </section>
  </div>
</template>

<style scoped>
img {
  width: 90%;
  max-width: 600px;
  padding-bottom: 30px;
  left: 50%;
  transform: translateX(-50%);
  position: relative;
}

.drop {
  /* background-color: red; */
}

.masthead {
  display: flex;
  /* justify-content: center; */
  align-items: center;
  /* flex-direction: column; */
  padding-left: 15%;
  width: 100%;
  height: 100vh;
  /* if you don't want it to take up the full screen, reduce this number */
  overflow: hidden;
  background-size: cover !important;
  /* background: radial-gradient(ellipse at center, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 37%, rgba(0,0,0,0.65) 100%), url('~assets/images/bellylight.jpg') no-repeat center center scroll; */
  background: radial-gradient(ellipse at center, rgb(255, 255, 255) 0%, rgba(255, 255, 255, 0.471) 37%, rgba(255, 255, 255, 0.65) 100%), url('~assets/images/blurrev.jpg') no-repeat center center scroll;
}

p {
  color: var(--orange);
  font-size: 4vmin;
  font-family: montserrat, sans-serif;
  font-style: normal;
  font-weight: 700;
  border-bottom: none;
  margin-bottom: 40px;
}

h2 {
  font-size: 2rem;
  font-family: montserrat, sans-serif;
  font-style: normal;
  border-bottom: none;
  margin-bottom: 40px;
  color: var(--blue);
  display: block;
  padding: 0;
  margin: 0 0 30px;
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
  margin: 0;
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

@media only screen and (max-width:1120px) {
  button {
    font-size: 1rem;
  }

  .masthead {
    display: flex;
    justify-content: center;
    align-items: center;
    /* flex-direction: column; */
    /* text-align: center; */
    padding-left:0;
    width: 100%;
    height: 100vh;
    /* if you don't want it to take up the full screen, reduce this number */
    overflow: hidden;
    background-size: cover !important;
    /* background: radial-gradient(ellipse at center, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 37%, rgba(0,0,0,0.65) 100%), url('~assets/images/bellylight.jpg') no-repeat center center scroll; */
  }
}

@media only screen and (max-width:760px) {
  img {
    /* padding-left:4%; */
    display:none;
  }
  h2 {
    font-size:1.2rem
  }


  .masthead {
    display: flex;
    justify-content: center;
    align-items: center;
    /* flex-direction: column; */
    /* text-align: center; */
    padding-left:0;
    width: auto;
    max-height: 300px!important;
    height: 200px!important;
    /* if you don't want it to take up the full screen, reduce this number */
    
    /* background: radial-gradient(ellipse at center, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 37%, rgba(0,0,0,0.65) 100%), url('~assets/images/bellylight.jpg') no-repeat center center scroll; */
  }


}
</style>