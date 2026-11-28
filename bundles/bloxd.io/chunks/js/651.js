export const id = 651;
export const ids = [651];
export const modules = {
  54768: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => WJ
    });
    var eJ = cJ(41811);
    const sJ = "clipPlaneFragment",
      nJ = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistance2>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE3\nelse if (fClipDistance3>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE4\nelse if (fClipDistance4>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE5\nelse if (fClipDistance5>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE6\nelse if (fClipDistance6>0.0)\n{discard;}\n#endif\n";
    eJ.c.IncludesShadersStore[sJ] || (eJ.c.IncludesShadersStore[sJ] = nJ);
    const WJ = {
      name: sJ,
      shader: nJ
    }
  },
  54756: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => WJ
    });
    var eJ = cJ(41811);
    const sJ = "clipPlaneFragmentDeclaration",
      nJ = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClipDistance5;\n#endif\n#ifdef CLIPPLANE6\nvarying float fClipDistance6;\n#endif\n";
    eJ.c.IncludesShadersStore[sJ] || (eJ.c.IncludesShadersStore[sJ] = nJ);
    const WJ = {
      name: sJ,
      shader: nJ
    }
  },
  54803: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => WJ
    });
    var eJ = cJ(41811);
    const sJ = "fogFragment",
      nJ = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
    eJ.c.IncludesShadersStore[sJ] || (eJ.c.IncludesShadersStore[sJ] = nJ);
    const WJ = {
      name: sJ,
      shader: nJ
    }
  },
  54765: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => WJ
    });
    var eJ = cJ(41811);
    const sJ = "fogFragmentDeclaration",
      nJ = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogInfos.y;float fogEnd=vFogInfos.z;float fogDensity=vFogInfos.w;float fogDistance=length(vFogDistance);if (FOGMODE_LINEAR==vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);}\nelse if (FOGMODE_EXP==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDensity);}\nelse if (FOGMODE_EXP2==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDistance*fogDensity*fogDensity);}\nreturn clamp(fogCoeff,0.0,1.0);}\n#endif\n";
    eJ.c.IncludesShadersStore[sJ] || (eJ.c.IncludesShadersStore[sJ] = nJ);
    const WJ = {
      name: sJ,
      shader: nJ
    }
  },
  55210: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      colorPixelShader: () => hJ
    });
    var eJ = cJ(41811),
      sJ = cJ(54756),
      nJ = cJ(54765),
      WJ = cJ(54768),
      PJ = cJ(54803);
    const xJ = "colorPixelShader",
      FJ = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vec4 vColor;\n#else\nuniform vec4 color;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\n#include<clipPlaneFragment>\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\ngl_FragColor=vColor;\n#else\ngl_FragColor=color;\n#endif\n#include<fogFragment>(color,gl_FragColor)\n#define CUSTOM_FRAGMENT_MAIN_END\n}";
    eJ.c.ShadersStore[xJ] || (eJ.c.ShadersStore[xJ] = FJ);
    const iJ = [sJ.c, nJ.e, WJ.e, PJ.b];
    for (const SJ of iJ) eJ.c.IncludesShadersStore[SJ.name] || (eJ.c.IncludesShadersStore[SJ.name] = SJ.shader);
    const hJ = {
      name: xJ,
      shader: FJ
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);