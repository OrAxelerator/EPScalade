const STORAGE_KEY_groupe = "climbing_groupe_v1"
const GROUPES_ENDPOINT = "/api/groupes"
const STORAGE_KEY_relai = "climbing_relai_v1"
const RELAIS_ENDPOINT = "/api/relais"

function getGroupesFromLocal() {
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



async function loadGroupes() {
  try {
    const response = await fetch(GROUPES_ENDPOINT)
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`)
    }

    const data_gr = await response.json()
    console.log('json data fetched')
    localStorage.setItem(STORAGE_KEY_groupe, JSON.stringify(data_gr))
  
  } catch {
    // Offline or server error: fall back to the saved snapshot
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

document.addEventListener("DOMContentLoaded", loadGroupes) //exécuté au chargement de la page
