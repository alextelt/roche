// Positions des candidats : partagées par /programme/ et /devine/.
// Chaque option liste les candidats qui la défendent. Un candidat absent d'un sujet = « non abordé ».
const CANDIDATS = [
  { id: "MEL", nom: "Jean-Luc Mélenchon", parti: "La France insoumise", complet: true },
  { id: "ROU", nom: "Fabien Roussel", parti: "PCF", complet: false },
  { id: "GLU", nom: "Raphaël Glucksmann", parti: "Place publique", complet: false },
  { id: "ATT", nom: "Gabriel Attal", parti: "Renaissance", complet: false },
  { id: "PHI", nom: "Édouard Philippe", parti: "Horizons", complet: false },
  { id: "LIS", nom: "David Lisnard", parti: "Nouvelle Énergie", complet: false },
  { id: "RET", nom: "Bruno Retailleau", parti: "Les Républicains", complet: false },
  { id: "LEP", nom: "Marine Le Pen", parti: "Rassemblement national", complet: false },
  { id: "ZEM", nom: "Éric Zemmour", parti: "Reconquête", complet: false }
];

// Chaque option liste les candidats qui la défendent. Un candidat absent d'un sujet = « non abordé ».
const CATEGORIES = [
  { id: "impots", nom: "Impôts et budget", sujets: [
    { q: "Les grandes fortunes", options: [
      { t: "Rétablir l'ISF ou créer une taxe sur les très grandes fortunes (taxe Zucman)", c: ["MEL", "ROU", "GLU"] },
      { t: "Taxer la fortune financière au lieu de l'immobilier", c: ["LEP"] },
      { t: "Pas de nouvel impôt sur le patrimoine", c: ["ATT", "PHI", "RET"] } ] },
    { q: "Les héritages", options: [
      { t: "Taxer davantage les très gros héritages", c: ["MEL", "ROU", "GLU"] },
      { t: "Alléger les droits de succession ou garder les exonérations actuelles", c: ["LIS", "ATT", "PHI", "RET", "LEP"] } ] },
    { q: "Les impôts des entreprises", options: [
      { t: "Baisser fortement les impôts de production", c: ["LIS", "ATT", "PHI", "RET", "LEP"] },
      { t: "Taxer davantage les grandes entreprises et les dividendes", c: ["MEL", "ROU"] } ] },
    { q: "La dette et le déficit", options: [
      { t: "Inscrire une règle d'or budgétaire dans la Constitution", c: ["ATT", "PHI", "RET", "LEP"] },
      { t: "Assouplir les règles : ne plus compter certains investissements, revoir la limite des 3 %", c: ["MEL"] } ] },
    { q: "Les fonctionnaires", options: [
      { t: "Réduire le nombre de postes dans la fonction publique", c: ["LIS", "ATT", "RET", "LEP"] },
      { t: "Recruter et augmenter les salaires des agents publics", c: ["ROU", "GLU"] } ] }
  ]},
  { id: "travail", nom: "Travail et retraites", sujets: [
    { q: "Le salaire minimum", options: [
      { t: "Augmenter fortement le SMIC par la loi (autour de 1 600 € net ou plus)", c: ["MEL", "ROU", "GLU"] },
      { t: "Augmenter le salaire net en baissant les cotisations ou les impôts sur le travail", c: ["LIS", "ATT", "PHI", "RET", "LEP", "ZEM"] } ] },
    { q: "Le temps de travail", options: [
      { t: "Revenir réellement aux 35 h, 32 h pour les métiers pénibles", c: ["MEL"] },
      { t: "Assouplir : heures sup défiscalisées, travailler plus pour gagner plus", c: ["PHI", "ATT", "ZEM"] },
      { t: "Supprimer les 35 heures", c: ["LIS", "RET"] } ] },
    { q: "L'âge de départ à la retraite", options: [
      { t: "Revenir à 60 ans", c: ["MEL"] },
      { t: "Revenir à 62 ans", c: ["GLU", "LEP"] },
      { t: "Partir plus tard : 63 à 65 ans", c: ["PHI", "RET"] },
      { t: "Supprimer l'âge légal, chacun choisit avec décote ou surcote", c: ["LIS", "ATT"] } ] }
  ]},
  { id: "sante", nom: "Santé", sujets: [
    { q: "Le remboursement des soins", options: [
      { t: "Rembourser à 100 % par la Sécurité sociale", c: ["MEL"] },
      { t: "Faire des économies sur les arrêts maladie (contrôles, jour de carence)", c: ["PHI", "RET"] } ] }
  ]},
  { id: "immigration", nom: "Immigration", sujets: [
    { q: "Le droit du sol", options: [
      { t: "Le supprimer", c: ["LIS", "RET", "ZEM"] },
      { t: "Le restreindre seulement à Mayotte", c: ["PHI"] },
      { t: "Le maintenir", c: [] } ] },
    { q: "Les aides sociales pour les étrangers", options: [
      { t: "Réserver certaines aides aux Français (priorité nationale)", c: ["LEP"] },
      { t: "Les conditionner à plusieurs années de séjour régulier", c: ["LIS", "RET"] },
      { t: "Garder l'accès actuel, y compris l'aide médicale d'État", c: [] } ] },
    { q: "L'immigration de travail", options: [
      { t: "Des quotas fixés chaque année ou par secteur", c: ["LIS", "ATT", "PHI", "RET"] },
      { t: "Taxer les entreprises qui embauchent des travailleurs extra-européens", c: ["LEP"] },
      { t: "Arrêter l'immigration et organiser des retours (« remigration »)", c: ["ZEM"] },
      { t: "Ouvrir des voies légales de travail et des titres de séjour plus longs", c: ["GLU"] } ] }
  ]},
  { id: "securite", nom: "Sécurité et justice", sujets: [
    { q: "La police", options: [
      { t: "Présomption de légitime défense pour les policiers et gendarmes", c: ["LEP", "ZEM"] },
      { t: "Interdire les LBD et démanteler certaines unités (BAC, BRAV-M)", c: ["MEL"] } ] },
    { q: "Les peines et la prison", options: [
      { t: "Peines planchers et plus de places de prison", c: ["LIS", "PHI", "RET", "LEP", "ZEM"] },
      { t: "Moins de prison, plus de peines alternatives et de justice restaurative", c: ["GLU"] } ] },
    { q: "La reconnaissance faciale", options: [
      { t: "L'autoriser pour la sécurité", c: ["RET"] },
      { t: "L'interdire dans l'espace public", c: ["MEL"] } ] },
    { q: "Les drogues", options: [
      { t: "Légaliser et encadrer le cannabis", c: [] },
      { t: "Un état d'urgence contre les trafics", c: ["PHI", "RET"] },
      { t: "Une convention citoyenne pour en décider", c: ["GLU"] } ] }
  ]},
  { id: "ecologie", nom: "Écologie et énergie", sujets: [
    { q: "Le nucléaire", options: [
      { t: "En sortir progressivement", c: ["MEL"] },
      { t: "Le relancer avec de nouveaux réacteurs", c: ["LIS", "ATT", "PHI", "RET", "LEP", "ZEM"] },
      { t: "Le garder, avec un plan massif pour les renouvelables", c: ["GLU"] } ] },
    { q: "L'éolien et le solaire", options: [
      { t: "Accélérer les énergies renouvelables", c: ["MEL", "GLU", "PHI"] },
      { t: "Arrêter les subventions ou les nouveaux projets éoliens", c: ["RET", "LEP", "ZEM"] } ] },
    { q: "La facture d'énergie", options: [
      { t: "Baisser les taxes sur l'énergie (TVA à 5,5 %, taxe sur l'électricité)", c: ["LIS", "ROU", "LEP", "GLU"] },
      { t: "Créer un pôle public de l'énergie", c: ["MEL"] } ] },
    { q: "L'agriculture", options: [
      { t: "Garantir des prix minimum ou rémunérateurs aux agriculteurs", c: ["MEL", "GLU", "ATT", "LEP"] },
      { t: "Alléger les normes environnementales sur l'agriculture", c: ["PHI", "RET"] } ] }
  ]},
  { id: "logement", nom: "Logement", sujets: [
    { q: "Les logements sociaux", options: [
      { t: "Imposer 30 % de logements sociaux", c: ["MEL"] },
      { t: "Supprimer les quotas de logements sociaux (loi SRU)", c: ["RET", "LEP"] } ] },
    { q: "La crise du logement", options: [
      { t: "Encadrer ou bloquer les loyers", c: ["ROU"] },
      { t: "Construire beaucoup plus en simplifiant les règles", c: ["ATT", "RET"] },
      { t: "Construire massivement des logements publics", c: ["MEL"] } ] }
  ]},
  { id: "institutions", nom: "Institutions et Europe", sujets: [
    { q: "Les institutions", options: [
      { t: "Une nouvelle Constitution (VIe République, assemblée constituante)", c: ["MEL"] },
      { t: "Réformer la Ve : proportionnelle, censure constructive", c: ["GLU"] },
      { t: "Plus de référendums", c: ["LIS", "ATT", "RET", "ZEM"] },
      { t: "Inscrire la priorité nationale dans la Constitution", c: ["LEP"] },
      { t: "Moins de lois, encadrer le droit d'amendement", c: ["PHI"] } ] },
    { q: "L'Union européenne", options: [
      { t: "Réduire ou conditionner la contribution française au budget européen", c: ["LEP", "MEL"] },
      { t: "Plus d'Europe : emprunt commun, défense européenne", c: ["GLU"] },
      { t: "Ne jamais imposer en France plus que ce qu'exige l'UE", c: ["RET", "PHI"] } ] },
    { q: "La défense", options: [
      { t: "Prendre ses distances avec l'OTAN", c: ["MEL", "ROU"] },
      { t: "Construire une défense européenne", c: ["GLU"] },
      { t: "Acheter européen pour l'armement", c: ["ATT"] },
      { t: "Renforcer l'armée nationale : réserve, drones, munitions", c: ["PHI", "RET"] } ] }
  ]}
];
