import type { CastId } from "./ids";
import type { Character } from "./model";

export const characters: Record<CastId, Character> = {
  sunny: {
    kind: "character",
    links: ["nephis", "cassie", "aspect", "defaut", "ashen-barrow"],
    icon: "Moon",
    film: {
      file: "tableau-Sunny",
      anchor: "66%",
      title: "Lost from Light",
      alt: {
        fr: "Sunny sous la pluie devant les arches de la Cité sombre au clair de lune.",
        en: "Sunny in the rain before the moonlit arches of the Dark City.",
      },
    },
    female: false,
    fr: {
      name: "Sunny",
      tag: "Sunless",
      summary:
        "Orphelin de la périphérie, Sunny préfère laisser les autres le sous-estimer. Son ombre peut partir en reconnaissance et lui transmettre ce qu’elle voit. Quant à son Défaut, il lui interdit de mentir. Il a fait de la vérité un art de la dissimulation.",
      heading: "Une ombre pour éclaireur",
      body: "Dans les couloirs du Labyrinthe, Sunny envoie son ombre au-delà des angles morts. Quand elle revient se poser sur son corps, elle peut aussi renforcer ses muscles. Il doit sans cesse choisir entre voir plus loin et être plus fort.",
      caption: "Sous la pluie",
      alt: "Sunny en tunique noire, sur les récifs du Rivage",
      second: {
        heading: "Un visage à cacher",
        summary:
          "Sunny connaît les rues de la Cité sombre à une heure où les autres s’enferment. À la tombée de la nuit, les ruines redeviennent le territoire des créatures du Cauchemar. Il y a pourtant trouvé un refuge, loin des deux camps de la ville.",
        body: "Le masque de Weaver lui offre un anonymat précieux. Il change aussi les règles de son Défaut. Tant qu’il le porte, Sunny ne peut dire que des mensonges.",
        alt: "Sunny dans les ruines, un masque à la main",
      },
    },
    en: {
      name: "Sunny",
      tag: "Sunless",
      summary:
        "An orphan from the outskirts, Sunny prefers to let others underestimate him. His shadow can scout ahead and share what it sees. His Flaw makes it impossible for him to lie, so he has turned telling the truth into an art of deception.",
      heading: "A shadow for a scout",
      body: "Sunny sends his shadow around blind corners in the Labyrinth. Wrapped around his body, it can also strengthen his muscles. He must constantly choose between seeing farther and being stronger.",
      caption: "In the Rain",
      alt: "Sunny in a black tunic among the reefs",
      second: {
        heading: "A face to hide",
        summary:
          "Sunny knows the streets of the Dark City at an hour when others lock their doors. At dusk, the ruins belong to the Nightmare Creatures once more. Yet he has found a refuge there, far from both factions.",
        body: "Weaver’s Mask keeps his identity secret. It also reverses his Flaw. As long as he wears it, Sunny can only tell lies.",
        alt: "Sunny holding a mask in the ruins",
      },
    },
  },
  nephis: {
    kind: "character",
    links: ["cassie", "sunny", "chateau-lumineux", "defaut"],
    icon: "Flame",
    film: {
      file: "tableau-Nephis",
      anchor: "57%",
      title: "Changing Star",
      alt: {
        fr: "Nephis tient une flamme blanche dans sa main. Le soleil perce les nuages derrière les ruines.",
        en: "Nephis holds a white flame. Sunlight breaks through the clouds behind the ruins.",
      },
    },
    female: true,
    fr: {
      name: "Nephis",
      tag: "Changing Star",
      summary:
        "Héritière du clan de la Flamme immortelle, Nephis parle peu. Ses flammes blanches peuvent guérir les blessures, mais chaque usage lui inflige une douleur terrible. Sur le Rivage, elle avance avec une détermination que Sunny peine à comprendre.",
      heading: "Le prix des flammes",
      body: "Sunny observe très tôt la maîtrise avec laquelle Nephis supporte la douleur. Sa réserve rend parfois difficile de savoir ce qu’un simple geste de soin vient de lui coûter.",
      caption: "La flamme blanche",
      alt: "Nephis aux cheveux d’argent, une flamme blanche au creux de la main",
      second: {
        heading: "La voix de la colonie",
        summary:
          "Les Dormeurs de la colonie extérieure vivent dans l’ombre du Château lumineux. Nephis choisit de chasser avec eux. À mesure que les groupes rentrent avec de quoi nourrir les plus faibles, sa parole prend du poids.",
        body: "L’étoile sur son armure évoque son Vrai Nom, Changing Star. Pour ceux qui l’entourent, elle finit par incarner la possibilité de quitter le Rivage.",
        alt: "Nephis en armure d’argent devant les tours de la Cité sombre",
      },
    },
    en: {
      name: "Nephis",
      tag: "Changing Star",
      summary:
        "The heir to the Immortal Flame clan speaks little. Her white flames can heal wounds, but every use causes her terrible pain. On the Shore, she moves with a determination Sunny struggles to understand.",
      heading: "The cost of fire",
      body: "Sunny soon notices how well Nephis bears pain. Behind her composure, it can be hard to tell what a simple act of healing has cost her.",
      caption: "White Flame",
      alt: "Silver-haired Nephis holding a white flame",
      second: {
        heading: "A voice for the settlement",
        summary:
          "The Sleepers of the outer settlement live in the shadow of the Bright Castle. Nephis chooses to hunt alongside them. As the hunting parties bring back enough to feed those too weak to join them, people begin to listen to her.",
        body: "The star on her armor calls to mind her True Name, Changing Star. For the people around her, she comes to embody the hope of leaving the Shore.",
        alt: "Nephis in silver armor before the towers of the Dark City",
      },
    },
  },
  cassie: {
    kind: "character",
    links: ["nephis", "sunny", "colosse-dechu"],
    icon: "Eye",
    film: {
      file: "tableau-Cassie",
      anchor: "66%",
      title: "Song of the Fallen",
      alt: {
        fr: "Cassie, les yeux couverts d’un bandeau bleu, écoute la mer devant les arches noyées dans la brume.",
        en: "Cassie wears a blue blindfold and listens to the sea as mist swallows the arches.",
      },
    },
    female: true,
    fr: {
      name: "Cassie",
      tag: "Song of the Fallen",
      summary:
        "Cassia a perdu la vue en recevant son Aspect. Elle perçoit pourtant des choses invisibles à ses compagnons. Ses visions arrivent par fragments et leur sens ne devient parfois clair que trop tard.",
      heading: "Lire les visions",
      body: "Une image du futur peut montrer un danger sans révéler ni le lieu ni l’heure. Sur le Rivage, Cassie doit décider quels avertissements transmettre à ses compagnons et comment les interpréter.",
      caption: "Avant la marée",
      alt: "Cassie, les yeux bleus tournés vers le large, tenant un flacon",
      second: {
        heading: "Les silences de Cassie",
        summary:
          "À la Cité sombre, Cassie reste auprès de Nephis. Elle connaît certaines des épreuves qui attendent ses amis, mais les images qu’elle a reçues lui laissent peu de certitudes sur la manière de les protéger.",
        body: "Le bandeau appartient à cette interprétation de son portrait. Cassie a perdu la vue dès son Premier Cauchemar. Ses visions, elles, ne lui obéissent pas.",
        alt: "Cassie aux cheveux blonds tressés, un bandeau de lin sur les yeux",
      },
    },
    en: {
      name: "Cassie",
      tag: "Song of the Fallen",
      summary:
        "Cassia lost her sight when she received her Aspect. Yet she senses things her companions cannot see. Her visions come in fragments, and sometimes their meaning becomes clear too late.",
      heading: "Reading the future",
      body: "A glimpse of the future may reveal danger without telling Cassie where or when it will strike. On the Shore, she has to decide which warnings to share and how to interpret them.",
      caption: "Before the Tide",
      alt: "Cassie holding a flask, her blue eyes turned to the sea",
      second: {
        heading: "Cassie’s silences",
        summary:
          "In the Dark City, Cassie stays close to Nephis. She has seen some of the trials that await her friends, yet her visions offer little certainty about how to protect them.",
        body: "The blindfold is an artistic choice in this portrait. Cassie lost her sight in her First Nightmare. Her visions come unbidden.",
        alt: "Cassie with braided blonde hair and a linen blindfold",
      },
    },
  },
  kai: {
    kind: "character",
    links: ["sunny", "effie", "centre-ville"],
    icon: "Bird",
    film: {
      file: "tableau-Kai",
      anchor: "61%",
      title: "Nightingale",
      alt: {
        fr: "Kai, les cheveux auburn et les yeux verts, survole les tours qui émergent des nuages au clair de lune.",
        en: "Auburn-haired, green-eyed Kai flies above towers that rise through the moonlit clouds.",
      },
    },
    female: false,
    fr: {
      name: "Kai",
      tag: "Nightingale",
      summary:
        "Chanteur populaire dans le monde éveillé, Kai peut voler dans le Royaume des Rêves. Il sait aussi reconnaître un mensonge, ce qui rend ses conversations avec Sunny particulièrement déroutantes.",
      heading: "La ville vue du ciel",
      body: "Dans une cité coupée de murailles et de rues effondrées, voler donne à Kai un avantage rare. Il peut inspecter une route depuis les airs sans emprunter les passages qui piègent les autres Dormeurs.",
      caption: "Au-dessus des toits",
      alt: "Kai en armure rouge survole la Cité sombre au clair de lune.",
    },
    en: {
      name: "Kai",
      tag: "Nightingale",
      summary:
        "A popular singer in the waking world, Kai can fly in the Dream Realm. He can also tell when someone is lying, which makes conversations with Sunny particularly bewildering.",
      heading: "The city from above",
      body: "In a city cut apart by walls and collapsed streets, flight gives Kai a rare advantage. He can scout a route from above without entering the passages where other Sleepers get trapped.",
      caption: "Above the Rooftops",
      alt: "Kai in red armor above the moonlit Dark City.",
    },
  },
  effie: {
    kind: "character",
    links: ["cite-sombre", "kai", "defaut"],
    icon: "Sword",
    film: {
      file: "tableau-Effie",
      anchor: "64%",
      title: "Raised by Wolves",
      alt: {
        fr: "Effie sourit au soleil couchant, sa cape blanche au vent, devant les ruines de la Cité sombre.",
        en: "Effie smiles at sunset, her white cloak billowing before the ruins of the Dark City.",
      },
    },
    female: true,
    fr: {
      name: "Effie",
      tag: "Raised by Wolves",
      summary:
        "Chasseresse de la colonie extérieure, Effie connaît les ruines de la Cité sombre comme peu de Dormeurs. Sa force prodigieuse va de pair avec un appétit qui transforme chaque repas en défi.",
      heading: "La chasse",
      body: "Quand les réserves sont basses, la force d’Effie lui permet d’affronter des créatures qui feraient fuir un groupe de Dormeurs. Mais son propre besoin de nourriture la pousse à repartir chasser très vite.",
      caption: "Retour de chasse",
      alt: "Effie sourit sous les arches au couchant, sa tresse brune sur une épaule.",
    },
    en: {
      name: "Effie",
      tag: "Raised by Wolves",
      summary:
        "A huntress from the outer settlement, Effie knows the ruins of the Dark City better than almost any other Sleeper. Her prodigious strength comes with an appetite that makes every meal a challenge.",
      heading: "The hunt",
      body: "When supplies run low, Effie can take on creatures that would send a whole party of Sleepers running. But her own hunger soon drives her back out to hunt.",
      caption: "Home from the Hunt",
      alt: "Effie smiles under the arches at sunset, her brown braid over one shoulder.",
    },
  },
};
