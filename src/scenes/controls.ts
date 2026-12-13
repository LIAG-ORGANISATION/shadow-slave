// Loaded only inside the five compiled Three.js documents.
(() => {
  const fr = new URLSearchParams(location.search).get("lang") === "fr";
  document.documentElement.lang = fr ? "fr" : "en";
  const translations: Record<string, string> = {
    "LE RIVAGE OUBLIÉ": "FORGOTTEN SHORE",
    "Cité sombre": "Dark City",
    Remparts: "Ramparts",
    Toits: "Roofs",
    Porte: "Gate",
    Nuit: "Night",
    Jour: "Day",
    Animer: "Play",
    Fluide: "Smooth",
    "Au sommet des remparts…": "Climbing the ramparts…",
    Cadrages: "Views",
    "Qualité du rendu": "Render quality",
    "Flèche cramoisie": "Crimson Spire",
    Approche: "Approach",
    "Au pied": "Base",
    Entrée: "Entrance",
    Sommet: "Summit",
    Escalier: "Stairs",
    Abîme: "Abyss",
    "Franchir le seuil": "Step inside",
    "Au pied de la Flèche…": "At the foot of the Spire…",
    "Masquer les commandes": "Hide controls",
    "Afficher les commandes": "Show controls",
    Marée: "Tide",
    Rivage: "Shore",
    Racines: "Roots",
    Canopée: "Canopy",
    "Chargement de l’île…": "Loading the island…",
    "Labyrinthe de corail": "Coral Labyrinth",
    Bifurcation: "Fork",
    Hauteurs: "Heights",
    Submersion: "Flood",
    "Revenir au jour à marée basse": "Day at low tide",
    "Passer à la nuit à marée haute": "Night at high tide",
    "À l’entrée du Labyrinthe…": "Entering the Labyrinth…",
    "LA SALLE DU TRÔNE": "THRONE ROOM",
    "Château lumineux": "Bright Castle",
    Marches: "Steps",
    Nef: "Nave",
    Trône: "Throne",
    Galerie: "Gallery",
    "Ouverture de la salle…": "Entering the hall…",
  };

  const ui = document.querySelector("main");
  if (!ui) return;
  if (parent !== window) {
    function notify() {
      if (!document.querySelector(".ready nav")) return;
      observer.disconnect();
      parent.postMessage({ sceneReady: true }, location.origin);
    }
    const observer = new MutationObserver(notify);
    observer.observe(document.documentElement, {
      subtree: true,
      attributes: true,
      attributeFilter: ["class"],
    });
    notify();
    window.addEventListener("message", (e) => {
      if (
        e.origin === location.origin &&
        e.source === parent &&
        typeof e.data?.immersive === "boolean"
      ) {
        ui.hidden = e.data.immersive;
      }
    });
    window.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && ui.hidden) {
        event.preventDefault();
        parent.postMessage({ restoreInterface: true }, location.origin);
      }
    });
  }
  if (fr) {
    const area = ui.querySelector("small");
    if (area?.textContent?.trim() === "FORGOTTEN SHORE")
      area.textContent = "LE RIVAGE OUBLIÉ";
    return;
  }
  if (ui.querySelector("#cross")) translations.Porte = "Gateway";
  function translate(el: Element) {
    for (const name of ["title", "aria-label"]) {
      const value = translations[el.getAttribute(name) ?? ""];
      if (value) el.setAttribute(name, value);
    }
    for (const node of el.childNodes) {
      if (!(node instanceof Text)) continue;
      const key = node.data.trim();
      const value = translations[key];
      if (value) node.data = value;
      else if (key.includes("WebGL 2"))
        node.data =
          "This scene requires WebGL 2. Check hardware acceleration in your browser.";
    }
  }
  ui.querySelectorAll("*").forEach(translate);
  document.title = ui.querySelector("h1")?.textContent + " · Shadow Slave";
  new MutationObserver((list) => {
    for (const { target } of list)
      if (target instanceof Element) translate(target);
  }).observe(ui, {
    subtree: true,
    childList: true,
    attributes: true,
    attributeFilter: ["aria-label", "title"],
  });
})();
