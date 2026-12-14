PRAGMA foreign_keys = ON;

CREATE TABLE relais (
    id_relai INTEGER PRIMARY KEY CHECK (id_relai > 0)
) STRICT;

CREATE TABLE voies (
    id_voie INTEGER PRIMARY KEY AUTOINCREMENT,
    relai_id INTEGER NOT NULL,
    couleur TEXT NOT NULL CHECK (length(trim(couleur)) > 0),
    cotation TEXT NOT NULL CHECK (length(trim(cotation)) > 0),
    UNIQUE (relai_id, couleur),
    FOREIGN KEY (relai_id) REFERENCES relais (id_relai)
        ON DELETE CASCADE
        ON UPDATE CASCADE
) STRICT;



CREATE TABLE groupes (
    id_groupe INTEGER PRIMARY KEY CHECK (id_groupe > 0)
) STRICT;

CREATE TABLE eleves (
    id_eleve INTEGER PRIMARY KEY AUTOINCREMENT,
    id_groupe INTEGER NOT NULL,
    num_dans_groupe INTEGER NOT NULL CHECK (num_dans_groupe > 0),
    nom TEXT NOT NULL CHECK (length(trim(nom)) > 0),
    prenom TEXT NOT NULL CHECK (length(trim(prenom)) > 0),
    UNIQUE (id_groupe, num_dans_groupe),
    FOREIGN KEY (id_groupe) REFERENCES groupes (id_groupe)
        ON DELETE CASCADE
        ON UPDATE CASCADE
) STRICT;

CREATE TABLE modalites (
    id_modalite INTEGER PRIMARY KEY AUTOINCREMENT,
    libelle TEXT NOT NULL UNIQUE CHECK (libelle IN ('moulinette', 'moulitete'))
) STRICT;

CREATE TABLE performances (
    id_performance INTEGER PRIMARY KEY AUTOINCREMENT,
    client_uuid TEXT NOT NULL UNIQUE CHECK (length(trim(client_uuid)) > 0),
    id_groupe INTEGER NOT NULL,
    id_eleve INTEGER NOT NULL,
    id_relai INTEGER NOT NULL,
    id_voie INTEGER NOT NULL,
    hauteur TEXT NOT NULL CHECK (hauteur IN ('1', '2', '3', '4', 'top')),
    id_modalite INTEGER NOT NULL,
    date_tentative INTEGER NOT NULL CHECK (date_tentative > 0),
    synced_at INTEGER NOT NULL DEFAULT (unixepoch()),
    FOREIGN KEY (id_groupe) REFERENCES groupes (id_groupe)
        ON DELETE RESTRICT ON UPDATE CASCADE,
    FOREIGN KEY (id_eleve) REFERENCES eleves (id_eleve)
        ON DELETE RESTRICT ON UPDATE CASCADE,
    FOREIGN KEY (id_relai) REFERENCES relais (id_relai)
        ON DELETE RESTRICT ON UPDATE CASCADE,
    FOREIGN KEY (id_voie) REFERENCES voies (id_voie)
        ON DELETE RESTRICT ON UPDATE CASCADE,
    FOREIGN KEY (id_modalite) REFERENCES modalites (id_modalite)
        ON DELETE RESTRICT ON UPDATE CASCADE
) STRICT;


-- 2. Points de vigilance pour votre modèle et la synchro
--Contrôle de cohérence (id_groupe, id_eleve, id_relai, id_voie) : si eleves possède déjà id_groupe et voies possède déjà relai_id, vous pouvez soit conserver ces colonnes dans performances pour tracer le contexte exact de la saisie, soit ajouter une clé UNIQUE (id_groupe, id_eleve) et UNIQUE (id_relai, id_voie) sur les tables parentes afin d'ajouter une FOREIGN KEY composite empêchant d'associer un élève ou une voie d'un autre identifiant.

--Modalité (moulinette / moulitete) : la table modalites évite la répétition des chaînes à chaque descente (et corrige la typo 'moulitête' -> 'moulitete', ou accepte 'moulitête' si c'est le libellé exact attendu par le client).

--Hauteur (1, 2, 3, 4, top) : stockée en TEXT avec CHECK (hauteur IN ('1', '2', '3', '4', 'top')) pour garder l'homogénéité du type en mode STRICT tout en autorisant 'top'.

--date_tentative : générée par le client par exemple par Math.floor(Date.now() / 1000);

--Idempotence à la synchronisation : client_uuid (généré côté client lors de la création de l'objet JSON par crypto.randomUUID) permet d'utiliser INSERT OR IGNORE ou ON CONFLICT (client_uuid) DO NOTHING côté serveur si un lot de synchronisation est rejoué.

--3. Insertion initiale des modalités et exemple d'insertion
--SQL
INSERT OR IGNORE INTO modalites (libelle) VALUES ('moulinette'), ('moulitete');

INSERT INTO performances (
    client_uuid,
    id_groupe,
    id_eleve,
    id_relai,
    id_voie,
    hauteur,
    id_modalite,
    date_tentative
)
SELECT
    '550e8400-e29b-41d4-a716-446655440000',
    1,
    1,
    1,
    1,
    'top',
    m.id_modalite,
    1765180000
FROM modalites AS m
WHERE m.libelle = 'moulinette'
ON CONFLICT (client_uuid) DO NOTHING;


INSERT INTO performances (
    client_uuid,
    id_groupe,
    id_eleve,
    id_relai,
    id_voie,
    hauteur,
    id_modalite,
    date_tentative
)
SELECT
    '1df80ef9-44d4-40e0-a0ae-e8d5a8ee73a3',
    2,
    1,
    3,
    2,
    '4',
    m.id_modalite,
    1796919051
FROM modalites AS m
WHERE m.libelle = 'moulitete'
ON CONFLICT (client_uuid) DO NOTHING;

