export const id = 685;
export const ids = [685];
export const modules = {
  57234: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => pU
    });
    var tU = FU(43635);
    const aU = "clipPlaneFragment",
      gU = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistance2>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE3\nelse if (fClipDistance3>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE4\nelse if (fClipDistance4>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE5\nelse if (fClipDistance5>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE6\nelse if (fClipDistance6>0.0)\n{discard;}\n#endif\n";
    tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
    const pU = {
      name: aU,
      shader: gU
    }
  },
  57217: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => pU
    });
    var tU = FU(43635);
    const aU = "clipPlaneFragmentDeclaration",
      gU = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClipDistance5;\n#endif\n#ifdef CLIPPLANE6\nvarying float fClipDistance6;\n#endif\n";
    tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
    const pU = {
      name: aU,
      shader: gU
    }
  },
  57268: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => pU
    });
    var tU = FU(43635);
    const aU = "fogFragment",
      gU = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
    tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
    const pU = {
      name: aU,
      shader: gU
    }
  },
  57225: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => pU
    });
    var tU = FU(43635);
    const aU = "fogFragmentDeclaration",
      gU = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogInfos.y;float fogEnd=vFogInfos.z;float fogDensity=vFogInfos.w;float fogDistance=length(vFogDistance);if (FOGMODE_LINEAR==vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);}\nelse if (FOGMODE_EXP==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDensity);}\nelse if (FOGMODE_EXP2==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDistance*fogDensity*fogDensity);}\nreturn clamp(fogCoeff,0.0,1.0);}\n#endif\n";
    tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
    const pU = {
      name: aU,
      shader: gU
    }
  },
  57642: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      colorPixelShader: () => oU
    });
    var tU = FU(43635),
      aU = FU(57217),
      gU = FU(57225),
      pU = FU(57234),
      nU = FU(57268);
    const NU = "colorPixelShader",
      dU = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vec4 vColor;\n#else\nuniform vec4 color;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\n#include<clipPlaneFragment>\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\ngl_FragColor=vColor;\n#else\ngl_FragColor=color;\n#endif\n#include<fogFragment>(color,gl_FragColor)\n#define CUSTOM_FRAGMENT_MAIN_END\n}";
    tU.b.ShadersStore[NU] || (tU.b.ShadersStore[NU] = dU);
    const AU = [aU.d, gU.c, pU.b, nU.e];
    for (const WU of AU) tU.b.IncludesShadersStore[WU.name] || (tU.b.IncludesShadersStore[WU.name] = WU.shader);
    const oU = {
      name: NU,
      shader: dU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);