// One set of world-space weathering masks across the trunk and exposed roots.
export const weathering = `
  vec3 patina=texture2D(tex, P.xz*.19+P.y*vec2(.07,.12)+.08*warp.gb).rgb;
  float root=1.-smoothstep(3.,9.,P.y+patina.b*2.);
  float damp=root*(1.-smoothstep(.15,.83,patina.r*.59+.34*ridge+.23*seam));
  float scale=smoothstep(.43,.69,patina.g*.53+warp.b*.34+.39*grain);
  float lichen=root*smoothstep(.41,.69,n.y*.28+patina.b*.47+.22*warp.r)*scale;
  float split=smoothstep(.24,.59,.56*grain+.31*seam+.22*patina.r);
  albedo*=mix(vec3(.32,.23,.18),vec3(1.11,1.04,.94),split);
  albedo=mix(albedo,vec3(.39,.326,.153)*(.19+ridge)*pore,lichen*.84);
  albedo*=1.-.53*damp;
`;

export const rootLight = `
  float polish=(.14+.86*scale)*damp*(glimmer+.16*edge+.09*up*up);
  day+=vec3(.61,.71,.86)*polish*ao;
  day*=mix(vec3(.60,.66,.76),vec3(1.13,1.04,.9),smoothstep(.05,.70,light+.18*patina.r));
  day+=gold*ao*ridge*scale*planes*planes*(.062+.28*light);
  blue+=vec3(.28,.39,.69)*polish*ao;
`;

// Vary pigment by bough rather than per pixel to keep highlights stable in wind.
export const canopy = `
       float band=.5+.24*sin(.53*position.x+.32*position.z)+.26*sin(.88*position.z-.65*position.y);
       float tipLight=smoothstep(.2,.87,.41*sky+.21*sun+.24*band+.31*tip);
       float copper=smoothstep(.29,.92,.34*exposure.z+.48*band+.29*tipLight);
       pigment*=mix(vec3(.32,.41,.69),vec3(1.39,1.17,.82),tipLight);
       pigment+=vec3(.53,.061,.009)*copper*tipLight*(.27+sun+veil);
       pigment+=vec3(.23,.017,.007)*tipLight*max(0.,E.y)*sky;
`;

export const canopyMist = `
   float holes=smoothstep(.16,.71,gap);
   float dust=fall*width*face*(.45+.73*vapor.g)*holes*(.15+.85*spread);
   day=day*(.71+.38*holes)+vec3(.37,.185,.092)*dust;
   day+=vec3(.13,.027,.009)*spread*face*edge*beam(p.y-13.,.12)*vapor.r;
`;
