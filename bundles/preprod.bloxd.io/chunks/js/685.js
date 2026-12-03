export const id = 685;
export const ids = [685];
export const modules = {
  57066: (II, RI, sI) => {
    sI.d(RI, {
      b: () => eI
    });
    var WI = sI(43483);
    const QI = "clipPlaneFragment",
      TI = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistance2>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE3\nelse if (fClipDistance3>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE4\nelse if (fClipDistance4>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE5\nelse if (fClipDistance5>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE6\nelse if (fClipDistance6>0.0)\n{discard;}\n#endif\n";
    WI.d.IncludesShadersStore[QI] || (WI.d.IncludesShadersStore[QI] = TI);
    const eI = {
      name: QI,
      shader: TI
    }
  },
  57057: (II, RI, sI) => {
    sI.d(RI, {
      b: () => eI
    });
    var WI = sI(43483);
    const QI = "clipPlaneFragmentDeclaration",
      TI = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClipDistance5;\n#endif\n#ifdef CLIPPLANE6\nvarying float fClipDistance6;\n#endif\n";
    WI.d.IncludesShadersStore[QI] || (WI.d.IncludesShadersStore[QI] = TI);
    const eI = {
      name: QI,
      shader: TI
    }
  },
  57088: (II, RI, sI) => {
    sI.d(RI, {
      d: () => eI
    });
    var WI = sI(43483);
    const QI = "fogFragment",
      TI = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
    WI.d.IncludesShadersStore[QI] || (WI.d.IncludesShadersStore[QI] = TI);
    const eI = {
      name: QI,
      shader: TI
    }
  },
  57059: (II, RI, sI) => {
    sI.d(RI, {
      d: () => eI
    });
    var WI = sI(43483);
    const QI = "fogFragmentDeclaration",
      TI = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogInfos.y;float fogEnd=vFogInfos.z;float fogDensity=vFogInfos.w;float fogDistance=length(vFogDistance);if (FOGMODE_LINEAR==vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);}\nelse if (FOGMODE_EXP==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDensity);}\nelse if (FOGMODE_EXP2==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDistance*fogDensity*fogDensity);}\nreturn clamp(fogCoeff,0.0,1.0);}\n#endif\n";
    WI.d.IncludesShadersStore[QI] || (WI.d.IncludesShadersStore[QI] = TI);
    const eI = {
      name: QI,
      shader: TI
    }
  },
  57450: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      colorPixelShader: () => AI
    });
    var WI = sI(43483),
      QI = sI(57057),
      TI = sI(57059),
      eI = sI(57066),
      gI = sI(57088);
    const MI = "colorPixelShader",
      OI = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vec4 vColor;\n#else\nuniform vec4 color;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\n#include<clipPlaneFragment>\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\ngl_FragColor=vColor;\n#else\ngl_FragColor=color;\n#endif\n#include<fogFragment>(color,gl_FragColor)\n#define CUSTOM_FRAGMENT_MAIN_END\n}";
    WI.d.ShadersStore[MI] || (WI.d.ShadersStore[MI] = OI);
    const lI = [QI.b, TI.d, eI.b, gI.d];
    for (const cI of lI) WI.d.IncludesShadersStore[cI.name] || (WI.d.IncludesShadersStore[cI.name] = cI.shader);
    const AI = {
      name: MI,
      shader: OI
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);