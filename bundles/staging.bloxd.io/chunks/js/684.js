export const id = 684;
export const ids = [684];
export const modules = {
  57087: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => bs
    });
    var Ps = qs(43379);
    const as = "clipPlaneFragment",
      Ys = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistance2>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE3\nelse if (fClipDistance3>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE4\nelse if (fClipDistance4>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE5\nelse if (fClipDistance5>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE6\nelse if (fClipDistance6>0.0)\n{discard;}\n#endif\n";
    Ps.e.IncludesShadersStore[as] || (Ps.e.IncludesShadersStore[as] = Ys);
    const bs = {
      name: as,
      shader: Ys
    }
  },
  57082: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => bs
    });
    var Ps = qs(43379);
    const as = "clipPlaneFragmentDeclaration",
      Ys = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClipDistance5;\n#endif\n#ifdef CLIPPLANE6\nvarying float fClipDistance6;\n#endif\n";
    Ps.e.IncludesShadersStore[as] || (Ps.e.IncludesShadersStore[as] = Ys);
    const bs = {
      name: as,
      shader: Ys
    }
  },
  57113: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => bs
    });
    var Ps = qs(43379);
    const as = "fogFragment",
      Ys = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
    Ps.e.IncludesShadersStore[as] || (Ps.e.IncludesShadersStore[as] = Ys);
    const bs = {
      name: as,
      shader: Ys
    }
  },
  57084: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => bs
    });
    var Ps = qs(43379);
    const as = "fogFragmentDeclaration",
      Ys = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogInfos.y;float fogEnd=vFogInfos.z;float fogDensity=vFogInfos.w;float fogDistance=length(vFogDistance);if (FOGMODE_LINEAR==vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);}\nelse if (FOGMODE_EXP==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDensity);}\nelse if (FOGMODE_EXP2==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDistance*fogDensity*fogDensity);}\nreturn clamp(fogCoeff,0.0,1.0);}\n#endif\n";
    Ps.e.IncludesShadersStore[as] || (Ps.e.IncludesShadersStore[as] = Ys);
    const bs = {
      name: as,
      shader: Ys
    }
  },
  57455: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      colorPixelShader: () => Xs
    });
    var Ps = qs(43379),
      as = qs(57082),
      Ys = qs(57084),
      bs = qs(57087),
      gs = qs(57113);
    const vs = "colorPixelShader",
      Fs = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vec4 vColor;\n#else\nuniform vec4 color;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\n#include<clipPlaneFragment>\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\ngl_FragColor=vColor;\n#else\ngl_FragColor=color;\n#endif\n#include<fogFragment>(color,gl_FragColor)\n#define CUSTOM_FRAGMENT_MAIN_END\n}";
    Ps.e.ShadersStore[vs] || (Ps.e.ShadersStore[vs] = Fs);
    const zs = [as.d, Ys.c, bs.d, gs.e];
    for (const ds of zs) Ps.e.IncludesShadersStore[ds.name] || (Ps.e.IncludesShadersStore[ds.name] = ds.shader);
    const Xs = {
      name: vs,
      shader: Fs
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);