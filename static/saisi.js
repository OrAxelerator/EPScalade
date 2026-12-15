const perf = {
  hauteur: null,
  modalite: null
}

const STORAGE_KEY_data = 'perfo'

const submit = document.getElementById("submit");

function goToStep(step) {
  const params = new URLSearchParams(window.location.hash.slice(1))
  params.set("frame", step)
  window.location.hash = params.toString()
}

function get_choix(event) {
  perf.hauteur = event.currentTarget.value
  goToStep("step-4")
}

function get_modalite(event) {
  perf.modalite = event.currentTarget.value
  document.getElementById("recap").textContent =
    `hauteur=${perf.hauteur} ; modalité=${perf.modalite}`
  goToStep("step-5")
}

function clearPerformance() {
  perf.hauteur = null
  perf.modalite = null
  document.querySelectorAll('input[name="hauteur"], input[name="type"]').forEach(input => {
    input.checked = false
  })
  document.getElementById("recap").textContent = ""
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



document.querySelectorAll('input[name="hauteur"]').forEach(input => {
  input.addEventListener("change", get_choix)
})
document.querySelectorAll('input[name="type"]').forEach(input => {
  input.addEventListener("change", get_modalite)
})
submit.addEventListener("click", submit_ls)

document.addEventListener("DOMContentLoaded", first_time)