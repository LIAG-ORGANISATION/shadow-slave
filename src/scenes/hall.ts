// Bend the mineral bands in object space. Fade narrow veins below pixel size.
export const marble = `
  #ifdef MARBLE
   float band=dot(coord,vec2(.73,.38))+rock.r*.36+rock.a*.23+grainMap.r*.047;
   float trace=abs(fract(band+.5)-.5);
   float width=max(.012,.65*fwidth(band));
   float vein=(1.-smoothstep(.0,.021+width,trace))*.014/width;
   float milk=smoothstep(.12,.91,.66*rock.r+.49*rock.a);
   base=mix(base, tint*(.55+.58*milk),.57)*mix(vec3(.78,.83,.94),vec3(1.18,1.1,.98),milk);
   base*=1.-.39*vein;
   slope*=.39;
   shine+=.22*milk;
  #endif
`;

export const glints = `
  #if defined(METAL) || defined(RELIEF)
   float brass=smoothstep(.12,.81,rock.r*.6+grainMap.r*.51);
   float bounce=smoothstep(.43,.92,abs(R.x+.24*R.y));
   color*=mix(vec3(.29,.194,.135),vec3(1.12,1.02,.92),brass)*(.56+.48*ao);
   color+=vec3(1.,.52,.154)*window*ao*shine*(.096+brass)*(.31*rim+.72*bounce*bounce);
   color+=candles*vec3(.69,.31,.16)*rim;
  #endif
  #ifdef MARBLE
   color+=window*shine*(.069+rim*.78)*ao*(.23+sheen)*(.47+milk);
  #endif
`;

// Preserve the warm stained-glass beams against cooler vaulted galleries.
export const vault = `
   vec3 dusk=vec3(.69,.79,.99);
   float shade=1.-smoothstep(.01,.46,dot(col,vec3(.27,.63,.1)));
   col*=mix(vec3(1.08,1.03,1.),dusk,shade*(1.-night));
   col+=volume.rgb*vec3(.39,.29,.12)*(1.-night);
`;
