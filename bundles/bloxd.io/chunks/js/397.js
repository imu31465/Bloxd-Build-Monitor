export const id = 397;
export const ids = [397];
export const modules = {
  56164: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => jw
    });
    var Fw = Uw(42936);
    const Dw = "clipPlaneFragment",
      uw = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistance2>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE3\nelse if (fClipDistance3>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE4\nelse if (fClipDistance4>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE5\nelse if (fClipDistance5>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE6\nelse if (fClipDistance6>0.0)\n{discard;}\n#endif\n";
    Fw.d.IncludesShadersStore[Dw] || (Fw.d.IncludesShadersStore[Dw] = uw);
    const jw = {
      name: Dw,
      shader: uw
    }
  },
  56147: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => jw
    });
    var Fw = Uw(42936);
    const Dw = "clipPlaneFragmentDeclaration",
      uw = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClipDistance5;\n#endif\n#ifdef CLIPPLANE6\nvarying float fClipDistance6;\n#endif\n";
    Fw.d.IncludesShadersStore[Dw] || (Fw.d.IncludesShadersStore[Dw] = uw);
    const jw = {
      name: Dw,
      shader: uw
    }
  },
  56174: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => jw
    });
    var Fw = Uw(42936);
    const Dw = "fogFragment",
      uw = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
    Fw.d.IncludesShadersStore[Dw] || (Fw.d.IncludesShadersStore[Dw] = uw);
    const jw = {
      name: Dw,
      shader: uw
    }
  },
  56156: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => jw
    });
    var Fw = Uw(42936);
    const Dw = "fogFragmentDeclaration",
      uw = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogInfos.y;float fogEnd=vFogInfos.z;float fogDensity=vFogInfos.w;float fogDistance=length(vFogDistance);if (FOGMODE_LINEAR==vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);}\nelse if (FOGMODE_EXP==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDensity);}\nelse if (FOGMODE_EXP2==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDistance*fogDensity*fogDensity);}\nreturn clamp(fogCoeff,0.0,1.0);}\n#endif\n";
    Fw.d.IncludesShadersStore[Dw] || (Fw.d.IncludesShadersStore[Dw] = uw);
    const jw = {
      name: Dw,
      shader: uw
    }
  },
  56371: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      colorPixelShader: () => tw
    });
    var Fw = Uw(42936),
      Dw = Uw(56147),
      uw = Uw(56156),
      jw = Uw(56164),
      pw = Uw(56174);
    const ow = "colorPixelShader",
      Lw = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vec4 vColor;\n#else\nuniform vec4 color;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\n#include<clipPlaneFragment>\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\ngl_FragColor=vColor;\n#else\ngl_FragColor=color;\n#endif\n#include<fogFragment>(color,gl_FragColor)\n#define CUSTOM_FRAGMENT_MAIN_END\n}";
    Fw.d.ShadersStore[ow] || (Fw.d.ShadersStore[ow] = Lw);
    const Kw = [Dw.c, uw.d, jw.e, pw.b];
    for (const ew of Kw) Fw.d.IncludesShadersStore[ew.name] || (Fw.d.IncludesShadersStore[ew.name] = ew.shader);
    const tw = {
      name: ow,
      shader: Lw
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);