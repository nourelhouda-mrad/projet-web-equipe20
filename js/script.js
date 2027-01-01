const evenements = [

    // ESEN
    {
        titre: "Journée d'intégration",
        faculte: "ESEN",
        club: "Joker",
        date: "2026-01-10",
        heure: "10:00",
        lieu: "ESEN",
        categorie: "Autre",
    },
    {
        titre: "Tournoi d'échecs",
        faculte: "ESEN",
        club: "Chess Club",
        date: "2026-01-20",
        heure: "14:00",
        lieu: "ESEN",
        categorie: "Autre"
    },
    {
        titre: "Green Day",
        faculte: "ESEN",
        club: "Green ESEN",
        date: "2026-03-22",
        heure: "09:00",
        lieu: "ESEN",
        categorie: "Autre"
    },
    {
        titre: "Entrepreneuriat et innovation",
        faculte: "ESEN",
        club: "Enactus",
        date: "2026-06-10",
        heure: "10:00",
        lieu: "ESEN",
        categorie: "Conférence"
    },
    {
        titre: "Atelier créatif",
        faculte: "ESEN",
        club: "Hive",
        date: "2026-12-10",
        heure: "13:00",
        lieu: "ESEN",
        categorie: "Formation"
    },

    // ISCAE
    {
        titre: "Finance et comptabilité",
        faculte: "ISCAE",
        club: "ISCAE Accounting Club",
        date: "2026-02-10",
        heure: "10:00",
        lieu: "ISCAE",
        categorie: "Conférence"
    },
    {
        titre: "Journée écologique",
        faculte: "ISCAE",
        club: "Green ISCAE",
        date: "2026-07-10",
        heure: "09:00",
        lieu: "ISCAE",
        categorie: "Autre"
    },
    {
        titre: "Atelier radio",
        faculte: "ISCAE",
        club: "Club Radio",
        date: "2026-11-10",
        heure: "14:00",
        lieu: "ISCAE",
        categorie: "Formation"
    },

    // ISAAM
    {
        titre: "Festival culturel",
        faculte: "ISAAM",
        club: "Cultuclub",
        date: "2026-03-10",
        heure: "11:00",
        lieu: "ISAAM",
        categorie: "Autre"
    },
    {
        titre: "Atelier de leadership",
        faculte: "ISAAM",
        club: "Orenda Junior",
        date: "2026-05-18",
        heure: "10:00",
        lieu: "ISAAM",
        categorie: "Formation"
    },
    {
        titre: "Projection cinéma",
        faculte: "ISAAM",
        club: "Cine Club",
        date: "2026-08-10",
        heure: "15:00",
        lieu: "ISAAM",
        categorie: "Autre"
    },

    // ESC
    {
        titre: "Rencontre étudiante",
        faculte: "ESC",
        club: "Maseer",
        date: "2026-04-10",
        heure: "10:00",
        lieu: "ESC",
        categorie: "Conférence"
    },
    {
        titre: "ESC Events Day",
        faculte: "ESC",
        club: "ESC Events",
        date: "2026-08-20",
        heure: "09:00",
        lieu: "ESC",
        categorie: "Autre"
    },
    {
        titre: "Leadership et engagement",
        faculte: "ESC",
        club: "AIESEC Medina",
        date: "2026-09-10",
        heure: "13:00",
        lieu: "ESC",
        categorie: "Formation"
    },

    // ENSI
    {
        titre: "Innovation numérique",
        faculte: "ENSI",
        club: "Obryx ENSI",
        date: "2026-05-10",
        heure: "10:00",
        lieu: "ENSI",
        categorie: "Hackathon"
    },
    {
        titre: "Robotique en pratique",
        faculte: "ENSI",
        club: "ENSI Robotique",
        date: "2026-11-25",
        heure: "14:00",
        lieu: "ENSI",
        categorie: "Formation"
    },
    {
        titre: "Microsoft Technology Day",
        faculte: "ENSI",
        club: "ENSI Microsoft Club",
        date: "2026-10-10",
        heure: "09:00",
        lieu: "ENSI",
        categorie: "Conférence"
    }
];

const mois = [
    "Janvier", "Février", "Mars", "Avril",
    "Mai", "Juin", "Juillet", "Août",
    "Septembre", "Octobre", "Novembre", "Décembre"
];

let annee = 2026;
let moisActuel = 11;
let jourSelectionne = null;

const corpsCalendrier = document.getElementById("corpsCalendrier");
const titreMois = document.getElementById("titreMois");
const titreEvenements = document.getElementById("titreEvenements");
const listeEvenements = document.getElementById("listeEvenements");

const filtreFaculte = document.getElementById("filtreFaculte");
const filtreCategorie = document.getElementById("filtreCategorie");
const filtreMois = document.getElementById("filtreMois");

// AFFICHER LE CALENDRIER

function afficherCalendrier() {

    corpsCalendrier.innerHTML = "";
    titreMois.textContent = mois[moisActuel] + " " + annee;

    let premierJour = new Date(annee, moisActuel, 1).getDay();

    if (premierJour === 0) {
        premierJour = 7;
    }

    let nombreJours = new Date(annee, moisActuel + 1, 0).getDate();

    let ligne = document.createElement("tr");

    for (let i = 1; i < premierJour; i++) {
        let cellule = document.createElement("td");
        cellule.classList.add("empty");
        ligne.appendChild(cellule);
    }

    for (let jour = 1; jour <= nombreJours; jour++) {

        let cellule = document.createElement("td");

        let dateComplete =
            annee + "-" +
            String(moisActuel + 1).padStart(2, "0") + "-" +
            String(jour).padStart(2, "0");

        cellule.innerHTML = `<span class="day-number">${jour}</span>`;

        let existe = evenements.some(e => e.date === dateComplete);

        if (existe) {
            cellule.innerHTML += `<span class="event-dot"></span>`;
        }

        if (jourSelectionne === dateComplete) {
            cellule.classList.add("selected");
        }

        cellule.addEventListener("click", function() {
            jourSelectionne = dateComplete;
            afficherCalendrier();
            afficherEvenements();
        });

        ligne.appendChild(cellule);

        if ((premierJour + jour - 1) % 7 === 0) {
            corpsCalendrier.appendChild(ligne);
            ligne = document.createElement("tr");
        }
    }

    if (ligne.children.length > 0) {
        while (ligne.children.length < 7) {
            let celluleVide = document.createElement("td");
            celluleVide.classList.add("empty");
            ligne.appendChild(celluleVide);
        }

        corpsCalendrier.appendChild(ligne);
    }
}

// AFFICHER LES EVENEMENTS

function afficherEvenements() {

    listeEvenements.innerHTML = "";

    let faculteChoisie = filtreFaculte.value;
    let categorieChoisie = filtreCategorie.value;

    let evenementsFiltres = evenements.filter(function(e) {

        let date = new Date(e.date + "T00:00:00");

        let memeMois =
            date.getMonth() === moisActuel &&
            date.getFullYear() === annee;

        let memeFaculte =
            faculteChoisie === "Toutes" ||
            e.faculte === faculteChoisie;

        let memeCategorie =
            categorieChoisie === "Toutes" ||
            e.categorie === categorieChoisie;

        let memeJour =
            jourSelectionne === null ||
            e.date === jourSelectionne;

        return memeMois && memeFaculte && memeCategorie && memeJour;
    });

    if (jourSelectionne !== null) {
        titreEvenements.textContent =
            "Événements du " + jourSelectionne;
    } else {
        titreEvenements.textContent =
            "Événements de " + mois[moisActuel];
    }

    if (evenementsFiltres.length === 0) {
        listeEvenements.innerHTML =
            "<p>Aucun événement trouvé pour cette sélection.</p>";
        return;
    }

    evenementsFiltres.forEach(function(e) {

        let carte = document.createElement("div");
        carte.classList.add("event-card");

        carte.innerHTML = `
            <h3>${e.titre}</h3>

            <p>🏛 Université : ${e.faculte}</p>
            <p>👥 Club : ${e.club}</p>
            <p>📅 Date : ${e.date}</p>
            <p>🕒 Heure : ${e.heure}</p>
            <p>📍 Lieu : ${e.lieu}</p>

            <span class="category">${e.categorie}</span>

            <br>

            <a href="login.html" class="btn-reserver">
                Réserver ma place
            </a>
        `;

        listeEvenements.appendChild(carte);
    });
}

// CHANGER DE MOIS

document.getElementById("btnPrec").addEventListener("click", function() {

    moisActuel--;

    if (moisActuel < 0) {
        moisActuel = 11;
        annee--;
    }

    jourSelectionne = null;
    filtreMois.value = moisActuel;

    afficherCalendrier();
    afficherEvenements();
});

document.getElementById("btnSuiv").addEventListener("click", function() {

    moisActuel++;

    if (moisActuel > 11) {
        moisActuel = 0;
        annee++;
    }

    jourSelectionne = null;
    filtreMois.value = moisActuel;

    afficherCalendrier();
    afficherEvenements();
});

// FILTRES

filtreFaculte.addEventListener("change", function() {
    jourSelectionne = null;
    afficherEvenements();
});

filtreCategorie.addEventListener("change", function() {
    jourSelectionne = null;
    afficherEvenements();
});

filtreMois.addEventListener("change", function() {

    moisActuel = parseInt(filtreMois.value);
    annee = 2026;
    jourSelectionne = null;

    afficherCalendrier();
    afficherEvenements();
});

// AFFICHAGE INITIAL

afficherCalendrier();
afficherEvenements();

// contact 
function verifNom() {
    let nom = document.getElementById("nom").value.trim();
    let erreur = document.getElementById("erreurNom");
    let champ = document.getElementById("nom");

    if (nom == "" || nom.length > 30 || isalpha(nom) == false) {
        champ.style.backgroundColor = "red";
        erreur.textContent = "Nom invalide !";
        erreur.style.color = "red";
        return false;
    } 
    else {
        champ.style.backgroundColor = "lightgreen";
        erreur.textContent = "";
        return true;
    }
}
function verifPrenom() {
    let prenom = document.getElementById("prenom").value.trim();
    let erreur = document.getElementById("erreurPrenom");
    let champ = document.getElementById("prenom");

    if (prenom== "" || prenom.length > 30 || isalpha(prenom) == false) {
        champ.style.backgroundColor = "red";
        erreur.textContent = "Prenom invalide !";
        erreur.style.color = "red";
        return false;
    } 
    else {
        champ.style.backgroundColor = "lightgreen";
        erreur.textContent = "";
        return true;
    }
}
function verifemail() {
    let email = document.getElementById("email").value.trim();
    let erreur = document.getElementById("erreurEmail");
    let champ = document.getElementById("email");

    if (email == "" || email.indexOf("@") == -1 || testmail(email)) {
        champ.style.backgroundColor = "red";
        erreur.textContent = "email invalide !";
        erreur.style.color = "red";
        return false;
    } 
    else {
        champ.style.backgroundColor = "lightgreen";
        erreur.textContent = "";
        return true;
    }
}
function isalpha(ch) {
    let alpha = "ABCDEFGHIJKLMNOPQRSTUVWXYZ ";
    for (let i = 0; i < ch.length; i++) {
        if (alpha.indexOf(ch[i].toUpperCase()) == -1) {
        return false;
    }
}
}
function testmail(m) {
    let p = m.indexOf(".");
    let f = m.length;
    let ch1 = m.substr(p + 1);
        if (ch1 != "fr" || ch1 != "com") {
        return false;
}
}
// page index 
// ===== Compteurs animés (page Accueil) =====

// Compte de 0 jusqu'à "fin" dans l'élément qui a cet id
function compter(id, fin, suffixe) {
    const element = document.getElementById(id);
    let nombre = 0;
    const minuteur = setInterval(function () {
        nombre = nombre + 1;
        element.textContent = Math.round(fin * nombre / 40) + suffixe;
        if (nombre === 40) {
        clearInterval(minuteur); // on arrête après 40 étapes
        }
    }, 35);
}

  const chiffres = document.getElementById("chiffres");
  
  // Le "if" évite une erreur sur les autres pages
  if (chiffres) {
    // Lancer les compteurs quand la section devient visible
    const observateur = new IntersectionObserver(function (entrees) {
      if (entrees[0].isIntersecting) {
        compter("nbEvenements", 120, "+");
        compter("nbFacultes", 6, "");
        compter("nbEtudiants", 10, "K+");
        observateur.disconnect(); // une seule fois
      }
    });
    observateur.observe(chiffres);
  }
