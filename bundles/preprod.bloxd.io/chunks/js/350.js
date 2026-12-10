export const id = 350;
export const ids = [350];
export const modules = {
  53993: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Zr
    });
    var mr = or(41233);
    const xr = "clipPlaneFragment",
      Vr = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistance2>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE3\nelse if (fClipDistance3>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE4\nelse if (fClipDistance4>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE5\nelse if (fClipDistance5>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE6\nelse if (fClipDistance6>0.0)\n{discard;}\n#endif\n";
    mr.b.IncludesShadersStore[xr] || (mr.b.IncludesShadersStore[xr] = Vr);
    const Zr = {
      name: xr,
      shader: Vr
    }
  },
  53983: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Zr
    });
    var mr = or(41233);
    const xr = "clipPlaneFragmentDeclaration",
      Vr = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClipDistance5;\n#endif\n#ifdef CLIPPLANE6\nvarying float fClipDistance6;\n#endif\n";
    mr.b.IncludesShadersStore[xr] || (mr.b.IncludesShadersStore[xr] = Vr);
    const Zr = {
      name: xr,
      shader: Vr
    }
  },
  54006: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Zr
    });
    var mr = or(41233);
    const xr = "fogFragment",
      Vr = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
    mr.b.IncludesShadersStore[xr] || (mr.b.IncludesShadersStore[xr] = Vr);
    const Zr = {
      name: xr,
      shader: Vr
    }
  },
  53986: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Zr
    });
    var mr = or(41233);
    const xr = "fogFragmentDeclaration",
      Vr = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogInfos.y;float fogEnd=vFogInfos.z;float fogDensity=vFogInfos.w;float fogDistance=length(vFogDistance);if (FOGMODE_LINEAR==vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);}\nelse if (FOGMODE_EXP==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDensity);}\nelse if (FOGMODE_EXP2==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDistance*fogDensity*fogDensity);}\nreturn clamp(fogCoeff,0.0,1.0);}\n#endif\n";
    mr.b.IncludesShadersStore[xr] || (mr.b.IncludesShadersStore[xr] = Vr);
    const Zr = {
      name: xr,
      shader: Vr
    }
  },
  54204: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      colorPixelShader: () => nr
    });
    var mr = or(41233),
      xr = or(53983),
      Vr = or(53986),
      Zr = or(53993),
      dr = or(54006);
    const Rr = "colorPixelShader",
      gr = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vec4 vColor;\n#else\nuniform vec4 color;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\n#include<clipPlaneFragment>\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\ngl_FragColor=vColor;\n#else\ngl_FragColor=color;\n#endif\n#include<fogFragment>(color,gl_FragColor)\n#define CUSTOM_FRAGMENT_MAIN_END\n}";
    mr.b.ShadersStore[Rr] || (mr.b.ShadersStore[Rr] = gr);
    const Xr = [xr.c, Vr.e, Zr.e, dr.d];
    for (const Sr of Xr) mr.b.IncludesShadersStore[Sr.name] || (mr.b.IncludesShadersStore[Sr.name] = Sr.shader);
    const nr = {
      name: Rr,
      shader: gr
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);