export const id = 355;
export const ids = [355];
export const modules = {
  54171: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Bx
    });
    var Kx = Hx(41401);
    const rx = "clipPlaneFragment",
      vx = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistance2>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE3\nelse if (fClipDistance3>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE4\nelse if (fClipDistance4>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE5\nelse if (fClipDistance5>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE6\nelse if (fClipDistance6>0.0)\n{discard;}\n#endif\n";
    Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
    const Bx = {
      name: rx,
      shader: vx
    }
  },
  54158: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Bx
    });
    var Kx = Hx(41401);
    const rx = "clipPlaneFragmentDeclaration",
      vx = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClipDistance5;\n#endif\n#ifdef CLIPPLANE6\nvarying float fClipDistance6;\n#endif\n";
    Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
    const Bx = {
      name: rx,
      shader: vx
    }
  },
  54185: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Bx
    });
    var Kx = Hx(41401);
    const rx = "fogFragment",
      vx = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
    Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
    const Bx = {
      name: rx,
      shader: vx
    }
  },
  54164: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => Bx
    });
    var Kx = Hx(41401);
    const rx = "fogFragmentDeclaration",
      vx = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogInfos.y;float fogEnd=vFogInfos.z;float fogDensity=vFogInfos.w;float fogDistance=length(vFogDistance);if (FOGMODE_LINEAR==vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);}\nelse if (FOGMODE_EXP==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDensity);}\nelse if (FOGMODE_EXP2==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDistance*fogDensity*fogDensity);}\nreturn clamp(fogCoeff,0.0,1.0);}\n#endif\n";
    Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
    const Bx = {
      name: rx,
      shader: vx
    }
  },
  54373: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      colorPixelShader: () => px
    });
    var Kx = Hx(41401),
      rx = Hx(54158),
      vx = Hx(54164),
      Bx = Hx(54171),
      ox = Hx(54185);
    const fx = "colorPixelShader",
      cx = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vec4 vColor;\n#else\nuniform vec4 color;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\n#include<clipPlaneFragment>\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\ngl_FragColor=vColor;\n#else\ngl_FragColor=color;\n#endif\n#include<fogFragment>(color,gl_FragColor)\n#define CUSTOM_FRAGMENT_MAIN_END\n}";
    Kx.d.ShadersStore[fx] || (Kx.d.ShadersStore[fx] = cx);
    const Tx = [rx.c, vx.e, Bx.d, ox.b];
    for (const hx of Tx) Kx.d.IncludesShadersStore[hx.name] || (Kx.d.IncludesShadersStore[hx.name] = hx.shader);
    const px = {
      name: fx,
      shader: cx
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);