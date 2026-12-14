const choix = {
  hauteur: null,
  modalite: null
}

function get_choix() {
  const input_hauteur = document.querySelector('input[name="hauteur"]:checked')
  if (input_hauteur === null) {
    alert("Coche une hauteur !")
    return
  }

  choix.hauteur = input_hauteur.value
  document.getElementById("etape1").hidden = true
  document.getElementById("etape2").hidden = false
}

function get_modalite() {
  const input_modalite = document.querySelector('input[name="type"]:checked')
  if (input_modalite === null) {
    alert("Coche un mode !")
    return
  }

  choix.modalite = input_modalite.value
  document.getElementById("recap").textContent =
    `hauteur=${choix.hauteur} ; modalité=${choix.modalite}`
  document.getElementById("etape2").hidden = true
  document.getElementById("etape3").hidden = false
}

document.getElementById("suivant1").addEventListener("click", get_choix)
document.getElementById("valider").addEventListener("click", get_modalite)
