export const portraits = {
  Sunny: {
    tableau: "Sous la pluie",
    alt: [
      "Sunny en tunique noire, sur les récifs du Rivage",
      "Sunny dans les ruines, un masque à la main",
    ],
    title: "Un visage à cacher",
    chapter:
      "Sunny connaît les rues de la Cité sombre à une heure où les autres s’enferment. À la tombée de la nuit, les ruines redeviennent le territoire des créatures du Cauchemar. Il y a pourtant trouvé un refuge, loin des deux camps de la ville.",
    motif:
      "Le masque de Weaver lui offre un anonymat précieux. Il change aussi les règles de son Défaut. Tant qu’il le porte, Sunny ne peut dire que des mensonges.",
  },
  Nephis: {
    tableau: "La flamme blanche",
    alt: [
      "Nephis aux cheveux d’argent, une flamme blanche au creux de la main",
      "Nephis en armure d’argent devant les tours de la Cité sombre",
    ],
    title: "La voix de la colonie",
    chapter:
      "Les Dormeurs de la colonie extérieure vivent dans l’ombre du Château lumineux. Nephis choisit de chasser avec eux. À mesure que les groupes rentrent avec de quoi nourrir les plus faibles, sa parole prend du poids.",
    motif:
      "L’étoile sur son armure évoque son Vrai Nom, Changing Star. Pour ceux qui l’entourent, elle finit par incarner la possibilité de quitter le Rivage.",
  },
  Cassie: {
    tableau: "Avant la marée",
    alt: [
      "Cassie, les yeux bleus tournés vers le large, tenant un flacon",
      "Cassie aux cheveux blonds tressés, un bandeau de lin sur les yeux",
    ],
    title: "Les silences de Cassie",
    chapter:
      "À la Cité sombre, Cassie reste auprès de Nephis. Elle connaît certaines des épreuves qui attendent ses amis, mais les images qu’elle a reçues lui laissent peu de certitudes sur la manière de les protéger.",
    motif:
      "Le bandeau appartient à cette interprétation de son portrait. Cassie a perdu la vue dès son Premier Cauchemar. Ses visions, elles, ne lui obéissent pas.",
  },
  Effie: {
    tableau: "Retour de chasse",
    alt: ["Effie sourit sous les arches au couchant, sa tresse brune sur une épaule."],
  },
  Kai: {
    tableau: "Au-dessus des toits",
    alt: ["Kai en armure rouge survole la Cité sombre au clair de lune."],
  },
};
export const hasPortrait = (name) => Object.hasOwn(portraits, name);
export function profile(e, { I, details, card, find, save, page, slug }) {
  const c = portraits[e.name],
    key = slug(e.name);
  const single = c.alt.length === 1;
  const header = `<div class="cast-head"><a class="back" href="index.html#archives">${I.ArrowLeft} Les archives</a>
  <div class="cast-list" role="navigation" aria-label="Personnages du Rivage">${Object.keys(
    portraits,
  )
    .map(
      (name) =>
        `<a data-cast="${slug(name)}" href="${page(name)}${single ? "#volume-2" : ""}" ${e.name === name ? 'aria-current="page"' : ""}>${name}</a>`,
    )
    .join("")}</div></div>`;
  const related = `<h2 class="related">Fiches liées</h2><div class="grid">${e.links.map((n) => card(find(n))).join("")}</div>`;
  if(single) {
    const link = "duo.html?de=" + key + "#volume-2";
    return `<article class="wrap city-profile">
    ${header}
    <div class="folio">
      <a class="art-stack city-portrait" href="${link}" aria-label="Voir le tableau animé de ${e.name}">
        <img src="media/tableau-${e.name}.webp" alt="${c.alt[0]}">
        <span class="lens">${I.Play} Tableau animé · 7 s</span>
      </a>
      <div class="dossier">
        <small>${I[e.icon]} ${key === "kai" ? "Dormeur" : "Dormeuse"} · Volume II · La Cité sombre</small>
        <div class="title"><h1>${e.name}</h1>${save(e)}</div>
        <p class="epithet">${e.tag}</p>
        <p>${e.text}</p><h2>${details[e.name][0]}</h2><p>${details[e.name][1]}</p>
        <div class="cast-links"><a href="${link}">${I.Play}${c.tableau}</a>
        <a href="cite-sombre.html?visite=cite">${I.MapPin}Visiter la Cité sombre</a></div>
      </div>
    </div>
    ${related}
    </article>`;
  }
  return `<article class="wrap character" data-volume="1">
  ${header}
  <div class="folio">
   <div class="art-stack"><button id="enlarge" aria-label="Agrandir le portrait de ${e.name}"><span class="diptych art-${key}" role="img" aria-label="${c.alt[0]}" data-first="${c.alt[0]}" data-second="${c.alt[1]}"></span><span class="lens">${I.Search} Agrandir</span></button></div>
   <div class="dossier">
   <small>${I[e.icon]} ${key === "sunny" ? "Dormeur" : "Dormeuse"} · Le Rivage oublié</small>
   <div class="title"><h1>${e.name}</h1>${save(e)}</div>
   <p class="epithet">${e.tag}</p>
   <div class="eras" role="group" aria-label="Période du portrait">
    <button data-era="1" aria-pressed="true"><span>Volume I</span>Le Labyrinthe</button>
    <button data-era="2" aria-pressed="false"><span>Volume II</span>La Cité sombre</button>
   </div>
   <div aria-live="polite">
   <div data-reading="1"><p>${e.text}</p><h2>${details[e.name][0]}</h2><p>${details[e.name][1]}</p></div>
   <div data-reading="2" hidden><p>${c.chapter}</p><h2>${c.title}</h2><p>${c.motif}</p></div>
   </div>
   <div class="cast-links"><a href="duo.html?de=${key}">${I.Play}Tableau animé</a><a id="location" href="labyrinthe-de-corail.html?visite=labyrinthe">${I.MapPin}<span>Visiter le Labyrinthe</span></a>
   <button id="pair">${I.BookOpen}Comparer les volumes</button></div>
   </div>
  </div>
  <a class="tableau-link" href="duo.html?de=${key}"><img loading="lazy" src="media/tableau-${e.name}.webp" alt=""><span>${I.Play}${c.tableau}<em>Tableau animé · 7 s</em></span></a>
  ${related}
  <dialog id="art-modal" aria-label="Portraits de ${e.name}"><div class="art-bar"><span>${e.name}</span><button id="swap"></button><button data-close aria-label="Fermer les portraits">${I.X}</button></div><div class="art-wide art-${key}" role="img"></div></dialog>
 </article>`;
}
