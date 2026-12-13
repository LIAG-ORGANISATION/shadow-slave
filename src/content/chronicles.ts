import type { CastId, EntryId } from "./ids";
import type { Localized } from "./model";

// Editorial titles, not chapter names. Only completed volumes are offered.
export const numerals = [
  "I",
  "II",
  "III",
  "IV",
  "V",
  "VI",
  "VII",
  "VIII",
  "IX",
] as const;
type Episode = { volume: number; focus: CastId } & Localized<[string, string]>;
export const episodes: Episode[] = [
  {
    volume: 1,
    focus: "sunny",
    fr: [
      "Une ombre sur le Rivage",
      "Sunny survit à son Premier Cauchemar en observant ceux qui le croient inoffensif. Après le solstice, il retrouve Nephis et Cassie sur le Rivage oublié. Chaque soir, la mer noire efface leurs traces. Sur l’île de l’Arbre dévoreur, son ombre est la seule à ne pas goûter aux fruits.",
    ],
    en: [
      "A shadow on the Shore",
      "Sunny survives his First Nightmare by studying the people who dismiss him. After the solstice he meets Nephis and Cassie on the Forgotten Shore. Every night the dark sea erases their tracks. On the island of the Soul Devouring Tree, his shadow alone never tastes the fruit.",
    ],
  },
  {
    volume: 2,
    focus: "nephis",
    fr: [
      "La ville et la promesse",
      "La Cité sombre offre un refuge à ceux qui peuvent en payer le prix. Nephis rassemble les Dormeurs de la colonie extérieure autour d’une promesse de retour. À la Flèche, la décision de laisser partir Sunny bouleverse le sens de cette promesse pour eux deux.",
    ],
    en: [
      "The city and the promise",
      "The Dark City offers shelter to those who can pay for it. Nephis rallies the Sleepers of the outer settlement around the promise of a way home. At the Spire, her decision to send Sunny back changes what that promise means to both of them.",
    ],
  },
  {
    volume: 3,
    focus: "sunny",
    fr: [
      "Les deux vies de Sunny",
      "De retour dans le monde éveillé, Sunny cultive l’image d’un jeune chercheur. Ses expéditions racontent une autre histoire. Avec le masque de Weaver, il peut enfin mentir, mais il lui devient impossible de dire la vérité. Une seconde identité commence à prendre forme.",
    ],
    en: [
      "Sunny’s double life",
      "Back in the waking world, Sunny cultivates a reputation as a young researcher. His expeditions tell a different story. Weaver’s Mask finally lets him lie, at the cost of making the truth impossible to speak. A second identity takes shape.",
    ],
  },
  {
    volume: 4,
    focus: "kai",
    fr: [
      "Des rôles imposés",
      "Dans le Deuxième Cauchemar, les membres de la cohorte se retrouvent séparés, chacun dans la peau d’un autre. Pour se rejoindre, ils doivent comprendre un conflit dont ils connaissent déjà l’issue historique. Kai revient de cette épreuve avec une voix capable de commander.",
    ],
    en: [
      "Borrowed lives",
      "The Second Nightmare scatters the cohort, giving each member a stranger’s life. To find one another they must understand a conflict whose historical outcome they already know. Kai emerges from the ordeal with a voice that can command.",
    ],
  },
  {
    volume: 5,
    focus: "sunny",
    fr: [
      "Les noms du convoi",
      "À la tête d’une équipe d’Éveillés, Sunny doit compter les places, les vivres et les heures avant la prochaine attaque. Chaque halte du convoi lui donne de nouveaux visages à protéger. À Falcon Scott, sa puissance ne suffit plus à garantir le retour de ceux qui l’ont suivi.",
    ],
    en: [
      "Names on the convoy",
      "Leading a team of Awakened, Sunny counts seats, supplies and the hours until the next attack. Each stop adds faces to the people in his care. At Falcon Scott, his power can no longer guarantee the return of those who followed him.",
    ],
  },
  {
    volume: 6,
    focus: "effie",
    fr: [
      "Deux guerres",
      "Les évacuations continuent tandis que les grands clans se disputent l’avenir de l’humanité. Effie et les autres retrouvent Sunny dans une campagne où les alliances ont changé. Quand la catastrophe les sépare de leurs appuis, la cohorte choisit de tenter le Troisième Cauchemar.",
    ],
    en: [
      "Two wars",
      "Evacuations continue as the great clans compete over humanity’s future. Effie and the others rejoin Sunny in a campaign of shifting alliances. When disaster cuts them off from support, the cohort chooses to enter the Third Nightmare.",
    ],
  },
  {
    volume: 7,
    focus: "cassie",
    fr: [
      "Ce que le fleuve emporte",
      "Sur le Grand Fleuve, les voyageurs rencontrent les conséquences de leurs propres choix sous des formes qu’ils ne reconnaissent pas toujours. Cassie finit par offrir à Sunny la possibilité de se libérer. Il emprunte seul la route de l’Estuaire, sans connaître tout le prix de cette liberté.",
    ],
    en: [
      "What the river takes",
      "On the Great River the travelers meet the consequences of their choices in forms they cannot always recognize. Cassie eventually offers Sunny a chance at freedom. He takes the road to the Estuary alone, unaware of everything that freedom will cost.",
    ],
  },
  {
    volume: 8,
    focus: "sunny",
    fr: [
      "Un inconnu familier",
      "Des années après le Troisième Cauchemar, les amis de Sunny ne se souviennent plus de lui. Plusieurs de ses incarnations mènent des vies différentes. Le propriétaire discret d’une boutique et le mystérieux Seigneur des Ombres rencontrent chacun Nephis à leur manière.",
    ],
    en: [
      "A familiar stranger",
      "Years after the Third Nightmare, Sunny’s friends no longer remember him. His incarnations lead separate lives. A quiet shopkeeper and the mysterious Lord of Shadows each meet Nephis on their own terms.",
    ],
  },
  {
    volume: 9,
    focus: "nephis",
    fr: [
      "Le poids des couronnes",
      "La guerre des Domaines oppose les armées de Valor et de Song. Nephis et Sunny doivent composer avec les ordres des Souverains tout en poursuivant leur propre projet. Pour Nephis, la confiance que les soldats placent en elle prend un sens nouveau à mesure que le conflit s’étend.",
    ],
    en: [
      "The weight of crowns",
      "The Domain War pits the armies of Valor and Song against each other. Nephis and Sunny must navigate the Sovereigns’ orders while pursuing a plan of their own. As the conflict spreads, the faith soldiers place in Nephis takes on new meaning.",
    ],
  },
];
type Bond = { since: number; pair: [CastId, CastId] } & Localized<string>;
export const bonds: Bond[] = [
  {
    since: 1,
    pair: ["sunny", "nephis"],
    fr: "Nephis apprend à Sunny à se battre. En échange, il prête à la troupe les yeux de son ombre.",
    en: "Nephis teaches Sunny to fight. In return, the party borrows the eyes of his shadow.",
  },
  {
    since: 1,
    pair: ["cassie", "sunny"],
    fr: "Les visions de Cassie et les reconnaissances de Sunny révèlent deux facettes du danger.",
    en: "Cassie’s visions and Sunny’s scouting reveal different sides of a threat.",
  },
  {
    since: 1,
    pair: ["nephis", "cassie"],
    fr: "Nephis refuse de laisser Cassie derrière elle sur le Rivage. Cette décision lie leur sort.",
    en: "Nephis refuses to leave Cassie behind on the Shore. That choice ties their fates together.",
  },
  {
    since: 2,
    pair: ["sunny", "kai"],
    fr: "Sunny tire Kai d’un puits. Le Défaut de Kai lui permet de reconnaître la sincérité des récits les plus absurdes de Sunny.",
    en: "Sunny frees Kai from a well. Kai’s Flaw lets him recognize the truth in Sunny’s most absurd stories.",
  },
  {
    since: 2,
    pair: ["effie", "sunny"],
    fr: "Effie connaît les terrains de chasse de la Cité. Sunny trouve en elle une partenaire aussi franche que redoutable.",
    en: "Effie knows the hunting grounds of the City. Sunny finds a partner as candid as she is formidable.",
  },
  {
    since: 2,
    pair: ["kai", "effie"],
    fr: "Kai repère les menaces depuis les airs tandis qu’Effie tient le premier rang de la cohorte.",
    en: "Kai spots threats from the air while Effie holds the front of the cohort’s formation.",
  },
  {
    since: 3,
    pair: ["cassie", "nephis"],
    fr: "En l’absence de Nephis, Cassie maintient le lien entre les Gardiens du Feu.",
    en: "In Nephis’s absence, Cassie keeps the Fire Keepers together.",
  },
  {
    since: 7,
    pair: ["cassie", "sunny"],
    fr: "À la fin du Troisième Cauchemar, Cassie confie à Sunny un choix qui pourrait défaire leur destin commun.",
    en: "At the end of the Third Nightmare, Cassie entrusts Sunny with a choice that could unravel their shared fate.",
  },
  {
    since: 8,
    pair: ["sunny", "nephis"],
    fr: "Nephis redécouvre Sunny sans les souvenirs qui avaient façonné leur première rencontre.",
    en: "Nephis rediscovers Sunny without the memories that shaped their first encounter.",
  },
];
type Milestone = { since: number } & Localized<string>;
export const paths: Record<CastId, Milestone[]> = {
  sunny: [
    {
      since: 1,
      fr: "Dormeur · Une ombre peut observer à sa place ou augmenter sa force.",
      en: "Sleeper · A shadow scouts for him or augments his strength.",
    },
    {
      since: 2,
      fr: "Éveillé · Il peut voyager entre les ombres.",
      en: "Awakened · He can step between shadows.",
    },
    {
      since: 4,
      fr: "Maître · Il donne une forme tangible aux ombres.",
      en: "Master · He gives shadows tangible form.",
    },
    {
      since: 7,
      fr: "Saint · Ses ombres peuvent devenir des incarnations.",
      en: "Saint · His shadows can become incarnations.",
    },
  ],
  nephis: [
    {
      since: 1,
      fr: "Dormante · Sa flamme guérit au prix d’une douleur intense.",
      en: "Sleeper · Her flame heals at the cost of intense pain.",
    },
    {
      since: 2,
      fr: "Elle reste sur le Rivage après le départ des survivants.",
      en: "She stays behind on the Shore when the survivors leave.",
    },
    {
      since: 5,
      fr: "Maîtresse · Elle revient après avoir vaincu seule son Deuxième Cauchemar.",
      en: "Master · She returns after conquering her Second Nightmare alone.",
    },
    {
      since: 7,
      fr: "Sainte · Sa transformation manifeste sa nature de flamme.",
      en: "Saint · Her transformation manifests her nature as flame.",
    },
  ],
  cassie: [
    {
      since: 1,
      fr: "Dormante · Des visions lui parviennent depuis qu’elle a perdu la vue.",
      en: "Sleeper · Visions come to her since the loss of her sight.",
    },
    {
      since: 2,
      fr: "Éveillée · Elle commence à distinguer le futur immédiat.",
      en: "Awakened · She begins to glimpse the immediate future.",
    },
    {
      since: 4,
      fr: "Maîtresse · Elle suit ses compagnons à travers leurs propres sens.",
      en: "Master · She follows her companions through their own senses.",
    },
    {
      since: 7,
      fr: "Sainte · Les souvenirs deviennent accessibles à son pouvoir.",
      en: "Saint · Her power now extends to memories.",
    },
  ],
  kai: [
    {
      since: 2,
      fr: "Dormeur puis Éveillé · Au vol s’ajoute une vue hors du commun.",
      en: "Sleeper to Awakened · Extraordinary vision complements flight.",
    },
    {
      since: 4,
      fr: "Maître · Sa voix impose ses ordres.",
      en: "Master · His voice compels obedience.",
    },
    {
      since: 7,
      fr: "Saint · Il peut prendre une forme draconique.",
      en: "Saint · He can take on a draconic form.",
    },
  ],
  effie: [
    {
      since: 2,
      fr: "Dormante puis Éveillée · À sa force s’ajoute une résistance hors du commun.",
      en: "Sleeper to Awakened · Extraordinary resilience complements her strength.",
    },
    {
      since: 4,
      fr: "Maîtresse · Elle renforce ses compagnons.",
      en: "Master · She strengthens her companions.",
    },
    {
      since: 7,
      fr: "Sainte · Sa transformation lui donne une taille gigantesque.",
      en: "Saint · Her transformation gives her immense stature.",
    },
  ],
};
export const lexicon = [
  "aspect",
  "attribut",
  "souvenir",
  "echo",
  "defaut",
] as const satisfies readonly EntryId[];
