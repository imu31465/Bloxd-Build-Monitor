export const id = 656;
export const ids = [656];
export const modules = {
  55024: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ks
    });
    var Ts = fs(42261);
    const ws = "clipPlaneFragment",
      Ds = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistance2>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE3\nelse if (fClipDistance3>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE4\nelse if (fClipDistance4>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE5\nelse if (fClipDistance5>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE6\nelse if (fClipDistance6>0.0)\n{discard;}\n#endif\n";
    Ts.d.IncludesShadersStore[ws] || (Ts.d.IncludesShadersStore[ws] = Ds);
    const Ks = {
      name: ws,
      shader: Ds
    }
  },
  55011: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ks
    });
    var Ts = fs(42261);
    const ws = "clipPlaneFragmentDeclaration",
      Ds = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClipDistance5;\n#endif\n#ifdef CLIPPLANE6\nvarying float fClipDistance6;\n#endif\n";
    Ts.d.IncludesShadersStore[ws] || (Ts.d.IncludesShadersStore[ws] = Ds);
    const Ks = {
      name: ws,
      shader: Ds
    }
  },
  55057: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ks
    });
    var Ts = fs(42261);
    const ws = "fogFragment",
      Ds = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
    Ts.d.IncludesShadersStore[ws] || (Ts.d.IncludesShadersStore[ws] = Ds);
    const Ks = {
      name: ws,
      shader: Ds
    }
  },
  55019: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ks
    });
    var Ts = fs(42261);
    const ws = "fogFragmentDeclaration",
      Ds = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogInfos.y;float fogEnd=vFogInfos.z;float fogDensity=vFogInfos.w;float fogDistance=length(vFogDistance);if (FOGMODE_LINEAR==vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);}\nelse if (FOGMODE_EXP==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDensity);}\nelse if (FOGMODE_EXP2==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDistance*fogDensity*fogDensity);}\nreturn clamp(fogCoeff,0.0,1.0);}\n#endif\n";
    Ts.d.IncludesShadersStore[ws] || (Ts.d.IncludesShadersStore[ws] = Ds);
    const Ks = {
      name: ws,
      shader: Ds
    }
  },
  55402: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      colorPixelShader: () => Hs
    });
    var Ts = fs(42261),
      ws = fs(55011),
      Ds = fs(55019),
      Ks = fs(55024),
      ls = fs(55057);
    const Fs = "colorPixelShader",
      vs = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vec4 vColor;\n#else\nuniform vec4 color;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\n#include<clipPlaneFragment>\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\ngl_FragColor=vColor;\n#else\ngl_FragColor=color;\n#endif\n#include<fogFragment>(color,gl_FragColor)\n#define CUSTOM_FRAGMENT_MAIN_END\n}";
    Ts.d.ShadersStore[Fs] || (Ts.d.ShadersStore[Fs] = vs);
    const Us = [ws.c, Ds.d, Ks.b, ls.b];
    for (const as of Us) Ts.d.IncludesShadersStore[as.name] || (Ts.d.IncludesShadersStore[as.name] = as.shader);
    const Hs = {
      name: Fs,
      shader: vs
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);