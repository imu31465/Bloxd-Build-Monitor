export const id = 694;
export const ids = [694];
export const modules = {
  57968: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Re
    });
    var le = je(44284);
    const Me = "clipPlaneFragment",
      ae = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistance2>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE3\nelse if (fClipDistance3>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE4\nelse if (fClipDistance4>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE5\nelse if (fClipDistance5>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE6\nelse if (fClipDistance6>0.0)\n{discard;}\n#endif\n";
    le.d.IncludesShadersStore[Me] || (le.d.IncludesShadersStore[Me] = ae);
    const Re = {
      name: Me,
      shader: ae
    }
  },
  57956: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Re
    });
    var le = je(44284);
    const Me = "clipPlaneFragmentDeclaration",
      ae = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClipDistance5;\n#endif\n#ifdef CLIPPLANE6\nvarying float fClipDistance6;\n#endif\n";
    le.d.IncludesShadersStore[Me] || (le.d.IncludesShadersStore[Me] = ae);
    const Re = {
      name: Me,
      shader: ae
    }
  },
  58005: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Re
    });
    var le = je(44284);
    const Me = "fogFragment",
      ae = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
    le.d.IncludesShadersStore[Me] || (le.d.IncludesShadersStore[Me] = ae);
    const Re = {
      name: Me,
      shader: ae
    }
  },
  57965: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Re
    });
    var le = je(44284);
    const Me = "fogFragmentDeclaration",
      ae = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogInfos.y;float fogEnd=vFogInfos.z;float fogDensity=vFogInfos.w;float fogDistance=length(vFogDistance);if (FOGMODE_LINEAR==vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);}\nelse if (FOGMODE_EXP==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDensity);}\nelse if (FOGMODE_EXP2==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDistance*fogDensity*fogDensity);}\nreturn clamp(fogCoeff,0.0,1.0);}\n#endif\n";
    le.d.IncludesShadersStore[Me] || (le.d.IncludesShadersStore[Me] = ae);
    const Re = {
      name: Me,
      shader: ae
    }
  },
  58346: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      colorPixelShader: () => Ke
    });
    var le = je(44284),
      Me = je(57956),
      ae = je(57965),
      Re = je(57968),
      ne = je(58005);
    const Ye = "colorPixelShader",
      re = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vec4 vColor;\n#else\nuniform vec4 color;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\n#include<clipPlaneFragment>\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\ngl_FragColor=vColor;\n#else\ngl_FragColor=color;\n#endif\n#include<fogFragment>(color,gl_FragColor)\n#define CUSTOM_FRAGMENT_MAIN_END\n}";
    le.d.ShadersStore[Ye] || (le.d.ShadersStore[Ye] = re);
    const oe = [Me.e, ae.c, Re.e, ne.d];
    for (const ie of oe) le.d.IncludesShadersStore[ie.name] || (le.d.IncludesShadersStore[ie.name] = ie.shader);
    const Ke = {
      name: Ye,
      shader: re
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);