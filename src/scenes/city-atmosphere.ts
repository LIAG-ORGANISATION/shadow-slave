// Shader fragments for the standalone Dark City export (Three.js r187).
// The panorama is projected on relief. Use world directions for the light,
// and a common plane through the base of the Spire for the drifting fog.
export const cityAtmosphere = {
  sunlight: `
vec3 sunThroughClouds(vec3 d) {
  vec3 axis=normalize(vec3(-.263,.08,-1.));
  float r=length(d-axis);
  float aa=max(.0006,fwidth(r));
  if(r>.32) return vec3(1.,.51,.19)*(.21*exp(-r*5.)*(1.-night));
  float core=1.-smoothstep(.013-aa,.013+aa,r);
  float veil=textureLod(stone,d.xy*vec2(.65,3.8)+vec2(time*.0014,.27),2.7).a;
  float transmission=mix(.14,1.,smoothstep(.11,.87,veil));
  vec3 day=vec3(1.,.51,.19)*(core*3.1*transmission
     +(.17+.85*transmission)*exp(-r*22.)+.21*exp(-r*5.));
  vec3 moon=vec3(.62,.85,1.3)*(core*.82+.32*exp(-r*21.));
  return mix(day,moon,night);
}`,
  mist: `
vec3 valleyMist(vec3 colour,vec3 p) {
  vec3 ray=p-cameraPosition;
  // Intersect a fixed vertical plane. The signal stays continuous at the
  // boundaries between sea, coral and the projected mountain mesh.
  vec2 normal=vec2(.31,-.951);
  float along=dot(ray.xz,normal);
  float span=dot(vec2(37.,-167.)-cameraPosition.xz,normal)+746.;
  vec3 anchor=cameraPosition+ray*(span/max(1.,along));
  if(abs(anchor.y-3.)>106. || along<.48*span) return colour;
  vec2 uv=vec2(dot(anchor.xz,vec2(.951,.31)),anchor.y);
  float billows=textureLod(stone,uv*vec2(.0013,.0051)+vec2(time*.0013,.43),2.65).a;
  float wisps=textureLod(stone,uv*vec2(.0022,.011)+vec2(time*.0023,.31)+billows*.035,3.55).r;
  float eddy=sin(uv.x*.019+billows*2.+time*.019);
  float height=(anchor.y-3.-29.*(billows-.5)-11.*(wisps-.5)-7.*eddy)*.037;
  float density=exp(-height*height)*(.21+.63*billows+.25*(wisps-.5)+.12*eddy);
  float gold=smoothstep(-.13,.53,-normalize(ray).x+.25);
  vec3 tint=mix(vec3(.188,.197,.229),vec3(.64,.321,.155),gold);
  tint=mix(tint,vec3(.026,.053,.108),night);
  return mix(colour,tint,clamp(density,0.,.9)*smoothstep(.48,.93,along/span));
}`,
  reef: `
  // The baked green channel encodes open ridges and narrow occluded gullies.
  // Reserve saturated red for exposed crowns and let basalt show through.
  float ridge=smoothstep(.22,.91,r.y);
  float gilding=smoothstep(.53,.98,r.y)*smoothstep(.4,.96,grain.r);
  vec3 ash=vec3(.035,.033,.043)*(.28+basalt.r);
  vec3 coral=mix(vec3(.078,.006,.013),vec3(.285,.023,.021),ridge*ridge);
  float cover=red*smoothstep(.17,.68,basalt.r*.52+grain.r*.48);
  vec3 colour=mix(ash,coral,cover)*(.24+.87*grain.r)*(.26+ridge*.87);
  colour+=vec3(.22,.101,.047)*gilding*gilding*crest;`,
  reefAir: `
  // Let low fog collect in the channels without flattening the crests.
  float basin=(1.-smoothstep(-17.,-3.,P.y+5.*(field-.5)));
  float warmth=pow(max(0.,dot(normalize(P-cameraPosition),sun)),14.);
  vec3 haze=mix(vec3(.128,.133,.16)+vec3(.493,.196,.059)*warmth,vec3(.012,.036,.08),night);
  float sheets=texture2D(stone,P.xz*.0029+vec2(time*.0011,.36)).a;
  float vapor=.022+.36*k+(.045+.29*sheets)*basin;
  colour=valleyMist(mix(colour,haze,vapor),P);`,
};
