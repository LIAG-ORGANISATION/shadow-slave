import type { PlaceId } from "./ids";
import type { Place } from "./model";

export const places: Record<PlaceId, Place> = {
  "cite-sombre": {
    kind: "place",
    links: ["kai", "effie", "nephis"],
    art: "fort",
    position: {
      world: 0,
      x: 45,
      y: 34,
    },
    scene: "cite",
    fr: {
      name: "Cité sombre",
      tag: "Le Rivage oublié",
      summary:
        "Au-dessus du corail, les remparts d’une ville morte offrent un refuge contre la marée. Les Dormeurs qui y vivent se divisent entre le château de Gunlaug et la colonie extérieure. Pour ceux du dehors, une place derrière les murs du château se paie en fragments d’âme.",
      heading: "La colonie extérieure",
      body: "Pour les habitants des ruines, la journée commence par une question de survie. Il faut sortir chasser, rapporter de quoi nourrir les siens et rentrer avant que les rues ne deviennent trop dangereuses.",
    },
    en: {
      name: "Dark City",
      tag: "Forgotten Shore",
      summary:
        "Above the coral, the walls of a dead city offer shelter from the tide. Some Sleepers live in Gunlaug’s castle. The rest make do in the outer settlement, where the price of a place behind the castle walls is paid in soul shards.",
      heading: "The outer settlement",
      body: "Each morning, the people of the ruins set out to hunt. They have until dusk to find enough food for their companions and get home before the streets become too dangerous.",
    },
  },
  "fleche-cramoisie": {
    kind: "place",
    links: ["nephis", "cassie", "porte"],
    art: "tower",
    position: {
      world: 0,
      x: 75,
      y: 27,
    },
    scene: "fleche",
    fr: {
      name: "Flèche cramoisie",
      tag: "Le Rivage oublié",
      summary:
        "Visible de très loin, la tour rouge sert de point de repère aux voyageurs du Rivage. Elle abrite ce que les Dormeurs cherchent depuis des années, une Porte capable de les ramener chez eux. Entre la voir et l’atteindre s’étend toute la distance du Labyrinthe.",
      heading: "Un repère à l’horizon",
      body: "La silhouette de la Flèche donne aux voyageurs un moyen de garder le cap. Entre les parois de corail, elle disparaît souvent. Retrouver un point de vue élevé permet de corriger sa route.",
    },
    en: {
      name: "Crimson Spire",
      tag: "Forgotten Shore",
      summary:
        "Travelers can see the red tower from miles away. Inside lies the one thing the Sleepers have sought for years, a Gateway that can take them home. Between them and the tower stretches the Labyrinth.",
      heading: "A landmark on the horizon",
      body: "The Spire helps travelers keep their bearings, but the coral walls often hide it from view. Climbing to high ground gives them a chance to check their course.",
    },
  },
  "arbre-devoreur": {
    kind: "place",
    links: ["sunny", "nephis", "cassie"],
    art: "tree",
    position: {
      world: 0,
      x: 24,
      y: 57,
    },
    scene: "ile",
    pin: "ashen-barrow",
    fr: {
      name: "Arbre dévoreur",
      tag: "Le Rivage oublié",
      summary:
        "Une île à l’abri des flots, des fruits en abondance. Pour trois Dormeurs épuisés, tout invite à rester. C’est en essayant de se souvenir de leur voyage que Sunny commence à comprendre le prix de cette hospitalité.",
      heading: "Le piège des fruits",
      body: "Les fruits dorés apaisent la faim. À mesure que les repas se succèdent, les trois voyageurs oublient ce qui les a conduits sur l’île. L’ombre de Sunny, elle, n’a rien mangé. Son comportement étrange finit par alerter son maître.",
    },
    en: {
      name: "Soul Devourer",
      tag: "Forgotten Shore",
      summary:
        "An island above the reach of the tide. Fruit enough for everyone. Three exhausted Sleepers have every reason to stay. Only when Sunny tries to recall how they got here does he begin to understand the price of that hospitality.",
      heading: "The lure of the fruit",
      body: "The golden fruit takes the edge off their hunger. With each meal, the three travelers forget a little more of what brought them here. Sunny’s shadow has eaten nothing. Its strange behavior finally catches his attention.",
    },
  },
  "labyrinthe-de-corail": {
    kind: "place",
    links: ["sunny", "aspect"],
    art: "coral",
    position: {
      world: 0,
      x: 54,
      y: 62,
    },
    scene: "labyrinthe",
    fr: {
      name: "Labyrinthe de corail",
      tag: "Le Rivage oublié",
      summary:
        "Le matin, le retrait des eaux découvre des couloirs de corail écarlate. Depuis le sol, impossible de savoir quel embranchement mène à une hauteur sûre. Sunny dispose d’un éclaireur qui peut se glisser entre les récifs, sa propre ombre.",
      heading: "Deux regards",
      body: "Pour Sunny, séparer son ombre de son corps revient à suivre deux chemins à la fois. Il peut ainsi inspecter un couloir dangereux pendant que ses compagnons attendent à couvert.",
    },
    en: {
      name: "Coral Labyrinth",
      tag: "Forgotten Shore",
      summary:
        "At dawn, the retreating sea reveals passages of scarlet coral. From the ground, there is no way to tell which fork leads to safety. Sunny has a scout that can slip between the reefs. His own shadow.",
      heading: "A second pair of eyes",
      body: "Sending his shadow ahead lets Sunny follow two paths at once. He can scout a dangerous passage while his companions wait under cover.",
    },
  },
  "colosse-dechu": {
    kind: "place",
    links: ["cassie", "labyrinthe-de-corail"],
    art: "giant",
    position: {
      world: 0,
      x: 81,
      y: 69,
    },
    fr: {
      name: "Colosse déchu",
      tag: "Le Rivage oublié",
      summary:
        "Des statues titanesques jalonnent le Rivage. Même brisées, elles gardent la trace de ceux qui vivaient ici avant que la mer ne recouvre leurs terres. Pour les voyageurs, un fragment assez haut peut faire la différence entre la vie et la mort à la tombée du jour.",
      heading: "Des vestiges habités",
      body: "Cassie et Nephis trouvent refuge sur une statue gigantesque. Lorsque Sunny les rejoint, il doit décider s’il peut faire confiance aux deux jeunes femmes. Sur le Rivage, voyager seul a déjà failli lui coûter la vie.",
    },
    en: {
      name: "Fallen Colossus",
      tag: "Forgotten Shore",
      summary:
        "Colossal statues mark the Shore. Even in ruins, they bear witness to the people who lived here before the sea took their land. At dusk, a single piece of stone tall enough to rise above the tide can save a life.",
      heading: "Shelter among the ruins",
      body: "Cassie and Nephis take refuge on a giant statue. When Sunny joins them, he must decide whether to trust them. Traveling alone on the Shore has already nearly cost him his life.",
    },
  },
  "mer-obscure": {
    kind: "place",
    links: ["sunny", "arbre-devoreur"],
    art: "sea",
    position: {
      world: 0,
      x: 12,
      y: 35,
    },
    scene: "ile",
    fr: {
      name: "Mer obscure",
      tag: "Le Rivage oublié",
      summary:
        "Au coucher du soleil, l’eau noire monte jusqu’à engloutir les récifs. Des créatures immenses nagent alors au-dessus des chemins empruntés le jour. Dès sa première nuit, Sunny apprend à chercher du regard le prochain refuge en hauteur.",
      heading: "Une course contre le soir",
      body: "À l’aube, la mer se retire et laisse derrière elle un dédale praticable à pied. Un itinéraire court peut pourtant se révéler fatal si le dernier tronçon ne mène à aucun sommet émergé.",
    },
    en: {
      name: "Dark Sea",
      tag: "Forgotten Shore",
      summary:
        "At sunset, black water rises over the reefs. Vast creatures swim above the paths the travelers walked by day. From his first night on the Shore, Sunny learns to keep an eye out for high ground.",
      heading: "A race against dusk",
      body: "At dawn, the sea retreats and leaves a maze that travelers can cross on foot. Even the shortest route can prove fatal if the last stretch offers no way above the water.",
    },
  },
  peripherie: {
    kind: "place",
    links: ["sunny", "premier-cauchemar"],
    art: "edge",
    position: {
      world: 1,
      x: 21,
      y: 56,
    },
    fr: {
      name: "Périphérie",
      tag: "Quadrant Nord",
      summary:
        "Sunny grandit à la lisière de la grande ville du quadrant nord, loin du confort des quartiers résidentiels. Le jour où il se présente à la police, il dépense ses dernières économies pour goûter à un vrai café.",
      heading: "Le prix du café",
      body: "Sunny s’est offert ce luxe en pensant vivre sa dernière journée. La première gorgée est si amère qu’il se demande pourquoi les riches aiment tant cette boisson.",
    },
    en: {
      name: "Outskirts",
      tag: "Northern Quadrant",
      summary:
        "Sunny grew up on the edge of the Northern Quadrant’s great city, far from the comforts of the residential districts. On the day he reports to the police, he spends his last savings on a cup of real coffee.",
      heading: "The price of coffee",
      body: "Sunny indulges himself because he expects today to be his last. The first sip is so bitter that he wonders what the rich could possibly see in it.",
    },
  },
  "academie-des-eveilles": {
    kind: "place",
    links: ["sunny", "cassie", "nephis"],
    art: "academy",
    position: {
      world: 1,
      x: 44,
      y: 34,
    },
    fr: {
      name: "Académie des Éveillés",
      tag: "Quadrant Nord",
      summary:
        "Entre leur Premier Cauchemar et le solstice, les Dormeurs ont quelques semaines pour se préparer. Sunny choisit le cours de survie de Julius. Savoir observer des ruines et reconnaître ce qui peut se manger lui sera bientôt indispensable.",
      heading: "Une classe presque vide",
      body: "La plupart des Dormeurs consacrent ce court répit à l’entraînement physique. En choisissant le cours de survie, Sunny gagne un professeur presque pour lui seul et une autre façon de lire le terrain.",
    },
    en: {
      name: "Awakened Academy",
      tag: "Northern Quadrant",
      summary:
        "Between their First Nightmare and the solstice, Sleepers have a few weeks to prepare. Sunny chooses Teacher Julius’s survival class. Soon he will need to read ruins and recognize what is safe to eat.",
      heading: "An almost empty classroom",
      body: "Most Sleepers devote their brief respite to physical training. By choosing survival, Sunny gets a teacher almost to himself and a new way to read the landscape.",
    },
  },
  "centre-ville": {
    kind: "place",
    links: ["kai", "premier-cauchemar"],
    art: "town",
    position: {
      world: 1,
      x: 76,
      y: 45,
    },
    fr: {
      name: "Centre-ville",
      tag: "Quadrant Nord",
      summary:
        "Dans les grandes villes fortifiées, la vie continue malgré la menace des Portes de Cauchemar. On suit la carrière des Éveillés comme celle des vedettes. Kai, lui, connaît déjà la célébrité grâce à la musique.",
      heading: "De l’autre côté",
      body: "Par rapport aux quartiers où Sunny a grandi, le centre offre un accès privilégié aux transports, à l’éducation et à la sécurité. Les écarts de ressources se retrouvent jusque parmi les élèves de l’Académie.",
    },
    en: {
      name: "City Center",
      tag: "Northern Quadrant",
      summary:
        "Life goes on in the fortified cities despite the threat of Nightmare Gates. The public follows the careers of the Awakened as closely as those of celebrities. Kai already knows fame through music.",
      heading: "How the other half lives",
      body: "Transport, education and safety are easier to come by here than in the neighborhoods where Sunny grew up. Those differences in wealth follow students into the Academy.",
    },
  },
  "ashen-barrow": {
    kind: "place",
    links: ["arbre-devoreur", "mer-obscure", "sunny", "nephis", "cassie"],
    art: "tree",
    position: {
      world: 0,
      x: 28,
      y: 61,
    },
    scene: "ile",
    fr: {
      name: "Ashen Barrow",
      tag: "Le Rivage oublié",
      summary:
        "Au milieu de la mer noire, une butte de cendres porte un arbre aux feuilles écarlates. Sunny, Nephis et Cassie y trouvent quelque chose de plus précieux que de la nourriture. Pour la première fois depuis des jours, ils peuvent dormir sans craindre la marée.",
      heading: "La hauteur de l’île",
      body: "Sur le Rivage, le meilleur abri se mesure à la hauteur de la dernière marée. Ici, les vagues s’arrêtent au pied de l’arbre. Sa cime offre aussi un point d’observation exceptionnel sur les chenaux du Labyrinthe. De là-haut, il devrait être facile de choisir la prochaine étape. Encore faut-il avoir envie de partir.",
    },
    en: {
      name: "Ashen Barrow",
      tag: "Forgotten Shore",
      summary:
        "A scarlet tree grows on a mound of ash in the middle of the black sea. Sunny, Nephis and Cassie find something more precious than food here. For the first time in days, they can sleep without fear of the tide.",
      heading: "Above the tide",
      body: "On the Shore, the measure of a good shelter is the height of the last tide. Here the waves stop at the foot of the tree. From its crown, the channels of the Labyrinth lie in plain sight. Choosing the next leg of the journey should be easy, if only they wanted to leave.",
    },
  },
  "chateau-lumineux": {
    kind: "place",
    links: ["cite-sombre", "effie", "nephis"],
    art: "hall",
    position: {
      world: 0,
      x: 48,
      y: 30,
    },
    scene: "trone",
    pin: "cite-sombre",
    fr: {
      name: "Château lumineux",
      tag: "Le Rivage oublié",
      summary:
        "Tout en haut de la Cité sombre, le château de Gunlaug domine les ruines. Chaque soir, des Dormeurs regagnent ses portes avant la tombée de la nuit. Ceux qui ne peuvent pas payer leur place doivent se débrouiller dehors.",
      heading: "La salle du trône",
      body: "Au cœur de la forteresse, Gunlaug reçoit les visiteurs dans son armure dorée. L’autorité du seigneur du château repose en grande partie sur un privilège très concret, celui de décider qui peut passer la nuit derrière les murs.",
    },
    en: {
      name: "Bright Castle",
      tag: "Forgotten Shore",
      summary:
        "Gunlaug’s castle commands the ruins from the highest point in the Dark City. Every evening, Sleepers hurry back to its gates before nightfall. Those who cannot afford a place inside must fend for themselves.",
      heading: "The throne room",
      body: "At the heart of the fortress, Gunlaug receives visitors in golden armor. Much of his authority rests on one very practical privilege. He decides who gets to spend the night behind the walls.",
    },
  },
};
