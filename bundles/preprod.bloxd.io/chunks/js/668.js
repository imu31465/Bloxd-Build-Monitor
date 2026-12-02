export const id = 668;
export const ids = [668];
export const modules = {
  55899: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => IV
    });
    var tV = PV(43189);
    const pV = "clipPlaneFragment",
      fV = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistance2>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE3\nelse if (fClipDistance3>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE4\nelse if (fClipDistance4>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE5\nelse if (fClipDistance5>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE6\nelse if (fClipDistance6>0.0)\n{discard;}\n#endif\n";
    tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
    const IV = {
      name: pV,
      shader: fV
    }
  },
  55894: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => IV
    });
    var tV = PV(43189);
    const pV = "clipPlaneFragmentDeclaration",
      fV = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClipDistance5;\n#endif\n#ifdef CLIPPLANE6\nvarying float fClipDistance6;\n#endif\n";
    tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
    const IV = {
      name: pV,
      shader: fV
    }
  },
  55932: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => IV
    });
    var tV = PV(43189);
    const pV = "fogFragment",
      fV = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
    tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
    const IV = {
      name: pV,
      shader: fV
    }
  },
  55897: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => IV
    });
    var tV = PV(43189);
    const pV = "fogFragmentDeclaration",
      fV = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogInfos.y;float fogEnd=vFogInfos.z;float fogDensity=vFogInfos.w;float fogDistance=length(vFogDistance);if (FOGMODE_LINEAR==vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);}\nelse if (FOGMODE_EXP==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDensity);}\nelse if (FOGMODE_EXP2==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDistance*fogDensity*fogDensity);}\nreturn clamp(fogCoeff,0.0,1.0);}\n#endif\n";
    tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
    const IV = {
      name: pV,
      shader: fV
    }
  },
  56321: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      colorPixelShader: () => cV
    });
    var tV = PV(43189),
      pV = PV(55894),
      fV = PV(55897),
      IV = PV(55899),
      SV = PV(55932);
    const gV = "colorPixelShader",
      jV = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vec4 vColor;\n#else\nuniform vec4 color;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\n#include<clipPlaneFragment>\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\ngl_FragColor=vColor;\n#else\ngl_FragColor=color;\n#endif\n#include<fogFragment>(color,gl_FragColor)\n#define CUSTOM_FRAGMENT_MAIN_END\n}";
    tV.d.ShadersStore[gV] || (tV.d.ShadersStore[gV] = jV);
    const ZV = [pV.c, fV.b, IV.d, SV.c];
    for (const bV of ZV) tV.d.IncludesShadersStore[bV.name] || (tV.d.IncludesShadersStore[bV.name] = bV.shader);
    const cV = {
      name: gV,
      shader: jV
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);