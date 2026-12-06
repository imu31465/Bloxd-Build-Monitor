export const id = 684;
export const ids = [684];
export const modules = {
  57049: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Ps
    });
    var ks = ts(43442);
    const os = "clipPlaneFragment",
      Es = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistance2>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE3\nelse if (fClipDistance3>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE4\nelse if (fClipDistance4>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE5\nelse if (fClipDistance5>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE6\nelse if (fClipDistance6>0.0)\n{discard;}\n#endif\n";
    ks.e.IncludesShadersStore[os] || (ks.e.IncludesShadersStore[os] = Es);
    const Ps = {
      name: os,
      shader: Es
    }
  },
  57041: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Ps
    });
    var ks = ts(43442);
    const os = "clipPlaneFragmentDeclaration",
      Es = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClipDistance5;\n#endif\n#ifdef CLIPPLANE6\nvarying float fClipDistance6;\n#endif\n";
    ks.e.IncludesShadersStore[os] || (ks.e.IncludesShadersStore[os] = Es);
    const Ps = {
      name: os,
      shader: Es
    }
  },
  57082: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Ps
    });
    var ks = ts(43442);
    const os = "fogFragment",
      Es = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
    ks.e.IncludesShadersStore[os] || (ks.e.IncludesShadersStore[os] = Es);
    const Ps = {
      name: os,
      shader: Es
    }
  },
  57047: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Ps
    });
    var ks = ts(43442);
    const os = "fogFragmentDeclaration",
      Es = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogInfos.y;float fogEnd=vFogInfos.z;float fogDensity=vFogInfos.w;float fogDistance=length(vFogDistance);if (FOGMODE_LINEAR==vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);}\nelse if (FOGMODE_EXP==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDensity);}\nelse if (FOGMODE_EXP2==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDistance*fogDensity*fogDensity);}\nreturn clamp(fogCoeff,0.0,1.0);}\n#endif\n";
    ks.e.IncludesShadersStore[os] || (ks.e.IncludesShadersStore[os] = Es);
    const Ps = {
      name: os,
      shader: Es
    }
  },
  57431: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      colorPixelShader: () => xs
    });
    var ks = ts(43442),
      os = ts(57041),
      Es = ts(57047),
      Ps = ts(57049),
      Os = ts(57082);
    const zs = "colorPixelShader",
      hs = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vec4 vColor;\n#else\nuniform vec4 color;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\n#include<clipPlaneFragment>\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\ngl_FragColor=vColor;\n#else\ngl_FragColor=color;\n#endif\n#include<fogFragment>(color,gl_FragColor)\n#define CUSTOM_FRAGMENT_MAIN_END\n}";
    ks.e.ShadersStore[zs] || (ks.e.ShadersStore[zs] = hs);
    const ps = [os.e, Es.d, Ps.d, Os.d];
    for (const Ds of ps) ks.e.IncludesShadersStore[Ds.name] || (ks.e.IncludesShadersStore[Ds.name] = Ds.shader);
    const xs = {
      name: zs,
      shader: hs
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);