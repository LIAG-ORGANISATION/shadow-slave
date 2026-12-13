import type { ConceptId } from "./ids";
import type { Concept } from "./model";

export const concepts: Record<ConceptId, Concept> = {
  attribut: {
    kind: "concept",
    icon: "Sparkles",
    links: ["aspect", "defaut", "sunny"],
    en: {
      name: "Attribute",
      tag: "Trait",
      summary:
        "An Attribute describes an inherent quality of a person or creature. It may change how they perceive the world or how the world responds to them.",
      heading: "Fated",
      body: "Sunny bears the Attribute Fated. Extraordinary encounters follow him, but the Spell gives no assurance that any of them will be fortunate. His Aspect governs a different question, what he can do with his shadow.",
    },
    fr: {
      name: "Attribut",
      tag: "Trait",
      summary:
        "Un Attribut décrit une qualité propre à une personne ou à une créature. Il peut modifier sa perception du monde ou la façon dont le monde réagit à sa présence.",
      heading: "Fated",
      body: "Sunny porte l’Attribut Fated. Il multiplie les rencontres extraordinaires, sans que le Sortilège lui garantisse qu’elles seront heureuses. Son Aspect détermine ce qu’il peut faire avec son ombre.",
    },
  },
  echo: {
    kind: "concept",
    icon: "Moon",
    links: ["souvenir", "aspect", "premier-cauchemar"],
    en: {
      name: "Echo",
      tag: "Companion",
      summary:
        "On rare occasions the Spell grants an Echo of a defeated creature. Its owner can summon a replica that retains the creature’s form and many of its capabilities.",
      heading: "An empty likeness",
      body: "An Echo follows its owner’s commands. Its familiar movements can make it seem alive, but it lacks the original creature’s soul. The difference matters when a task demands judgment.",
    },
    fr: {
      name: "Écho",
      tag: "Compagnon",
      summary:
        "Dans de rares cas, le Sortilège accorde l’Écho d’une créature vaincue. Son propriétaire peut invoquer une réplique qui conserve sa forme et nombre de ses facultés.",
      heading: "Une présence sans âme",
      body: "L’Écho obéit aux ordres de son propriétaire. Ses mouvements familiers donnent parfois l’impression qu’il vit encore, mais il lui manque l’âme de la créature d’origine. La différence se révèle quand il faut prendre une initiative.",
    },
  },
  "premier-cauchemar": {
    kind: "concept",
    links: ["academie-des-eveilles", "porte", "peripherie"],
    icon: "Moon",
    fr: {
      name: "Premier Cauchemar",
      tag: "Épreuve",
      summary:
        "Les premiers symptômes du Sortilège ressemblent à une somnolence irrésistible. Une fois endormi, le candidat se retrouve dans la peau d’un autre et doit survivre à une épreuve. Ceux qui réussissent deviennent des Dormeurs.",
      heading: "Le premier hiver",
      body: "Après avoir traversé cette épreuve, les nouveaux Dormeurs attendent le solstice d’hiver. Leur prochain sommeil les entraînera dans le Royaume des Rêves, sans garantie de retour.",
    },
    en: {
      name: "First Nightmare",
      tag: "Trial",
      summary:
        "The first sign of the Spell is an irresistible urge to sleep. Once asleep, the candidate takes someone else’s place and must survive an ordeal. Those who succeed become Sleepers.",
      heading: "The first winter",
      body: "After their trial, new Sleepers await the winter solstice. Their next sleep will carry them into the Dream Realm, with no promise of return.",
    },
  },
  aspect: {
    kind: "concept",
    links: ["defaut", "sunny", "cassie"],
    icon: "Sparkles",
    fr: {
      name: "Aspect",
      tag: "Pouvoir",
      summary:
        "L’Aspect définit les aptitudes surnaturelles d’un individu. Son rang indique son potentiel. En progressant, son porteur découvre de nouvelles capacités liées à sa nature.",
      heading: "Le cas de Sunny",
      body: "L’Aspect de Sunny lui permet de commander à son ombre. Il apprend à en explorer les usages par lui-même, souvent en observant comment elle réagit à ce qui l’entoure.",
    },
    en: {
      name: "Aspect",
      tag: "Power",
      summary:
        "An Aspect shapes a person’s supernatural abilities. Its Rank indicates their potential. As the bearer advances, they discover new powers tied to the nature of their Aspect.",
      heading: "Sunny’s Aspect",
      body: "Sunny’s Aspect lets him command his shadow. He learns what it can do through his own experiments, often by watching how it reacts to its surroundings.",
    },
  },
  defaut: {
    kind: "concept",
    links: ["aspect", "sunny", "nephis"],
    icon: "Eclipse",
    fr: {
      name: "Défaut",
      tag: "Contrepartie",
      summary:
        "Tout pouvoir accordé par le Sortilège s’accompagne d’une contrainte personnelle. Un Défaut peut limiter un sens, imposer un comportement ou rendre douloureux l’usage d’un don.",
      heading: "La vérité de Sunny",
      body: "Une question directe oblige Sunny à répondre honnêtement. Avec le temps, il apprend à raconter des faits si invraisemblables que ses interlocuteurs les prennent pour des plaisanteries.",
    },
    en: {
      name: "Flaw",
      tag: "Cost",
      summary:
        "Every power the Spell grants carries a personal limitation. A Flaw may dull a sense, compel a particular behavior or make using a gift painful.",
      heading: "Sunny’s truth",
      body: "A direct question forces Sunny to answer truthfully. In time, he learns to tell stories so improbable that his listeners take the truth for a joke.",
    },
  },
  porte: {
    kind: "concept",
    links: ["fleche-cramoisie", "premier-cauchemar"],
    icon: "DoorOpen",
    fr: {
      name: "Porte",
      tag: "Passage",
      summary:
        "Dans le Royaume des Rêves, une Porte permet aux Dormeurs de rejoindre le monde éveillé et d’accomplir leur Éveil. Trouver un tel passage est leur premier objectif après le solstice.",
      heading: "Le retour",
      body: "Sur le Rivage, la difficulté commence avant même d’atteindre la Porte. Des générations de Dormeurs se sont retrouvées bloquées dans la Cité sombre, à portée de vue de la Flèche.",
    },
    en: {
      name: "Gateway",
      tag: "Passage",
      summary:
        "In the Dream Realm, a Gateway allows Sleepers to return to the waking world and complete their Awakening. Finding one is their first goal after the solstice.",
      heading: "The way home",
      body: "On the Shore, the trouble begins long before the Gateway. Generations of Sleepers have been stranded in the Dark City within sight of the Spire.",
    },
  },
  souvenir: {
    kind: "concept",
    links: ["sunny", "premier-cauchemar", "echo", "attribut"],
    icon: "Gem",
    fr: {
      name: "Souvenir",
      tag: "Objet",
      summary:
        "Un objet magique que son propriétaire peut invoquer et renvoyer dans son âme. Le Sortilège en accorde parfois après la mort d’une créature. Les descriptions de ces objets recèlent des indices sur le passé du Royaume des Rêves.",
      heading: "Les mots du Sortilège",
      body: "Pour Sunny, les quelques lignes qui accompagnent un Souvenir ont une valeur particulière. En les rapprochant des ruines qu’il traverse, il peut commencer à reconstituer l’histoire du Rivage.",
    },
    en: {
      name: "Memory",
      tag: "Item",
      summary:
        "A magical item its owner can summon and dismiss into their soul. The Spell sometimes grants one after the death of a Nightmare Creature. Its description may hold clues to the past of the Dream Realm.",
      heading: "The words of the Spell",
      body: "Sunny pays special attention to the few lines that accompany each Memory. By comparing them with the ruins he passes through, he can begin to piece together the history of the Shore.",
    },
  },
};
