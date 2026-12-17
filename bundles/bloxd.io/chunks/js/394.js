export const id = 394;
export const ids = [394];
export const modules = {
  56487: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => pU
    });
    var nU = eU(43404);
    const FU = "clipPlaneFragment",
      OU = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistance2>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE3\nelse if (fClipDistance3>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE4\nelse if (fClipDistance4>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE5\nelse if (fClipDistance5>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE6\nelse if (fClipDistance6>0.0)\n{discard;}\n#endif\n";
    nU.e.IncludesShadersStore[FU] || (nU.e.IncludesShadersStore[FU] = OU);
    const pU = {
      name: FU,
      shader: OU
    }
  },
  56479: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => pU
    });
    var nU = eU(43404);
    const FU = "clipPlaneFragmentDeclaration",
      OU = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClipDistance5;\n#endif\n#ifdef CLIPPLANE6\nvarying float fClipDistance6;\n#endif\n";
    nU.e.IncludesShadersStore[FU] || (nU.e.IncludesShadersStore[FU] = OU);
    const pU = {
      name: FU,
      shader: OU
    }
  },
  56496: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => pU
    });
    var nU = eU(43404);
    const FU = "fogFragment",
      OU = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
    nU.e.IncludesShadersStore[FU] || (nU.e.IncludesShadersStore[FU] = OU);
    const pU = {
      name: FU,
      shader: OU
    }
  },
  56482: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => pU
    });
    var nU = eU(43404);
    const FU = "fogFragmentDeclaration",
      OU = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogInfos.y;float fogEnd=vFogInfos.z;float fogDensity=vFogInfos.w;float fogDistance=length(vFogDistance);if (FOGMODE_LINEAR==vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);}\nelse if (FOGMODE_EXP==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDensity);}\nelse if (FOGMODE_EXP2==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDistance*fogDensity*fogDensity);}\nreturn clamp(fogCoeff,0.0,1.0);}\n#endif\n";
    nU.e.IncludesShadersStore[FU] || (nU.e.IncludesShadersStore[FU] = OU);
    const pU = {
      name: FU,
      shader: OU
    }
  },
  56690: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      colorPixelShader: () => uU
    });
    var nU = eU(43404),
      FU = eU(56479),
      OU = eU(56482),
      pU = eU(56487),
      KU = eU(56496);
    const TU = "colorPixelShader",
      wU = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vec4 vColor;\n#else\nuniform vec4 color;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\n#include<clipPlaneFragment>\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\ngl_FragColor=vColor;\n#else\ngl_FragColor=color;\n#endif\n#include<fogFragment>(color,gl_FragColor)\n#define CUSTOM_FRAGMENT_MAIN_END\n}";
    nU.e.ShadersStore[TU] || (nU.e.ShadersStore[TU] = wU);
    const qU = [FU.b, OU.c, pU.b, KU.e];
    for (const AU of qU) nU.e.IncludesShadersStore[AU.name] || (nU.e.IncludesShadersStore[AU.name] = AU.shader);
    const uU = {
      name: TU,
      shader: wU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);