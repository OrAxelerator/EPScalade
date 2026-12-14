# EPS3

```python
python -m venv .venv # créer venv
.\.venv\Scripts\activate.bat # lancer le venv
pip install -r requeriments.txt
```

Lancer le serveur app.py du dossier, ouvrir le navigateur sur l'URL 127.0.0.1:5000. Cela charge la page index.html (code source dans templates) avec son script JS (code source dans static)

## localStorage

Le localStorage permet de sauver des données dans une mémoire allouée au navigateur par l'OS. Les données sont sauvées sous forme d'une chaîne de caractères. 

### Lecture

Les données sont accessibles par clé (comme dans un dico) par la méthode `getItem`. Pour récupérer les données comme un objet et pas comme une chaîne, on utilise le module JSON.



```js
const data =JSON.parse(localStorage.getItem('climbing_groupe_v1'))

data

data[0].eleves

data[0].eleves[0]
```

### Ecriture

Pour écrire dans localStorage, on écrit avec la méthode setItem(clé, chaine_data). /!\ Cela écrase le contenu précédent. Du coup, pour ajouter, une donnée, on getItem, on push la donnée et on setItem :

```js
const data =JSON.parse(localStorage.getItem('climbing_groupe_v1'))
data[0].eleves.push({nom: 'Durateau', prenom: 'Raymond'})
localStorage.setItem('climbing_groupe_v1', JSON.stringify(data))
```

### A faire

rajouter des champs de saisie NOM/PRENOM avec des boutons Commit et Sync

Au chargement, on écrit le contenu de localStorage dans data
Quand commit est click, ajoute les données saisies par USER sous forme d'un objet {nom: , prenom: }
Quand on Sync, cela écrit da ns localStorage


---

### Liste des routes:

``/api/groupes``

``/api/relias``

``/seance`` => local storage

``/upload_page`` => prof upload ficheri .ods
