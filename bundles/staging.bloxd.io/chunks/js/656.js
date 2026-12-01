export const id = 656;
export const ids = [656];
export const modules = {
  55552: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => cx
    });
    var rx = Ox(42569);
    const Kx = "clipPlaneFragment",
      hx = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistance2>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE3\nelse if (fClipDistance3>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE4\nelse if (fClipDistance4>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE5\nelse if (fClipDistance5>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE6\nelse if (fClipDistance6>0.0)\n{discard;}\n#endif\n";
    rx.d.IncludesShadersStore[Kx] || (rx.d.IncludesShadersStore[Kx] = hx);
    const cx = {
      name: Kx,
      shader: hx
    }
  },
  55541: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => cx
    });
    var rx = Ox(42569);
    const Kx = "clipPlaneFragmentDeclaration",
      hx = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClipDistance5;\n#endif\n#ifdef CLIPPLANE6\nvarying float fClipDistance6;\n#endif\n";
    rx.d.IncludesShadersStore[Kx] || (rx.d.IncludesShadersStore[Kx] = hx);
    const cx = {
      name: Kx,
      shader: hx
    }
  },
  55588: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => cx
    });
    var rx = Ox(42569);
    const Kx = "fogFragment",
      hx = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
    rx.d.IncludesShadersStore[Kx] || (rx.d.IncludesShadersStore[Kx] = hx);
    const cx = {
      name: Kx,
      shader: hx
    }
  },
  55547: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => cx
    });
    var rx = Ox(42569);
    const Kx = "fogFragmentDeclaration",
      hx = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogInfos.y;float fogEnd=vFogInfos.z;float fogDensity=vFogInfos.w;float fogDistance=length(vFogDistance);if (FOGMODE_LINEAR==vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);}\nelse if (FOGMODE_EXP==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDensity);}\nelse if (FOGMODE_EXP2==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDistance*fogDensity*fogDensity);}\nreturn clamp(fogCoeff,0.0,1.0);}\n#endif\n";
    rx.d.IncludesShadersStore[Kx] || (rx.d.IncludesShadersStore[Kx] = hx);
    const cx = {
      name: Kx,
      shader: hx
    }
  },
  55974: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      colorPixelShader: () => ox
    });
    var rx = Ox(42569),
      Kx = Ox(55541),
      hx = Ox(55547),
      cx = Ox(55552),
      Jx = Ox(55588);
    const tx = "colorPixelShader",
      Sx = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vec4 vColor;\n#else\nuniform vec4 color;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\n#include<clipPlaneFragment>\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\ngl_FragColor=vColor;\n#else\ngl_FragColor=color;\n#endif\n#include<fogFragment>(color,gl_FragColor)\n#define CUSTOM_FRAGMENT_MAIN_END\n}";
    rx.d.ShadersStore[tx] || (rx.d.ShadersStore[tx] = Sx);
    const Dx = [Kx.c, hx.e, cx.c, Jx.b];
    for (const ix of Dx) rx.d.IncludesShadersStore[ix.name] || (rx.d.IncludesShadersStore[ix.name] = ix.shader);
    const ox = {
      name: tx,
      shader: Sx
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);