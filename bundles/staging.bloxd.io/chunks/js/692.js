export const id = 692;
export const ids = [692];
export const modules = {
  57580: (xx, px, gx) => {
    gx.d(px, {
      e: () => bx
    });
    var Zx = gx(43975);
    const Px = "clipPlaneFragment",
      Ux = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistance2>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE3\nelse if (fClipDistance3>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE4\nelse if (fClipDistance4>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE5\nelse if (fClipDistance5>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE6\nelse if (fClipDistance6>0.0)\n{discard;}\n#endif\n";
    Zx.e.IncludesShadersStore[Px] || (Zx.e.IncludesShadersStore[Px] = Ux);
    const bx = {
      name: Px,
      shader: Ux
    }
  },
  57562: (xx, px, gx) => {
    gx.d(px, {
      d: () => bx
    });
    var Zx = gx(43975);
    const Px = "clipPlaneFragmentDeclaration",
      Ux = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClipDistance5;\n#endif\n#ifdef CLIPPLANE6\nvarying float fClipDistance6;\n#endif\n";
    Zx.e.IncludesShadersStore[Px] || (Zx.e.IncludesShadersStore[Px] = Ux);
    const bx = {
      name: Px,
      shader: Ux
    }
  },
  57619: (xx, px, gx) => {
    gx.d(px, {
      e: () => bx
    });
    var Zx = gx(43975);
    const Px = "fogFragment",
      Ux = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
    Zx.e.IncludesShadersStore[Px] || (Zx.e.IncludesShadersStore[Px] = Ux);
    const bx = {
      name: Px,
      shader: Ux
    }
  },
  57571: (xx, px, gx) => {
    gx.d(px, {
      e: () => bx
    });
    var Zx = gx(43975);
    const Px = "fogFragmentDeclaration",
      Ux = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogInfos.y;float fogEnd=vFogInfos.z;float fogDensity=vFogInfos.w;float fogDistance=length(vFogDistance);if (FOGMODE_LINEAR==vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);}\nelse if (FOGMODE_EXP==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDensity);}\nelse if (FOGMODE_EXP2==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDistance*fogDensity*fogDensity);}\nreturn clamp(fogCoeff,0.0,1.0);}\n#endif\n";
    Zx.e.IncludesShadersStore[Px] || (Zx.e.IncludesShadersStore[Px] = Ux);
    const bx = {
      name: Px,
      shader: Ux
    }
  },
  57992: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      colorPixelShader: () => sx
    });
    var Zx = gx(43975),
      Px = gx(57562),
      Ux = gx(57571),
      bx = gx(57580),
      Fx = gx(57619);
    const fx = "colorPixelShader",
      zx = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vec4 vColor;\n#else\nuniform vec4 color;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\n#include<clipPlaneFragment>\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\ngl_FragColor=vColor;\n#else\ngl_FragColor=color;\n#endif\n#include<fogFragment>(color,gl_FragColor)\n#define CUSTOM_FRAGMENT_MAIN_END\n}";
    Zx.e.ShadersStore[fx] || (Zx.e.ShadersStore[fx] = zx);
    const kx = [Px.d, Ux.e, bx.e, Fx.e];
    for (const ax of kx) Zx.e.IncludesShadersStore[ax.name] || (Zx.e.IncludesShadersStore[ax.name] = ax.shader);
    const sx = {
      name: fx,
      shader: zx
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);