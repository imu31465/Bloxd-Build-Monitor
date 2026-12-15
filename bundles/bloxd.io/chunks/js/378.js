export const id = 378;
export const ids = [378];
export const modules = {
  55208: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => nO
    });
    var kO = EO(42085);
    const LO = "clipPlaneFragment",
      zO = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistance2>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE3\nelse if (fClipDistance3>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE4\nelse if (fClipDistance4>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE5\nelse if (fClipDistance5>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE6\nelse if (fClipDistance6>0.0)\n{discard;}\n#endif\n";
    kO.e.IncludesShadersStore[LO] || (kO.e.IncludesShadersStore[LO] = zO);
    const nO = {
      name: LO,
      shader: zO
    }
  },
  55197: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => nO
    });
    var kO = EO(42085);
    const LO = "clipPlaneFragmentDeclaration",
      zO = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClipDistance5;\n#endif\n#ifdef CLIPPLANE6\nvarying float fClipDistance6;\n#endif\n";
    kO.e.IncludesShadersStore[LO] || (kO.e.IncludesShadersStore[LO] = zO);
    const nO = {
      name: LO,
      shader: zO
    }
  },
  55221: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => nO
    });
    var kO = EO(42085);
    const LO = "fogFragment",
      zO = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
    kO.e.IncludesShadersStore[LO] || (kO.e.IncludesShadersStore[LO] = zO);
    const nO = {
      name: LO,
      shader: zO
    }
  },
  55199: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => nO
    });
    var kO = EO(42085);
    const LO = "fogFragmentDeclaration",
      zO = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogInfos.y;float fogEnd=vFogInfos.z;float fogDensity=vFogInfos.w;float fogDistance=length(vFogDistance);if (FOGMODE_LINEAR==vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);}\nelse if (FOGMODE_EXP==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDensity);}\nelse if (FOGMODE_EXP2==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDistance*fogDensity*fogDensity);}\nreturn clamp(fogCoeff,0.0,1.0);}\n#endif\n";
    kO.e.IncludesShadersStore[LO] || (kO.e.IncludesShadersStore[LO] = zO);
    const nO = {
      name: LO,
      shader: zO
    }
  },
  55408: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      colorPixelShader: () => hO
    });
    var kO = EO(42085),
      LO = EO(55197),
      zO = EO(55199),
      nO = EO(55208),
      dO = EO(55221);
    const BO = "colorPixelShader",
      HO = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vec4 vColor;\n#else\nuniform vec4 color;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\n#include<clipPlaneFragment>\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\ngl_FragColor=vColor;\n#else\ngl_FragColor=color;\n#endif\n#include<fogFragment>(color,gl_FragColor)\n#define CUSTOM_FRAGMENT_MAIN_END\n}";
    kO.e.ShadersStore[BO] || (kO.e.ShadersStore[BO] = HO);
    const QO = [LO.e, zO.c, nO.d, dO.d];
    for (const VO of QO) kO.e.IncludesShadersStore[VO.name] || (kO.e.IncludesShadersStore[VO.name] = VO.shader);
    const hO = {
      name: BO,
      shader: HO
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);