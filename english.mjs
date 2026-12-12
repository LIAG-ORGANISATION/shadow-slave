import {places,people,terms,details} from './contenu.mjs';

// Each entry pairs a French identifier with a name, summary, heading and lore in English.
const entries = {
 "Cité sombre": ["Dark City",
 "Above the coral, the walls of a dead city offer shelter from the tide. Some Sleepers live in Gunlaug’s castle. The rest make do in the outer settlement, where the price of a place behind the castle walls is paid in soul shards.",
 "The outer settlement",
 "Each morning, the people of the ruins set out to hunt. They have until dusk to find enough food for their companions and get home before the streets become too dangerous."],
 "Flèche cramoisie": ["Crimson Spire",
 "Travelers can see the red tower from miles away. Inside lies the one thing the Sleepers have sought for years, a Gateway that can take them home. Between them and the tower stretches the Labyrinth.",
 "A landmark on the horizon",
 "The Spire helps travelers keep their bearings, but the coral walls often hide it from view. Climbing to high ground gives them a chance to check their course."],
 "Arbre dévoreur": ["Soul Devourer",
 "An island above the reach of the tide. Fruit enough for everyone. Three exhausted Sleepers have every reason to stay. Only when Sunny tries to recall how they got here does he begin to understand the price of that hospitality.",
 "The lure of the fruit",
 "The golden fruit takes the edge off their hunger. With each meal, the three travelers forget a little more of what brought them here. Sunny’s shadow has eaten nothing. Its strange behavior finally catches his attention."],
 "Labyrinthe de corail": ["Coral Labyrinth",
 "At dawn, the retreating sea reveals passages of scarlet coral. From the ground, there is no way to tell which fork leads to safety. Sunny has a scout that can slip between the reefs. His own shadow.",
 "A second pair of eyes",
 "Sending his shadow ahead lets Sunny follow two paths at once. He can scout a dangerous passage while his companions wait under cover."],
 "Colosse déchu": ["Fallen Colossus",
 "Colossal statues mark the Shore. Even in ruins, they bear witness to the people who lived here before the sea took their land. At dusk, a single piece of stone tall enough to rise above the tide can save a life.",
 "Shelter among the ruins",
 "Cassie and Nephis take refuge on a giant statue. When Sunny joins them, he must decide whether to trust them. Traveling alone on the Shore has already nearly cost him his life."],
 "Mer obscure": ["Dark Sea",
 "At sunset, black water rises over the reefs. Vast creatures swim above the paths the travelers walked by day. From his first night on the Shore, Sunny learns to keep an eye out for high ground.",
 "A race against dusk",
 "At dawn, the sea retreats and leaves a maze that travelers can cross on foot. Even the shortest route can prove fatal if the last stretch offers no way above the water."],
 "Périphérie": ["Outskirts",
 "Sunny grew up on the edge of the Northern Quadrant’s great city, far from the comforts of the residential districts. On the day he reports to the police, he spends his last savings on a cup of real coffee.",
 "The price of coffee",
 "Sunny indulges himself because he expects today to be his last. The first sip is so bitter that he wonders what the rich could possibly see in it."],
 "Académie des Éveillés": ["Awakened Academy",
 "Between their First Nightmare and the solstice, Sleepers have a few weeks to prepare. Sunny chooses Teacher Julius’s survival class. Soon he will need to read ruins and recognize what is safe to eat.",
 "An almost empty classroom",
 "Most Sleepers devote their brief respite to physical training. By choosing survival, Sunny gets a teacher almost to himself and a new way to read the landscape."],
 "Centre-ville": ["City Center",
 "Life goes on in the fortified cities despite the threat of Nightmare Gates. The public follows the careers of the Awakened as closely as those of celebrities. Kai already knows fame through music.",
 "How the other half lives",
 "Transport, education and safety are easier to come by here than in the neighborhoods where Sunny grew up. Those differences in wealth follow students into the Academy."],
 "Ashen Barrow": ["Ashen Barrow",
 "A scarlet tree grows on a mound of ash in the middle of the black sea. Sunny, Nephis and Cassie find something more precious than food here. For the first time in days, they can sleep without fear of the tide.",
 "Above the tide",
 "On the Shore, the measure of a good shelter is the height of the last tide. Here the waves stop at the foot of the tree. From its crown, the channels of the Labyrinth lie in plain sight. Choosing the next leg of the journey should be easy, if only they wanted to leave."],
 "Château lumineux": ["Bright Castle",
 "Gunlaug’s castle commands the ruins from the highest point in the Dark City. Every evening, Sleepers hurry back to its gates before nightfall. Those who cannot afford a place inside must fend for themselves.",
 "The throne room",
 "At the heart of the fortress, Gunlaug receives visitors in golden armor. Much of his authority rests on one very practical privilege. He decides who gets to spend the night behind the walls."],
 Sunny: ["Sunny",
 "An orphan from the outskirts, Sunny prefers to let others underestimate him. His shadow can scout ahead and share what it sees. His Flaw makes it impossible for him to lie, so he has turned telling the truth into an art of deception.",
 "A shadow for a scout",
 "Sunny sends his shadow around blind corners in the Labyrinth. Wrapped around his body, it can also strengthen his muscles. He must constantly choose between seeing farther and being stronger."],
 Nephis: ["Nephis",
 "The heir to the Immortal Flame clan speaks little. Her white flames can heal wounds, but every use causes her terrible pain. On the Shore, she moves with a determination Sunny struggles to understand.",
 "The cost of fire",
 "Sunny soon notices how well Nephis bears pain. Behind her composure, it can be hard to tell what a simple act of healing has cost her."],
 Cassie: ["Cassie",
 "Cassia lost her sight when she received her Aspect. Yet she senses things her companions cannot see. Her visions come in fragments, and sometimes their meaning becomes clear too late.",
 "Reading the future",
 "A glimpse of the future may reveal danger without telling Cassie where or when it will strike. On the Shore, she has to decide which warnings to share and how to interpret them."],
 Kai: ["Kai",
 "A popular singer in the waking world, Kai can fly in the Dream Realm. He can also tell when someone is lying, which makes conversations with Sunny particularly bewildering.",
 "The city from above",
 "In a city cut apart by walls and collapsed streets, flight gives Kai a rare advantage. He can scout a route from above without entering the passages where other Sleepers get trapped."],
 Effie: ["Effie",
 "A huntress from the outer settlement, Effie knows the ruins of the Dark City better than almost any other Sleeper. Her prodigious strength comes with an appetite that makes every meal a challenge.",
 "The hunt",
 "When supplies run low, Effie can take on creatures that would send a whole party of Sleepers running. But her own hunger soon drives her back out to hunt."],
 "Premier Cauchemar": ["First Nightmare",
 "The first sign of the Spell is an irresistible urge to sleep. Once asleep, the candidate takes someone else’s place and must survive an ordeal. Those who succeed become Sleepers.",
 "The first winter",
 "After their trial, new Sleepers await the winter solstice. Their next sleep will carry them into the Dream Realm, with no promise of return."],
 Aspect: ["Aspect",
 "An Aspect shapes a person’s supernatural abilities. Its Rank indicates their potential. As the bearer advances, they discover new powers tied to the nature of their Aspect.",
 "Sunny’s Aspect",
 "Sunny’s Aspect lets him command his shadow. He learns what it can do through his own experiments, often by watching how it reacts to its surroundings."],
 "Défaut": ["Flaw",
 "Every power the Spell grants carries a personal limitation. A Flaw may dull a sense, compel a particular behavior or make using a gift painful.",
 "Sunny’s truth",
 "A direct question forces Sunny to answer truthfully. In time, he learns to tell stories so improbable that his listeners take the truth for a joke."],
 Porte: ["Gateway",
 "In the Dream Realm, a Gateway allows Sleepers to return to the waking world and complete their Awakening. Finding one is their first goal after the solstice.",
 "The way home",
 "On the Shore, the trouble begins long before the Gateway. Generations of Sleepers have been stranded in the Dark City within sight of the Spire."],
 Souvenir: ["Memory",
 "A magical item its owner can summon and dismiss into their soul. The Spell sometimes grants one after the death of a Nightmare Creature. Its description may hold clues to the past of the Dream Realm.",
 "The words of the Spell",
 "Sunny pays special attention to the few lines that accompany each Memory. By comparing them with the ruins he passes through, he can begin to piece together the history of the Shore."]
};
export const words=new Map();
for(const row of [...places,...people,...terms]){
 const name=row[0];
 const fr=[name,row.length===3?row[2]:row[5],...details[name]];
 entries[name].forEach((value,i)=>words.set(fr[i],value));
}
import {portraits} from './portraits.mjs';
const portraitsEn={
 Sunny:["In the Rain","Sunny in a black tunic among the reefs","Sunny holding a mask in the ruins","A face to hide","Sunny knows the streets of the Dark City at an hour when others lock their doors. At dusk, the ruins belong to the Nightmare Creatures once more. Yet he has found a refuge there, far from both factions.","Weaver’s Mask keeps his identity secret. It also reverses his Flaw. As long as he wears it, Sunny can only tell lies."],
 Nephis:["White Flame","Silver-haired Nephis holding a white flame","Nephis in silver armor before the towers of the Dark City","A voice for the settlement","The Sleepers of the outer settlement live in the shadow of the Bright Castle. Nephis chooses to hunt alongside them. As the hunting parties bring back enough to feed those too weak to join them, people begin to listen to her.","The star on her armor calls to mind her True Name, Changing Star. For the people around her, she comes to embody the hope of leaving the Shore."],
 Cassie:["Before the Tide","Cassie holding a flask, her blue eyes turned to the sea","Cassie with braided blonde hair and a linen blindfold","Cassie’s silences","In the Dark City, Cassie stays close to Nephis. She has seen some of the trials that await her friends, yet her visions offer little certainty about how to protect them.","The blindfold is an artistic choice in this portrait. Cassie lost her sight in her First Nightmare. Her visions come unbidden."],
 Effie:["Home from the Hunt","Effie smiles under the arches at sunset, her brown braid over one shoulder."],
 Kai:["Above the Rooftops","Kai in red armor above the moonlit Dark City."]
};
for(const [id,p] of Object.entries(portraits)){
 [p.tableau,...p.alt,p.title,p.chapter,p.motif].filter(Boolean).forEach((value,i)=>words.set(value,portraitsEn[id][i]));
}
const ui=`Royaume des Rêves|Dream Realm
Monde éveillé|Waking World
Le Rivage oublié|Forgotten Shore
Quadrant Nord|Northern Quadrant
Épreuve|Trial
Pouvoir|Power
Contrepartie|Cost
Objet|Item
Encyclopédie indépendante du roman Shadow Slave de Guiltythree. Atlas, personnages et lieux du Rivage oublié.|An independent guide to Guiltythree’s Shadow Slave. Explore the atlas, characters and places of the Forgotten Shore.
Encyclopédie|Encyclopedia
Favoris|Favorites
Mes favoris|My Favorites
Rechercher…|Search…
Rechercher une fiche|Search the archives
Lieu, personnage, notion…|Place, character, concept…
Recherche|Search
Rechercher|Search
Fermer|Close
Projet de fans non officiel · Shadow Slave de Guiltythree|An unofficial fan project · Shadow Slave by Guiltythree
Crédits|Credits
Les archives|Archives
Tout|All
Lieux|Places
Lieu|Place
Personnages|Characters
Personnage|Character
Notions|Concepts
Notion|Concept
Fiches liées|Related Entries
Situer sur la carte|Find on the map
Aucun favori dans cette sélection.|No favorites in this category.
Parcourir les archives|Browse the archives
Favori ·|Favorite ·
Ajouter aux favoris|Add to favorites
Retirer des favoris|Remove from favorites
Ajouté aux favoris|Added to favorites
Retiré des favoris|Removed from favorites
Stockage local indisponible|Local storage is unavailable
Aucune fiche trouvée.|No entries found.
À la une|Featured places
Au cœur de la mer noire, un arbre écarlate veille sur une île de cendres. Un refuge pour trois Dormeurs épuisés.|A scarlet tree stands watch over an island of ash in the black sea. Three weary Sleepers find shelter beneath its branches.
Au sommet de la Cité sombre, derrière des murs que la marée ne peut atteindre, Gunlaug règne sur les Dormeurs.|High above the Dark City, behind walls beyond the reach of the tide, Gunlaug rules over the Sleepers.
Depuis les remparts du Château lumineux, suis la grande avenue jusqu’à la porte. Au-delà des murs, le corail attend la marée.|Follow the avenue from the ramparts of the Bright Castle to the city gate. Beyond the walls, the coral awaits the tide.
Sa silhouette découpe l’horizon bien au-delà des murs de la ville. Pour les Dormeurs, elle incarne l’espoir du retour.|Its silhouette cuts into the horizon far beyond the walls. For the Sleepers, the Spire holds the promise of a way home.
Lieu précédent|Previous place
Lieu suivant|Next place
Lire la fiche|Read entry
Voir l’atlas|View atlas
Explorer en 3D|Explore in 3D
Explorer l’intérieur de la Flèche|Explore the Spire’s interior
Cartographie interprétative · Positions approximatives|Artist’s map · Locations are approximate
Dormeuse|Sleeper
Dormeur|Sleeper
Agrandir le portrait de|Enlarge portrait of
Agrandir|Enlarge
Le Labyrinthe|The Labyrinth
La Cité sombre|The Dark City
Visiter le Labyrinthe|Visit the Labyrinth
Visiter la Cité sombre|Visit the Dark City
Période du portrait|Portrait period
Personnages du Rivage|Characters of the Shore
Comparer les volumes|Compare volumes
Portrait seul|Single portrait
Portraits de|Portraits of
Fermer les portraits|Close portraits
Voir le tableau animé de|View animated artwork of
Tableau animé|Living portrait
Tableaux du Rivage oublié|Portraits of the Forgotten Shore
Portraits du Rivage oublié|Portraits of the Forgotten Shore
La fiche|Profile
Lecture|Play
Retour|Back
Voir le tableau en entier|Show full artwork
Autres tableaux|Other portraits
Tableau précédent|Previous portrait
Changer de tableau|Next portrait
Rétablir les commandes|Show controls
Voir le tableau de|View portrait of
Sunny sous la pluie devant les arches de la Cité sombre au clair de lune.|Sunny in the rain before the moonlit arches of the Dark City.
Nephis tient une flamme blanche dans sa main. Le soleil perce les nuages derrière les ruines.|Nephis holds a white flame. Sunlight breaks through the clouds behind the ruins.
Cassie, les yeux couverts d’un bandeau bleu, écoute la mer devant les arches noyées dans la brume.|Cassie wears a blue blindfold and listens to the sea as mist swallows the arches.
Effie sourit au soleil couchant, sa cape blanche au vent, devant les ruines de la Cité sombre.|Effie smiles at sunset, her white cloak billowing before the ruins of the Dark City.
Kai, les cheveux auburn et les yeux verts, survole les tours qui émergent des nuages au clair de lune.|Auburn-haired, green-eyed Kai flies above towers that rise through the moonlit clouds.
Exploration de l’île|Explore the island
L’arbre|The tree
La mer|The sea
Fermer la scène|Close scene
Concept art du grand arbre écarlate sur son île|Concept art of the great scarlet tree on its island
La Flèche cramoisie au bout du Labyrinthe|The Crimson Spire at the far end of the Labyrinth
Le dédale|The maze
La cité|The city
La bifurcation à marée basse, entre les parois de corail rouge|A fork between walls of red coral at low tide
La Flèche|The Spire
Salle du trône|Throne Room
Concept art de la salle du trône|Concept art of the throne room
L’île|The island
Carte du Rivage oublié. La Cité sombre se trouve au nord du Labyrinthe, à l’ouest de la Flèche cramoisie.|Map of the Forgotten Shore. The Dark City lies north of the Labyrinth, west of the Crimson Spire.
Le trône|The throne
en trois dimensions|in 3D
Escalier de la Flèche cramoisie|Staircase of the Crimson Spire
Vue fixe|Still image
La visite en 3D demande un navigateur avec WebGL 2.|The 3D tour requires a browser with WebGL 2.
Carte|Map
La Porte|The Gateway
Veine de cristal entre les contreforts|A vein of crystal between the buttresses
Marches inondées devant l’entrée de la Flèche|Flooded steps at the entrance to the Spire
Le Rivage oublié vu depuis le sommet|The Forgotten Shore seen from the summit
Escalier au pied de la veine cramoisie|Stairs at the foot of the crimson vein
L’abîme vu depuis la corniche|The abyss seen from the ledge
Un rayon d’or jaillit du socle de la Porte|A golden ray rises from the base of the Gateway
Encyclopédie de fans indépendante, inspirée du roman|An independent fan encyclopedia inspired by the novel
de Guiltythree. Les résumés couvrent les premiers arcs, jusqu’au Rivage oublié inclus. Les cartes et illustrations générées par IA proposent une interprétation libre des lieux et des personnages.|by Guiltythree. These entries cover the early arcs through the Forgotten Shore. The AI-generated maps and illustrations offer artistic interpretations of its places and characters.
Les six portraits du Labyrinthe et de la Cité sombre sont des interprétations créées avec OpenAI ImageGen. Les costumes et les accessoires comportent des choix artistiques. Les tableaux de Sunny, Nephis, Cassie, Effie et Kai dans la Cité sombre ont été créés avec OpenAI ImageGen. Les portraits du site ont servi de références pour Sunny et Nephis. Les apparences de Cassie, Effie et Kai s’inspirent de planches de dessins fournies par le lecteur. Les effets de pluie, de brume, de lumière et de reflets sur la mer sont animés par calcul. Ces scènes sont des interprétations libres.|The six portraits of the Labyrinth and Dark City and the five panoramic paintings were created with OpenAI ImageGen. The paintings of Sunny and Nephis draw on the portraits in this guide. Reference sheets supplied by the reader inspired the designs of Cassie, Effie and Kai. Code animates the rain, mist, lighting and reflections on the sea. Costumes, accessories and scenes reflect artistic choices.
Les favoris restent dans ce navigateur. Ce site ne demande aucun compte.|Favorites stay in this browser. The guide requires no account.
Labyrinthe en 3D|Labyrinth in 3D
en 3D|in 3D`;
for(const row of ui.split('\n')){const [key,value]=row.split('|');words.set(key,value)}
const pattern=new RegExp([...words.keys()].sort((a,b)=>b.length-a.length).map(s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|'),'gu');
export const english = s =>s.replace(pattern,key=>words.get(key));
