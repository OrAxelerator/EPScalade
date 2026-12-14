const frames = document.querySelectorAll("[data-frame]");
// recup les " div pages" | <section data-frame="step-2" hidden>

const groupLabel = document.getElementById("active-group");
const eleveLabel = document.getElementById("eleves_id");

const elv_list = document.getElementById("liste_elv");
// Varaible : "admins" | 1 | 2 | 3 ...
// pq mettre la   varaible step 2 est pas step 1 ou sur une page expres ou meme en dehors de <section>

GROUPE_DATA = [ 
    {
        "groupe": 1,
        "eleves": [
            {"id": 1, "nom": "Edlinger", "prenom": "Patrick"},
            {"id": 2, "nom": "Berhault", "prenom": "Patrick"},
            {"id": 3, "nom": "Destivelle", "prenom": "Catherine"}
        ]
    },
    {
        "groupe": 2,
        "eleves": [
            {"id": 1, "nom": "Marchaland", "prenom": "Jules"},
            {"id": 5, "nom": "Coscoy", "prenom": "Chloée"},
            {"id": 7, "nom": "Raboutou", "prenom": "Brooke"}
        ]
    }
    ]

const render = {
  "step-1":() => {console.log("render1 (rien)")},
  "step-2":() => {render_step_2()},
  "step-3":() => {render_step_3()}

}

function get_args() { // ou garder ancienne var dans html ... 
  const rawHash = window.location.hash.replace(/^#/, "");
  const params = new URLSearchParams(rawHash);
  const group = params.get("group") || ""; // group ou "" pas mettre "admins" ?
  const elv_id = params.get("elv") || ""; // garder que id ou {id, nom, prenom}
  //const voie = ...

  args = {}
  if (group != "") {
    args.group = group;
  }
  else if (elv_id != "") {
    args.elv_id = elv_id; 
  }
  // .... hmmm

  return args
}

function render_step_2() {
  const rawHash = window.location.hash.replace(/^#/, "");
  const params = new URLSearchParams(rawHash);
  const group = params.get("group") || ""; // group ou "" pas mettre "admins" ?
  // code dublique au dessu
  elv_list.innerHTML = "";

  for (let i = 0; i < GROUPE_DATA.length; i++){
    if (GROUPE_DATA[i].groupe == group){ // str==int...
      GROUPE_DATA[i].eleves.forEach(elv => {
        const li = document.createElement("li");
        const a = document.createElement("a");
        a.href = `#frame=step-3&group=${group}&elv=${elv.id}`;
        a.textContent = `n: ${elv.nom}, p: ${elv.prenom}`
        // li.textContent = `n: ${elv.nom}, p: ${elv.prenom}`;
        li.accessKey = elv.id; // pas le meilleur truc mais ta captÉ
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
      const rawHash = window.location.hash.replace(/^#/, "");
      const params = new URLSearchParams(rawHash);
      console.log(`params : ${params}`);
      const targetFrame = params.get("frame") || "step-1"; // ou step1 si rien ?
      const group = params.get("group") || ""; // group ou "" pas mettre "admins" ?

      frames.forEach((frame) => { // affichÉ seulement pages actives
        frame.hidden = frame.dataset.frame !== targetFrame;
      });

      if (groupLabel) { // pq if ?
        groupLabel.textContent = group;
      }

      render[targetFrame]()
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
      renderFromHash();
});

window.addEventListener("hashchange", renderFromHash); // hash => "l'identificateur de fragment de l'URL" => #mon_args
renderFromHash();// pq un mettre un a "l'init" alors que semble inutile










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