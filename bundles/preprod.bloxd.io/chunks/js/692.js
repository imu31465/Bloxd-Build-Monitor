export const id = 692;
export const ids = [692];
export const modules = {
  57779: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Sb
    });
    var Yb = Qb(44028);
    const Vb = "clipPlaneFragment",
      Hb = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistance2>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE3\nelse if (fClipDistance3>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE4\nelse if (fClipDistance4>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE5\nelse if (fClipDistance5>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE6\nelse if (fClipDistance6>0.0)\n{discard;}\n#endif\n";
    Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
    const Sb = {
      name: Vb,
      shader: Hb
    }
  },
  57767: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Sb
    });
    var Yb = Qb(44028);
    const Vb = "clipPlaneFragmentDeclaration",
      Hb = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClipDistance5;\n#endif\n#ifdef CLIPPLANE6\nvarying float fClipDistance6;\n#endif\n";
    Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
    const Sb = {
      name: Vb,
      shader: Hb
    }
  },
  57819: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Sb
    });
    var Yb = Qb(44028);
    const Vb = "fogFragment",
      Hb = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
    Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
    const Sb = {
      name: Vb,
      shader: Hb
    }
  },
  57772: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Sb
    });
    var Yb = Qb(44028);
    const Vb = "fogFragmentDeclaration",
      Hb = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogInfos.y;float fogEnd=vFogInfos.z;float fogDensity=vFogInfos.w;float fogDistance=length(vFogDistance);if (FOGMODE_LINEAR==vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);}\nelse if (FOGMODE_EXP==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDensity);}\nelse if (FOGMODE_EXP2==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDistance*fogDensity*fogDensity);}\nreturn clamp(fogCoeff,0.0,1.0);}\n#endif\n";
    Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
    const Sb = {
      name: Vb,
      shader: Hb
    }
  },
  58164: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      colorPixelShader: () => Fb
    });
    var Yb = Qb(44028),
      Vb = Qb(57767),
      Hb = Qb(57772),
      Sb = Qb(57779),
      rb = Qb(57819);
    const fb = "colorPixelShader",
      mb = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vec4 vColor;\n#else\nuniform vec4 color;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\n#include<clipPlaneFragment>\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\ngl_FragColor=vColor;\n#else\ngl_FragColor=color;\n#endif\n#include<fogFragment>(color,gl_FragColor)\n#define CUSTOM_FRAGMENT_MAIN_END\n}";
    Yb.e.ShadersStore[fb] || (Yb.e.ShadersStore[fb] = mb);
    const Ab = [Vb.d, Hb.b, Sb.b, rb.d];
    for (const wb of Ab) Yb.e.IncludesShadersStore[wb.name] || (Yb.e.IncludesShadersStore[wb.name] = wb.shader);
    const Fb = {
      name: fb,
      shader: mb
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);