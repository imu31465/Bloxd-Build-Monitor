export const id = 397;
export const ids = [397];
export const modules = {
  56066: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => wk
    });
    var rk = jk(43187);
    const Yk = "clipPlaneFragment",
      Qk = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistance2>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE3\nelse if (fClipDistance3>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE4\nelse if (fClipDistance4>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE5\nelse if (fClipDistance5>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE6\nelse if (fClipDistance6>0.0)\n{discard;}\n#endif\n";
    rk.e.IncludesShadersStore[Yk] || (rk.e.IncludesShadersStore[Yk] = Qk);
    const wk = {
      name: Yk,
      shader: Qk
    }
  },
  56054: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => wk
    });
    var rk = jk(43187);
    const Yk = "clipPlaneFragmentDeclaration",
      Qk = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClipDistance5;\n#endif\n#ifdef CLIPPLANE6\nvarying float fClipDistance6;\n#endif\n";
    rk.e.IncludesShadersStore[Yk] || (rk.e.IncludesShadersStore[Yk] = Qk);
    const wk = {
      name: Yk,
      shader: Qk
    }
  },
  56080: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => wk
    });
    var rk = jk(43187);
    const Yk = "fogFragment",
      Qk = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
    rk.e.IncludesShadersStore[Yk] || (rk.e.IncludesShadersStore[Yk] = Qk);
    const wk = {
      name: Yk,
      shader: Qk
    }
  },
  56063: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => wk
    });
    var rk = jk(43187);
    const Yk = "fogFragmentDeclaration",
      Qk = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogInfos.y;float fogEnd=vFogInfos.z;float fogDensity=vFogInfos.w;float fogDistance=length(vFogDistance);if (FOGMODE_LINEAR==vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);}\nelse if (FOGMODE_EXP==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDensity);}\nelse if (FOGMODE_EXP2==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDistance*fogDensity*fogDensity);}\nreturn clamp(fogCoeff,0.0,1.0);}\n#endif\n";
    rk.e.IncludesShadersStore[Yk] || (rk.e.IncludesShadersStore[Yk] = Qk);
    const wk = {
      name: Yk,
      shader: Qk
    }
  },
  56275: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      colorPixelShader: () => Ak
    });
    var rk = jk(43187),
      Yk = jk(56054),
      Qk = jk(56063),
      wk = jk(56066),
      Tk = jk(56080);
    const ck = "colorPixelShader",
      yk = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vec4 vColor;\n#else\nuniform vec4 color;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\n#include<clipPlaneFragment>\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\ngl_FragColor=vColor;\n#else\ngl_FragColor=color;\n#endif\n#include<fogFragment>(color,gl_FragColor)\n#define CUSTOM_FRAGMENT_MAIN_END\n}";
    rk.e.ShadersStore[ck] || (rk.e.ShadersStore[ck] = yk);
    const Uk = [Yk.c, Qk.d, wk.d, Tk.e];
    for (const Ck of Uk) rk.e.IncludesShadersStore[Ck.name] || (rk.e.IncludesShadersStore[Ck.name] = Ck.shader);
    const Ak = {
      name: ck,
      shader: yk
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);