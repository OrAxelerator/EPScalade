const STORAGE_KEY_groupe = "climbing_groupe_v1"
const GROUPES_ENDPOINT = "/api/groupes"
const STORAGE_KEY_relai = "climbing_relai_v1"
const RELAIS_ENDPOINT = "/api/relais"
var groupe_data = []

const back = document.querySelectorAll(".backward");

back.forEach(element => {
  element.addEventListener("click", () => {
    const args = get_args()
    const currentStep = Number(args.step.replace("step-", ""))
    const previousStep = Math.max(currentStep - 1, 1)

    clearPerformance()

    const params = new URLSearchParams({ frame: `step-${previousStep}` })
    if (args.group) params.set("group", args.group)
    if (previousStep >= 3 && args.elv_id) params.set("elv", args.elv_id)
    window.location.hash = params.toString()
  })
});

try {
  const savedGroupes = JSON.parse(localStorage.getItem(STORAGE_KEY_groupe) || "[]")
  if (Array.isArray(savedGroupes)) {
    groupe_data = savedGroupes
  }
} catch (error) {
  console.warn("Impossible de lire les groupes sauvegardés", error)
}

async function loadGroupes() {
  console.log("laod G");
  try {
    const response = await fetch(GROUPES_ENDPOINT)
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`)
    }

    groupe_data = await response.json()
    const data_groupes = groupe_data.flatMap(({ eleves }) => eleves)
    console.log(`const DATA_GROUPES = ${JSON.stringify(data_groupes, null, 2)}`)
    localStorage.setItem(STORAGE_KEY_groupe, JSON.stringify(groupe_data))
  
  } catch {
    console.warn("porlbme fetch de loadGroupes");
    // Offline or server error: fall back to the saved snapshot
  }
}

loadGroupes()

const frames = document.querySelectorAll("[data-frame]");
// recup les " div pages" | <section data-frame="step-2" hidden>

const groupLabel = document.getElementById("active-group");
const eleveLabel = document.getElementById("eleves_id");

const elv_list = document.getElementById("liste_elv");
// Varaible : "admins" | 1 | 2 | 3 ...
// pq mettre la   varaible step 2 est pas step 1 ou sur une page expres ou meme en dehors de <section>



const render = {
  "step-1":() => {console.log("render1 (rien)")},
  "step-2":() => {render_step_2()},
  "step-3":() => {render_step_3()},
  "step-4":() => {console.log("render - 4 !!!!!!!!!")},
  "step-5":() => {console.log("render - 555 !!!!!!!!!")},

}

function get_args() { // ou garder ancienne var dans html ... 
  const rawHash = window.location.hash.replace(/^#/, "");
  const params = new URLSearchParams(rawHash);

  return {
    step: params.get("frame") || "step-1",
    group: params.get("group") || "",
    elv_id: params.get("elv") || ""
  }
}

function render_step_2() {
  console.log("RENDER STEP 2");
  const rawHash = window.location.hash.replace(/^#/, "");
  const params = new URLSearchParams(rawHash);
  const group = params.get("group") || ""; // group ou "" pas mettre "admins" ?
  // code dublique au dessu
  elv_list.innerHTML = "";

  for (let i = 0; i < groupe_data.length; i++){
    if (groupe_data[i].groupe == group){ // str==int...
      groupe_data[i].eleves.forEach(elv => {
        const li = document.createElement("li");
        const a = document.createElement("a");
        a.href = `#frame=step-3&group=${group}&elv=${elv.id_eleve}`;
        a.textContent = `n: ${elv.nom}, p: ${elv.prenom}`
        // li.textContent = `n: ${elv.nom}, p: ${elv.prenom}`;
        li.accessKey = elv.id_eleve; // pas le meilleur truc mais ta captÉ
        li.appendChild(a);
        elv_list.appendChild(li)
      });
    }
  }

}


function render_step_3() {
    const rawHash = window.location.hash.replace(/^#/, "");
    const params = new URLSearchParams(rawHash);
    const elv_id = params.get("elv") || ""; // group ou "" pas mettre "admins" ?
    
    eleveLabel.textContent = elv_id;
}


function renderFromHash() {
      console.log("renderFromHash");
      // const rawHash = window.location.hash.replace(/^#/, "");
      // const params = new URLSearchParams(rawHash);
      // console.log(`params : ${params}`);
      // const targetFrame = params.get("frame") || "step-1"; // ou step1 si rien ?
      // console.log(`targetFrame : ${targetFrame}`);
      // const group = params.get("group") || ""; // group ou "" pas mettre "admins" ?

      const args = get_args()
      const targetFrame = args.step
      const group = args.group

      frames.forEach((frame) => { // affichÉ seulement pages actives
        frame.hidden = frame.dataset.frame !== targetFrame;
      });

      if (groupLabel) { // pq if ?
        groupLabel.textContent = group;
      }

      render[targetFrame]() // appel de render 
    }
    
    document.addEventListener("click", (event) => {
      const link = event.target.closest("a[data-nav-link]"); // closet = plus proche ?
      
      // cherche le data-nav-link proche de l'el <a> cliquÉ
      if (!link) return; // click dans vent => null

      const href = link.getAttribute("href");
      if (!href || !href.startsWith("#")) return;

      event.preventDefault();
      console.log("href de windows : ", href);
      window.location.hash = href;
      // renderFromHash();
});

window.addEventListener("hashchange", renderFromHash); // hash => "l'identificateur de fragment de l'URL" => #mon_args
renderFromHash();// pq un mettre un a "l'init" alors que semble inutile



// console.log("test");

// async function load() {

//   const res = await fetch("http://127.0.0.1:5000/api/groupes")
//   //http://127.0.0.1:5000/api/groupes
//   return await res.json();
  
// }
// const val = load()
// console.log("fetch ");
// console.log(val);








// function locationHashChanged() {
//   if (location.hash === "#cool-feature") {
//     console.log("You're visiting a cool feature!");
//   }
// }
// window.onhashchange = locationHashChanged;

// function test() { marche psa hmmmm
//   console.log("fkrjflkdjrfkljdrklfjkld");
// }
// window.onchange= test;