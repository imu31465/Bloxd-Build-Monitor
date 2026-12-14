export const id = 378;
export const ids = [378];
export const modules = {
  55361: (pp, op, gp) => {
    gp.d(op, {
      c: () => Op
    });
    var Zp = gp(42170);
    const Tp = "clipPlaneFragment",
      zp = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistance2>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE3\nelse if (fClipDistance3>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE4\nelse if (fClipDistance4>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE5\nelse if (fClipDistance5>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE6\nelse if (fClipDistance6>0.0)\n{discard;}\n#endif\n";
    Zp.d.IncludesShadersStore[Tp] || (Zp.d.IncludesShadersStore[Tp] = zp);
    const Op = {
      name: Tp,
      shader: zp
    }
  },
  55348: (pp, op, gp) => {
    gp.d(op, {
      d: () => Op
    });
    var Zp = gp(42170);
    const Tp = "clipPlaneFragmentDeclaration",
      zp = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClipDistance5;\n#endif\n#ifdef CLIPPLANE6\nvarying float fClipDistance6;\n#endif\n";
    Zp.d.IncludesShadersStore[Tp] || (Zp.d.IncludesShadersStore[Tp] = zp);
    const Op = {
      name: Tp,
      shader: zp
    }
  },
  55371: (pp, op, gp) => {
    gp.d(op, {
      b: () => Op
    });
    var Zp = gp(42170);
    const Tp = "fogFragment",
      zp = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
    Zp.d.IncludesShadersStore[Tp] || (Zp.d.IncludesShadersStore[Tp] = zp);
    const Op = {
      name: Tp,
      shader: zp
    }
  },
  55356: (pp, op, gp) => {
    gp.d(op, {
      d: () => Op
    });
    var Zp = gp(42170);
    const Tp = "fogFragmentDeclaration",
      zp = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogInfos.y;float fogEnd=vFogInfos.z;float fogDensity=vFogInfos.w;float fogDistance=length(vFogDistance);if (FOGMODE_LINEAR==vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);}\nelse if (FOGMODE_EXP==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDensity);}\nelse if (FOGMODE_EXP2==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDistance*fogDensity*fogDensity);}\nreturn clamp(fogCoeff,0.0,1.0);}\n#endif\n";
    Zp.d.IncludesShadersStore[Tp] || (Zp.d.IncludesShadersStore[Tp] = zp);
    const Op = {
      name: Tp,
      shader: zp
    }
  },
  55546: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      colorPixelShader: () => lp
    });
    var Zp = gp(42170),
      Tp = gp(55348),
      zp = gp(55356),
      Op = gp(55361),
      Dp = gp(55371);
    const ap = "colorPixelShader",
      Bp = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vec4 vColor;\n#else\nuniform vec4 color;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\n#include<clipPlaneFragment>\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\ngl_FragColor=vColor;\n#else\ngl_FragColor=color;\n#endif\n#include<fogFragment>(color,gl_FragColor)\n#define CUSTOM_FRAGMENT_MAIN_END\n}";
    Zp.d.ShadersStore[ap] || (Zp.d.ShadersStore[ap] = Bp);
    const Ip = [Tp.d, zp.d, Op.c, Dp.b];
    for (const bp of Ip) Zp.d.IncludesShadersStore[bp.name] || (Zp.d.IncludesShadersStore[bp.name] = bp.shader);
    const lp = {
      name: ap,
      shader: Bp
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);