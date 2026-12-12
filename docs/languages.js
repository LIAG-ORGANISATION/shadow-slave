(() => {
  const group=document.querySelector(".languages");
  if(!group)return;
  const links=Array.from(group.querySelectorAll("a"));
  const lang=document.documentElement.lang;
  const current=group.querySelector("[aria-current]");
  const preference="rivage-language";
  function updateLinks(){
    for(const link of links){
      const target=new URL(link.href);
      target.search=location.search;
      target.hash=location.hash;
      link.href=target.href;
    }
  }
  updateLinks();
  addEventListener("hashchange",updateLinks);
  addEventListener("pageshow",updateLinks);
  group.addEventListener("focusin",updateLinks);
  group.addEventListener("pointerdown",updateLinks);
  group.addEventListener("click",event=>{
    const link=event.target.closest("a");
    if(!link)return;
    updateLinks();
    if(link===current)event.preventDefault();
    try { localStorage.setItem(preference,link.lang) } catch {}
  });
  // Only restore a previous choice on a new visit to the home page.
  try{
    if(lang==="en"&&current.pathname.endsWith("/index.html")&&!location.search&&!location.hash&&
       localStorage.getItem(preference)==="fr"&&!document.referrer.startsWith(location.origin+"/")){
      location.replace(links[1].href);
    }
  }catch{}
})();
