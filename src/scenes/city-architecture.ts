// Three.js r187. Red vertex channel is the baked sky visibility.
// The stone textures are linear data. All coordinates are in metres.
export const masonry = `
 #if defined(Stone) || defined(Pale) || defined(Wall) || defined(Floor)
  vec2 scale=vec2(.082,.081);
  #ifdef Floor
   scale=vec2(.067,.093);
  #endif
  vec4 slab=texture2D(ashlar,coord*scale);
  vec4 run=texture2D(stone,coord*vec2(.054,.012)+.034*rock.gb);
  float weather=smoothstep(.22,.85,run.a*.72+rock.a*.28);
  base*=mix(vec3(.51,.55,.59),vec3(1.16,1.075,.971),weather);
  base*=(.19+1.24*slab.r)*(.46+.62*slab.a);
  slope=slope*.61+(slab.gb-.495)*.78;
  shine*=.26+.75*slab.a;
  #ifdef Floor
   float wet=smoothstep(.48,.78,run.a*.56+.44*rock.a)*slab.a;
   base*=.79-.28*wet;
   slope*=.34;
   shine=.028+.37*wet;
   float border=abs(abs(P.x)-6.4);
   float trim=1.-smoothstep(.059,.12+fwidth(P.x),abs(border-.36));
   base=mix(base,vec3(.27,.19,.096)*slab.r,trim*slab.a);
  #endif
 #endif
 #ifdef Onyx
  base*=vec3(.18,.24,.31);
  shine=.042;
  emit=vec3(.25,.048,.009)*smoothstep(.58,.98,patina.y)*night*(.45+.4*wear);
 #endif
`;

export const slate = `
 #ifdef Roof
  // Upright tile seams fade into the mip chain on the far roofs.
  vec2 pitch=vec2(an.x>an.z?P.z:P.x,P.y)*vec2(1.82,2.4);
  vec2 footprint=fwidth(pitch);
  pitch.x+=.5*mod(floor(pitch.y),2.);
  vec2 c=fract(pitch);
  float fadeTiles=1.-smoothstep(.23,1.26,max(footprint.x,footprint.y));
  float slates=mix(.53,1.14,hash(floor(pitch)));
  float seam=smoothstep(.015,.096,min(c.x,1.-c.x))*smoothstep(.0,.18,c.y);
  base*=vec3(.68,.81,1.02)*mix(.79,slates*(.44+.59*seam),fadeTiles);
  shine=.062;
 #endif
`;

// Encoded pane variation is constant within each surviving piece of glass.
export const glass = `
 #ifdef Glass
   float flame=smoothstep(.57,.94,patina.y);
   vec3 tintGlass=mix(vec3(.26,.021,.012),vec3(1.,.51,.118),flame);
   float thickness=.21+.88*rock.r*grain.r+.24*rock.a;
   emit=tintGlass*thickness*mix(.83,1.39,night);
   base*=.02;shine=.11;
 #endif
`;
