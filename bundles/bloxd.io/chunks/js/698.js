export const id = 698;
export const ids = [698];
export const modules = {
  58404: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => uN
    });
    var tN = eN(44633);
    const ON = "clipPlaneFragment",
      VN = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistance2>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE3\nelse if (fClipDistance3>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE4\nelse if (fClipDistance4>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE5\nelse if (fClipDistance5>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE6\nelse if (fClipDistance6>0.0)\n{discard;}\n#endif\n";
    tN.d.IncludesShadersStore[ON] || (tN.d.IncludesShadersStore[ON] = VN);
    const uN = {
      name: ON,
      shader: VN
    }
  },
  58390: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => uN
    });
    var tN = eN(44633);
    const ON = "clipPlaneFragmentDeclaration",
      VN = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClipDistance5;\n#endif\n#ifdef CLIPPLANE6\nvarying float fClipDistance6;\n#endif\n";
    tN.d.IncludesShadersStore[ON] || (tN.d.IncludesShadersStore[ON] = VN);
    const uN = {
      name: ON,
      shader: VN
    }
  },
  58426: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => uN
    });
    var tN = eN(44633);
    const ON = "fogFragment",
      VN = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
    tN.d.IncludesShadersStore[ON] || (tN.d.IncludesShadersStore[ON] = VN);
    const uN = {
      name: ON,
      shader: VN
    }
  },
  58395: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => uN
    });
    var tN = eN(44633);
    const ON = "fogFragmentDeclaration",
      VN = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogInfos.y;float fogEnd=vFogInfos.z;float fogDensity=vFogInfos.w;float fogDistance=length(vFogDistance);if (FOGMODE_LINEAR==vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);}\nelse if (FOGMODE_EXP==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDensity);}\nelse if (FOGMODE_EXP2==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDistance*fogDensity*fogDensity);}\nreturn clamp(fogCoeff,0.0,1.0);}\n#endif\n";
    tN.d.IncludesShadersStore[ON] || (tN.d.IncludesShadersStore[ON] = VN);
    const uN = {
      name: ON,
      shader: VN
    }
  },
  58800: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      colorPixelShader: () => rN
    });
    var tN = eN(44633),
      ON = eN(58390),
      VN = eN(58395),
      uN = eN(58404),
      KN = eN(58426);
    const HN = "colorPixelShader",
      FN = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vec4 vColor;\n#else\nuniform vec4 color;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\n#include<clipPlaneFragment>\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\ngl_FragColor=vColor;\n#else\ngl_FragColor=color;\n#endif\n#include<fogFragment>(color,gl_FragColor)\n#define CUSTOM_FRAGMENT_MAIN_END\n}";
    tN.d.ShadersStore[HN] || (tN.d.ShadersStore[HN] = FN);
    const fN = [ON.c, VN.e, uN.b, KN.e];
    for (const dN of fN) tN.d.IncludesShadersStore[dN.name] || (tN.d.IncludesShadersStore[dN.name] = dN.shader);
    const rN = {
      name: HN,
      shader: FN
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);