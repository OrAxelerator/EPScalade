const num_group = document.getElementById("num_group").textContent
//console.log(`NUM GROUP ${num_group}`)

const STORAGE_KEY_groupe = "climbing_groupe_v1"
const choix_eleve = document.getElementById("choix_eleve")


function renderEleves() {
    const list = chargerEleves(num_group, chargerGroupes())
    for (const x of list ?? []) {
      const li = document.createElement("li")
      const a = document.createElement("a")
      a.textContent = `${x.nom} ${x.prenom}`
      a.href = `/perf?eleve=${x.id}`
      li.appendChild(a)
      choix_eleve.appendChild(li)
    }
  }


function chargerGroupes() {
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


function chargerEleves(num_group, list_groupes){
  return list_groupes[num_group - 1].eleves
}





document.addEventListener("DOMContentLoaded", renderEleves)
