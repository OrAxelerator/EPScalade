from convertisseur import *
from flask import Flask, jsonify, render_template, request
import os, sqlite3
from werkzeug.utils import secure_filename

app = Flask(__name__)

basedir = os.path.abspath(os.path.dirname(__file__))
db_path = os.path.join(basedir, 'eps.db')  

def get_db():
    """Connexion à la base de données SQLite"""
    conn = sqlite3.connect(db_path)
    conn.row_factory = sqlite3.Row  # Permet d'accéder aux colonnes par leur nom
    return conn



@app.route("/eleves", methods=["GET"])
def eleves():
    g = request.args.get('groupe')
    conn = get_db()
    cursor = conn.cursor()

    cursor.execute('SELECT DISTINCT marque FROM groupes')
    groupes = [row['id_group'] for row in cursor.fetchall()]
    conn.close()
    """
    récupérer ça depuis la DB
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
    """
    req = [gr_d["eleves"] for gr_d in GROUPE_DATA if gr_d["groupe"] == int(g)]
    print(g, req[0])
    return render_template("eleves.html", groupe = g, eleves=req[0])



@app.route("/")
def index():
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

    return render_template("index.html", groupe=GROUPE_DATA)


@app.route("/upload_page", methods=["GET", "POST"])
def upload_page():
    return render_template('upload_page.html')


@app.route("/upload", methods=["POST"]) # drop csv
def upload():
    if 'file' not in request.files:
        return jsonify({"ok": False, "message": "nada"}), 400

    file = request.files['file']
    if not file.filename:
        return jsonify({"ok": False, "message": "le fichier n'as pas de nom"}), 400

    filename = secure_filename(file.filename) 
    if not filename:
        return jsonify({"ok": False, "message": "nom de fichier invalide"}), 400

    file.save(os.path.join(basedir, 'static', filename))
    eleves = lire_ods()
    conn = get_db()
    cursor = conn.cursor()
    for elv in eleves:
        cursor.execute('INSERT INTO eleves values(? ,? ,? )', (elv.nom, elv.prenom, elv.groupe))
    
    return jsonify({
        "ok": True,
        "message": f"{filename}YES",
        "filename": filename,
    }), 201

@app.route("/seance")
def seance():
    return render_template("/seance.html")

@app.route("/storage")
def storage():
    return render_template("storage.html")

@app.route("/saisie")
def saisie():
    return render_template("saisie.html")

@app.route("/api/groupes")
def get_groupes():
    grp_datas = []
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute('SELECT DISTINCT id_groupe FROM groupes ORDER BY id_groupe')
    groupes = [row[0] for row  in cursor.fetchall()]
    for r in groupes:
        cursor.execute('SELECT id_eleve, nom, prenom FROM eleves WHERE id_groupe = ?', (r,))
        elv = [dict(row) for row in cursor.fetchall()]
        grp_datas.append({"groupe": r, "eleves": elv})
    conn.close()
    return jsonify(grp_datas)


@app.route("/fin-seance")
def fin_seance():
    return render_template("confirm_sync.html")

@app.route("/api/relais")
def get_relais():
    relai_datas = []
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute('SELECT DISTINCT relai_id FROM voies')
    relais = [row[0] for row  in cursor.fetchall()]
    for r in relais:
        cursor.execute('SELECT id_voie, relai_id, couleur, cotation FROM voies WHERE relai_id = ?', (r,))
        voies = [dict(row) for row in cursor.fetchall()]
        relai_datas.append({"relai": r, "voies": voies})
    conn.close()
    return jsonify(relai_datas)


if __name__ == "__main__":
    app.run(debug=True)

