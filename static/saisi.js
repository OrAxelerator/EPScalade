const perf = {
  hauteur: null,
  modalite: null
}

const STORAGE_KEY_data = 'perfo'

const submit = document.getElementById("submit");

function get_choix() {
  const input_hauteur = document.querySelector('input[name="hauteur"]:checked')
  if (input_hauteur === null) {
    alert("Coche une hauteur !")
    return
  }
  // pour que <a> step 3 marche et garde # car html ne peut pas le recup
  const fragmentActuel = window.location.hash;
   if (fragmentActuel) {
    console.log("FRAGMENT ACTUEL");
    console.log(fragmentActuel);
    const rawHash = window.location.hash.replace(/^#/, "");
    const params = new URLSearchParams(rawHash);
    // Ajoute ce fragment à tous les liens ayant la classe "garder-fragment"
    window.location.hash = `#frame=step-4&group=${params.get("group")}&elv=${params.get("elv")}`;
  }  

  perf.hauteur = input_hauteur.value
  // document.getElementById("etape1").hidden = true
  // document.getElementById("etape2").hidden = false
}

function get_modalite() {
  const input_modalite = document.querySelector('input[name="type"]:checked')
  if (input_modalite === null) {
    alert("Coche un mode !")
    return
  }


  // code dupliqué ici
  const fragmentActuel = window.location.hash;
   if (fragmentActuel) {
    console.log("FRAGMENT ACTUEL");
    console.log(fragmentActuel);
    const rawHash = window.location.hash.replace(/^#/, "");
    const params = new URLSearchParams(rawHash);
    // Ajoute ce fragment à tous les liens ayant la classe "garder-fragment"
    window.location.hash = `#frame=step-5&group=${params.get("group")}&elv=${params.get("elv")}`;

  perf.modalite = input_modalite.value
  document.getElementById("recap").textContent =
    `hauteur=${perf.hauteur} ; modalité=${perf.modalite}`
  // document.getElementById("etape2").hidden = true
  // document.getElementById("etape3").hidden = false
}
}

function first_time(){
  if (localStorage.getItem(STORAGE_KEY_data) === null) {
    localStorage.setItem(STORAGE_KEY_data, JSON.stringify([]))
  }
}
function submit_ls(){ // revient sur page avec les elevs du groupes + localstorage
  const data = JSON.parse(localStorage.getItem(STORAGE_KEY_data))
  data.push(perf)
  localStorage.setItem(STORAGE_KEY_data, JSON.stringify(data))
  alert("es tu sur (cette poppu ne te permet pas d'annuler ton choix ..");
  // code dupliqué ici
  const fragmentActuel = window.location.hash;
   if (fragmentActuel) {
    console.log("FRAGMENT ACTUEL");
    console.log(fragmentActuel);
    const rawHash = window.location.hash.replace(/^#/, "");
    const params = new URLSearchParams(rawHash);
    // Ajoute ce fragment à tous les liens ayant la classe "garder-fragment"
    window.location = `/storage#frame=step-2&group=${params.get("group")}`;
   }
}



document.getElementById("suivant1").addEventListener("click", get_choix)
document.getElementById("valider").addEventListener("click", get_modalite)
submit.addEventListener("click", submit_ls)

document.addEventListener("DOMContentLoaded", first_time)