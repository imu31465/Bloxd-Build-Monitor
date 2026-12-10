export const id = 350;
export const ids = [350];
export const modules = {
  53980: (ff, tf, If) => {
    If.d(tf, {
      c: () => nf
    });
    var bf = If(41197);
    const ef = "clipPlaneFragment",
      Lf = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistance2>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE3\nelse if (fClipDistance3>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE4\nelse if (fClipDistance4>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE5\nelse if (fClipDistance5>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE6\nelse if (fClipDistance6>0.0)\n{discard;}\n#endif\n";
    bf.b.IncludesShadersStore[ef] || (bf.b.IncludesShadersStore[ef] = Lf);
    const nf = {
      name: ef,
      shader: Lf
    }
  },
  53971: (ff, tf, If) => {
    If.d(tf, {
      d: () => nf
    });
    var bf = If(41197);
    const ef = "clipPlaneFragmentDeclaration",
      Lf = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClipDistance5;\n#endif\n#ifdef CLIPPLANE6\nvarying float fClipDistance6;\n#endif\n";
    bf.b.IncludesShadersStore[ef] || (bf.b.IncludesShadersStore[ef] = Lf);
    const nf = {
      name: ef,
      shader: Lf
    }
  },
  53986: (ff, tf, If) => {
    If.d(tf, {
      b: () => nf
    });
    var bf = If(41197);
    const ef = "fogFragment",
      Lf = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
    bf.b.IncludesShadersStore[ef] || (bf.b.IncludesShadersStore[ef] = Lf);
    const nf = {
      name: ef,
      shader: Lf
    }
  },
  53978: (ff, tf, If) => {
    If.d(tf, {
      c: () => nf
    });
    var bf = If(41197);
    const ef = "fogFragmentDeclaration",
      Lf = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogInfos.y;float fogEnd=vFogInfos.z;float fogDensity=vFogInfos.w;float fogDistance=length(vFogDistance);if (FOGMODE_LINEAR==vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);}\nelse if (FOGMODE_EXP==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDensity);}\nelse if (FOGMODE_EXP2==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDistance*fogDensity*fogDensity);}\nreturn clamp(fogCoeff,0.0,1.0);}\n#endif\n";
    bf.b.IncludesShadersStore[ef] || (bf.b.IncludesShadersStore[ef] = Lf);
    const nf = {
      name: ef,
      shader: Lf
    }
  },
  54198: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      colorPixelShader: () => Df
    });
    var bf = If(41197),
      ef = If(53971),
      Lf = If(53978),
      nf = If(53980),
      Ef = If(53986);
    const af = "colorPixelShader",
      df = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vec4 vColor;\n#else\nuniform vec4 color;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\n#include<clipPlaneFragment>\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\ngl_FragColor=vColor;\n#else\ngl_FragColor=color;\n#endif\n#include<fogFragment>(color,gl_FragColor)\n#define CUSTOM_FRAGMENT_MAIN_END\n}";
    bf.b.ShadersStore[af] || (bf.b.ShadersStore[af] = df);
    const sf = [ef.d, Lf.c, nf.c, Ef.b];
    for (const zf of sf) bf.b.IncludesShadersStore[zf.name] || (bf.b.IncludesShadersStore[zf.name] = zf.shader);
    const Df = {
      name: af,
      shader: df
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);