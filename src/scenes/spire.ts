// The same ruby pulse drives the illuminated rock and its reflection.
export const spireStone = `
  float intensity=clamp(dot(c,vec3(.23,.66,.11)),0.,1.);
  float beat=.48+.32*sin(1.42*time-U.y*9.)+.20*sin(2.84*time-U.y*18.);
  float core=smoothstep(.22,.96,vein);
  col*=mix(vec3(.74,.82,.96),vec3(1.09,1.025,.99),smoothstep(.085,.67,intensity));
  col+=vec3(.32,.048,.012)*core*(.14+.92*beat);
  #if VIEW == 0 || VIEW == 1
   float axis=VIEW==0?.615:.5+.309*pow(max(.0,U.y),1.71);
   float halo=bell((U.x-axis)*(VIEW==0?17.:8.));
   col+=vec3(.154,.008,.002)*halo*beat*smoothstep(.05,.4,U.y);
   col+=vec3(.091,.036,.009)*bell((U.x-.2)*4.)*intensity;
  #endif
  #if defined(MINERAL) || defined(STEPS)
   vec2 grain=field(vec2(U.x*5.,U.y*1.7)+.062*field(U*1.7));
   float shell=smoothstep(.02,.38,length(grain));
   vec3 facet=normalize(n+vec3(grain,grain.y)*.31);
   float frost=pow(max(0.,dot(facet,normalize(V+lightDir))),16.);
   col*=.89+.15*shell;
   col+=vec3(.21,.32,.45)*(.23+.77*shell)*frost;
   col+=vec3(.32,.033,.026)*vein*beat*(.21+shell);
  #endif
  #ifdef RIB
   float edgeLight=abs(dot(n,lightDir));
   col=col*.41+vec3(.044,.067,.095)*(.32+edgeLight)+vec3(.16,.027,.014)*red;
  #endif
  #if VIEW==4 || VIEW==5
   float gap=field(vec2(beam*1.83+time*.008,U.y*.066)).g;
   float rays=bell(beam*6.)+.55*bell((beam-.088)*52.)+.39*bell((beam+.106)*71.);
   float shaft=rays*(.41+gap)*(1.-smoothstep(.01,.81,U.y));
   col+=vec3(.25,.33,.41)*shaft*(1.-.56*night);
   float cavern=bell((U.x-(VIEW==4?.67:.19+.18*U.y))*8.);
   col+=vec3(.18,.013,.024)*cavern*(.42+.58*beat);
  #endif
  #if VIEW==6
   col+=vec3(.18,.092,.012)*gold*breath;
  #endif
`;

export const thresholdLight = `
 // Let the glowing door close around the lens before revealing the stairs.
 float r=length((p-vec2(.5,.46))*vec2(1.6,.9));
 vec3 threshold=vec3(.025,.008,.021)+vec3(.38,.026,.004)*bell(r*4.)*(.54+.7*c);
 fog=mix(fog,threshold,thresholdMix);
`;
