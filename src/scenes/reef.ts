// Darken the lee side of the channel. The waterline tracks the actual tide.
export const shore = `
     float coral=smoothstep(.013,.19,col.r-col.b)*smoothstep(.19,.52,U.y+.25);
     float soaked=1.-smoothstep(.23,2.4,P.y-level+.38*b.x);
     float lit=smoothstep(.18,.84,col.r)*smoothstep(.14,.53,col.g);
     float nearBank=1.-smoothstep(10.,48.,-P.z);
     float obscurity=(1.-lit)*(.32+.68*nearBank);
     col*=1.-obscurity*vec3(.18,.16,.09)-soaked*.12;
     col+=coral*vec3(.087,.012,.008)*(.31+lit)*(1.-night);
     float runoff=smoothstep(.14,.37,b.y+.49*a.x+.27*lit);
     col+=mix(vec3(.32,.23,.17),vec3(.089,.16,.23),night)*soaked*nearBank*runoff*(.19+lit);
     float bank=smoothstep(.56,.83,U.x)*distanceFog*(1.-smoothstep(.0,.11,abs(U.y-.61+.034*b.r)));
     col+=vec3(.074,.096,.128)*bank*(.48+vapor);
     col+=vec3(.16,.063,.028)*distanceFog*drift*vapor*(1.-night);
`;

export const reefLight = `
    float salt=smoothstep(.06,.36,grit.x+.54*m.y);
    float gloss=1.-smoothstep(.15,2.73,P.y-level+m.y);
    float rim=max(0.,dot(n,normalize(vec3(-.84,.42,.21))));
    float crust=smoothstep(.32,.87,pores*rim+.17*grit.y);
    vec3 fill=mix(vec3(.157,.071,.055),vec3(.039,.063,.098),night)*(.57+.43*norm.y);
    color*=vec3(.75,.59,.63)*(.66+.51*pores)*(1.-.26*gloss);
    color+=fill+vec3(.43,.11,.058)*crust*(1.-.79*night);
    color+=mix(vec3(.83,.64,.48),vec3(.29,.51,.73),night)*(.16+.84*gloss)*(spec+.52*edge*salt+.21*rim*rim*salt);
`;

export const seaFoam = `
     float bubbles=1.-smoothstep(.008,.066,abs(cap.y+.57*two.x));
     float froth=smoothstep(.21,.91,crest+shore)*(.22+.78*night);
     foam+=froth*(.11+.42*bubbles)*smoothstep(-.4,.29,cells);
     color+=vec3(.041,.114,.134)*night*crest*(1.-foam);
     color+=vec3(.29,.17,.13)*glare*glare*(1.-night);
`;

export const canyons = `
     float band=smoothstep(.19,.66,U.y);
     col*=mix(vec3(1.),vec3(.91,.79,.82),band*(1.-night));
     col+=vec3(.083,.012,.006)*band*scarlet*(1.-night);
     col+=vec3(.026,.061,.092)*cloud*vapor*(1.-scarlet);
`;
