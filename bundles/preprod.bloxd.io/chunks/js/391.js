export const id = 391;
export const ids = [391];
export const modules = {
  56234: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => xD
    });
    var kD = FD(43135);
    const sD = "clipPlaneFragment",
      UD = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistance2>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE3\nelse if (fClipDistance3>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE4\nelse if (fClipDistance4>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE5\nelse if (fClipDistance5>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE6\nelse if (fClipDistance6>0.0)\n{discard;}\n#endif\n";
    kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
    const xD = {
      name: sD,
      shader: UD
    }
  },
  56222: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => xD
    });
    var kD = FD(43135);
    const sD = "clipPlaneFragmentDeclaration",
      UD = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClipDistance5;\n#endif\n#ifdef CLIPPLANE6\nvarying float fClipDistance6;\n#endif\n";
    kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
    const xD = {
      name: sD,
      shader: UD
    }
  },
  56249: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => xD
    });
    var kD = FD(43135);
    const sD = "fogFragment",
      UD = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
    kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
    const xD = {
      name: sD,
      shader: UD
    }
  },
  56226: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => xD
    });
    var kD = FD(43135);
    const sD = "fogFragmentDeclaration",
      UD = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogInfos.y;float fogEnd=vFogInfos.z;float fogDensity=vFogInfos.w;float fogDistance=length(vFogDistance);if (FOGMODE_LINEAR==vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);}\nelse if (FOGMODE_EXP==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDensity);}\nelse if (FOGMODE_EXP2==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDistance*fogDensity*fogDensity);}\nreturn clamp(fogCoeff,0.0,1.0);}\n#endif\n";
    kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
    const xD = {
      name: sD,
      shader: UD
    }
  },
  56444: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      colorPixelShader: () => jD
    });
    var kD = FD(43135),
      sD = FD(56222),
      UD = FD(56226),
      xD = FD(56234),
      dD = FD(56249);
    const uD = "colorPixelShader",
      pD = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vec4 vColor;\n#else\nuniform vec4 color;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\n#include<clipPlaneFragment>\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\ngl_FragColor=vColor;\n#else\ngl_FragColor=color;\n#endif\n#include<fogFragment>(color,gl_FragColor)\n#define CUSTOM_FRAGMENT_MAIN_END\n}";
    kD.b.ShadersStore[uD] || (kD.b.ShadersStore[uD] = pD);
    const zD = [sD.b, UD.e, xD.b, dD.d];
    for (const tD of zD) kD.b.IncludesShadersStore[tD.name] || (kD.b.IncludesShadersStore[tD.name] = tD.shader);
    const jD = {
      name: uD,
      shader: pD
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);