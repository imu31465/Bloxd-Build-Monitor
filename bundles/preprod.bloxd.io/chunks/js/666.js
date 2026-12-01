export const id = 666;
export const ids = [666];
export const modules = {
  55573: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => WF
    });
    var HF = pF(42669);
    const oF = "clipPlaneFragment",
      vF = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistance2>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE3\nelse if (fClipDistance3>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE4\nelse if (fClipDistance4>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE5\nelse if (fClipDistance5>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE6\nelse if (fClipDistance6>0.0)\n{discard;}\n#endif\n";
    HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
    const WF = {
      name: oF,
      shader: vF
    }
  },
  55560: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => WF
    });
    var HF = pF(42669);
    const oF = "clipPlaneFragmentDeclaration",
      vF = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClipDistance5;\n#endif\n#ifdef CLIPPLANE6\nvarying float fClipDistance6;\n#endif\n";
    HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
    const WF = {
      name: oF,
      shader: vF
    }
  },
  55606: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => WF
    });
    var HF = pF(42669);
    const oF = "fogFragment",
      vF = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
    HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
    const WF = {
      name: oF,
      shader: vF
    }
  },
  55564: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => WF
    });
    var HF = pF(42669);
    const oF = "fogFragmentDeclaration",
      vF = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogInfos.y;float fogEnd=vFogInfos.z;float fogDensity=vFogInfos.w;float fogDistance=length(vFogDistance);if (FOGMODE_LINEAR==vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);}\nelse if (FOGMODE_EXP==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDensity);}\nelse if (FOGMODE_EXP2==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDistance*fogDensity*fogDensity);}\nreturn clamp(fogCoeff,0.0,1.0);}\n#endif\n";
    HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
    const WF = {
      name: oF,
      shader: vF
    }
  },
  56002: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      colorPixelShader: () => qF
    });
    var HF = pF(42669),
      oF = pF(55560),
      vF = pF(55564),
      WF = pF(55573),
      tF = pF(55606);
    const KF = "colorPixelShader",
      zF = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vec4 vColor;\n#else\nuniform vec4 color;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\n#include<clipPlaneFragment>\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\ngl_FragColor=vColor;\n#else\ngl_FragColor=color;\n#endif\n#include<fogFragment>(color,gl_FragColor)\n#define CUSTOM_FRAGMENT_MAIN_END\n}";
    HF.c.ShadersStore[KF] || (HF.c.ShadersStore[KF] = zF);
    const CF = [oF.c, vF.e, WF.b, tF.e];
    for (const gF of CF) HF.c.IncludesShadersStore[gF.name] || (HF.c.IncludesShadersStore[gF.name] = gF.shader);
    const qF = {
      name: KF,
      shader: zF
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);