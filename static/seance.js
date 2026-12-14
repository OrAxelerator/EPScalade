//const configElement = document.getElementById("page-config");
//const { group } = configElement ? JSON.parse(configElement.textContent) : {};
//console.log("Current group:", group);

const STORAGE_KEY_relai = "climbing_relais_v1"
const STORAGE_KEY_perf = "climbing_perf_v1"
const STORAGE_KEY_groupe = "climbing_groupe_v1"
const RELAIS_ENDPOINT = "/api/relais"
const choix_relai = document.getElementById("choix_relai")
const choix_voie = document.getElementById("choix_voie")
const choix_eleve = document.getElementById("choix_eleve")
const radios_mode = document.querySelectorAll('input[name="mode_asc"]');
const radios_hauteur = document.querySelectorAll('input[name="hauteur"]');
const save_perf = document.getElementById("save_perf")

let mode_asc =""
let hauteur_atteinte = ""

function render(type, list) {
  let id = ""
  let attr = ""  
  if (type === "relai"){
    id = "choix_relai"
    attr = x => x.relai
  }

      
    const sel = document.getElementById(id)
    const opt_init = document.createElement("option")
    opt_init.textContent = `Choisir ${type}`
    sel.appendChild(opt_init)
    for (const x of list ?? []) {
      const opt = document.createElement("option")
      opt.value = attr(x)
      opt.textContent = attr(x)
      sel.appendChild(opt)
    }
  }



function renderVoies(relaisList, num_relai) {

  const relai = relaisList[num_relai - 1]
    const sel = document.getElementById("choix_voie")
    sel.innerHTML = "<option>Choisis une voie</option>"

    for (const voie of relai.voies ?? []) {
      const opt = document.createElement("option")
      opt.value = voie.cotation
      opt.textContent = voie.cotation
      opt.style = `background: ${voie.couleur}`
      sel.appendChild(opt)
    }
  }


 function renderEleves(groupsList, num_group) {

  const group = groupsList[num_group - 1]
  console.log(group)
    const sel_elv = document.getElementById("choix_eleve")
    sel_elv.innerHTML = "<option>Trouve ton nom</option>"

    for (const elv of group.eleves ?? []) {
      console.log(`${elv.nom} -- ${elv.prenom}`)
      const opt = document.createElement("option")
      opt.value = elv.id
      opt.textContent = `${elv.prenom} ${elv.nom}`
      sel_elv.appendChild(opt)
    }
  } 

function loadStoredGroups() {
  const raw = localStorage.getItem(STORAGE_KEY_groupe)
  if (!raw) {
    return []
  }

  try {
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}


function loadStoredRelais() {
  const raw = localStorage.getItem(STORAGE_KEY_relai)
  if (!raw) {
    return []
  }

  try {
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}


async function syncAndRenderRelais() {
  try {
    const response = await fetch(RELAIS_ENDPOINT)
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`)
    }

    const data = await response.json()
    localStorage.setItem(STORAGE_KEY_relai, JSON.stringify(data))
    render("relai", data)
  } catch {
    // Offline or server error: fall back to the saved snapshot
    const cached = loadStoredRelais()
    render("relai", cached)
  }
}


function addToStore(key, item){
  if (localStorage.getItem(key)){
    let data = JSON.parse(localStorage.getItem(key))
    data.push(item)
    localStorage.setItem(key, JSON.stringify(data))
  } else {
    localStorage.setItem(key, JSON.stringify([item]))
  }
}

function savePerf(){
    const d = new Date()
    const data = {
      date: d.toISOString(),
      id_groupe: choix_groupe.value, 
      id_eleve: choix_eleve.value, 
      relai: choix_relai.value, 
      voie: choix_voie.value, 
      degaine: hauteur,
      modalite: mode_asc
    }

    console.log(JSON.stringify(data))
    addToStore(STORAGE_KEY_perf, data)
}

document.addEventListener("DOMContentLoaded", syncAndRenderRelais)
choix_relai.addEventListener('change', () => renderVoies(loadStoredRelais(), choix_relai.value))

radios_mode.forEach((radio) => {
  radio.addEventListener("change", (event) => {
    mode_asc = event.target.value
    console.log(mode_asc)
  });
});

radios_hauteur.forEach((radio) => {
  radio.addEventListener("change", (event) => {
    hauteur = event.target.value
    console.log(`
      date : ${new Date().toISOString()},
      id_groupe: ${choix_groupe.value}, 
      id_eleve: ${choix_eleve.value}, 
      relai: ${choix_relai.value}, 
      voie: ${choix_voie.value}, 
      degaine: ${hauteur},
      modalite: ${mode_asc}
      `)
  });
});

save_perf.addEventListener('click', savePerf)
