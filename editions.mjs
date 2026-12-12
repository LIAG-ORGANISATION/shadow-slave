import {mkdirSync,writeFileSync as write,readFileSync as read} from "node:fs";
import {english} from "./english.mjs";
mkdirSync("docs/fr",{recursive:true});
const src=file=>read("sources/"+file,"utf8");
const out=(lang,file,data)=>write((lang==="fr"?"docs/fr/":"docs/")+file,data);

function switcher(lang,file) {
  const links=["en","fr"].map(code=>{
    const current=lang===code;
    const prefix=current?"":lang==="en"?"fr/":"../";
    const name=code==="en"?"English":"Français";
    return `<a lang="${code}" hreflang="${code}" aria-label="${name}" title="${name}" ${current?'aria-current="true"':""} href="${prefix+file}">${code.toUpperCase()}</a>`;
  });
  return `<div class="languages" role="group" aria-label="${lang==="en"?"Language":"Langue"}">${links.join('<i aria-hidden="true"></i>')}</div>`;
}

export function publish(file,html) {
  const gallery=file==="duo.html";
  const slot=gallery?'<div class="tools">':'<button id="search"';
  for(const lang of ["en","fr"]){
    const base=lang==="en"?"":"../";
    let page=lang==="en"?english(html).replace('lang="fr"','lang="en"').replaceAll("media/Credits","media/EN-Credits"):html
       .replaceAll('"media/', '"../media/').replace(/href="(style|tableaux).css"/g,'href="../$1.css"');
    if(file!=="vestiaire.html"){
      page=page.replace(slot,gallery?slot+switcher(lang,file):switcher(lang,file)+slot);
      const head=`<link rel="alternate" hreflang="en" href="${base+file}"><link rel="alternate" hreflang="fr" href="${base}fr/${file}">
<link rel="stylesheet" href="${base}runes.css"><script defer src="${base}languages.js"></script>`;
      page=page.replace("</head>",head+"</head>");
    }
    out(lang,file,page);
  }
}

export function resources(index){
  for(const lang of ["en","fr"]){
    const rows=index.map(e=>{
      const en={title:english(e.title),type:english(e.type),txt:english(e.txt)};
      return {...e,...(lang==="en"?en:{}),txt:en.txt+" "+en.title+" "+e.title+" "+e.txt};
    });
    out(lang,"index-recherche.js","const fiches="+JSON.stringify(rows));
    for(const file of ["navigation.js","tableaux.js"]){
      const code=src(file);
      out(lang,file,lang==="en"?english(code):code.replaceAll("media/","../media/").replace('${file}.html${interior','${file}.html?lang=fr${interior'));
    }
  }
  for(const file of ["duo.html","vestiaire.html"])publish(file,src(file));
  for(const file of ["ile","fleche","trone","labyrinthe","cite"]){
    const path="docs/media/"+file+".html";
    const content=read(path,"utf8");
    if(!content.includes('src="scene-language.js"')){
      write(path,content.replace("</head>",'<link rel="stylesheet" href="scene-runes.css"><script defer src="scene-language.js"></script></head>'));
    }
  }
}
