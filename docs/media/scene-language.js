(() => {
 const fr=new URLSearchParams(location.search).get("lang")==="fr";
 document.documentElement.lang=fr?"fr":"en";
 const translations={
 "LE RIVAGE OUBLIÉ":"FORGOTTEN SHORE","Cité sombre":"Dark City","Remparts":"Ramparts","Toits":"Roofs","Porte":"Gate",
 "Nuit":"Night","Jour":"Day","Animer":"Play","Fluide":"Smooth","Au sommet des remparts…":"Climbing the ramparts…",
 "Cadrages":"Views","Qualité du rendu":"Render quality","Flèche cramoisie":"Crimson Spire","Approche":"Approach","Au pied":"Base","Entrée":"Entrance","Sommet":"Summit","Escalier":"Stairs","Abîme":"Abyss","Franchir le seuil":"Step inside","Au pied de la Flèche…":"At the foot of the Spire…",
 "Masquer les commandes":"Hide controls","Afficher les commandes":"Show controls","Marée":"Tide","Rivage":"Shore","Racines":"Roots","Canopée":"Canopy","Chargement de l’île…":"Loading the island…",
 "Labyrinthe de corail":"Coral Labyrinth","Bifurcation":"Fork","Hauteurs":"Heights","Submersion":"Flood","À l’entrée du Labyrinthe…":"Entering the Labyrinth…",
 "LA SALLE DU TRÔNE":"THRONE ROOM","Château lumineux":"Bright Castle","Marches":"Steps","Nef":"Nave","Trône":"Throne","Galerie":"Gallery","Ouverture de la salle…":"Entering the hall…",
 };
 if(fr){
   if(document.querySelector('small')?.textContent.trim()==="FORGOTTEN SHORE")document.querySelector('small').textContent="LE RIVAGE OUBLIÉ";
   return;
 }
 if(document.querySelector('#cross')) translations.Porte="Gateway";
 function translate(el){
   for(const name of ["title","aria-label"]){
     const key=el.getAttribute(name);
     if(Object.hasOwn(translations,key))el.setAttribute(name,translations[key]);
   }
   for(const n of el.childNodes){
     if(n.nodeType!==3)continue;
     const key=n.data.trim();
     if(Object.hasOwn(translations,key))n.data=translations[key];
     else if(key.includes("WebGL 2"))n.data="This scene requires WebGL 2. Check hardware acceleration in your browser.";
   }
 }
 const ui=document.querySelector("main");
 ui.querySelectorAll("*").forEach(translate);
 document.title=ui.querySelector("h1").textContent+" · Shadow Slave";
 new MutationObserver(list=>{
   for(const {target} of list) translate(target.nodeType===3?target.parentElement:target);
 }).observe(ui,{subtree:true,childList:true,attributes:true,attributeFilter:["aria-label","title"]});
})();
