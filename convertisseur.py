import os
import zipfile
import xml.etree.ElementTree as ET

def lire_ods():

    chemin = next(
        os.path.join("static", f)
        for f in os.listdir("static")
        if f.endswith(".ods")
    )

    with zipfile.ZipFile(chemin) as fichier:
        contenu = fichier.read("content.xml")

    root = ET.fromstring(contenu)

    ns = {
        "table": "urn:oasis:names:tc:opendocument:xmlns:table:1.0",
        "text": "urn:oasis:names:tc:opendocument:xmlns:text:1.0"
    }

    lignes = []

    for row in root.findall(".//table:table-row", ns):
        cellules = []

        for cell in row.findall("table:table-cell", ns):
            texte = "".join(
                p.text or "" for p in cell.findall("text:p", ns)
            )
            cellules.append(texte)

        lignes.append(cellules)

    entetes = lignes[1]

    resultat = []

    for ligne in lignes[2:]:
        resultat.append(dict(zip(entetes, ligne)))

    return resultat
