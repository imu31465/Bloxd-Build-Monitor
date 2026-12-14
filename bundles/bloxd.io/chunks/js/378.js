export const id = 378;
export const ids = [378];
export const modules = {
  55533: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => qY
    });
    var lY = bY(42448);
    const HY = "clipPlaneFragment",
      vY = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistance2>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE3\nelse if (fClipDistance3>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE4\nelse if (fClipDistance4>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE5\nelse if (fClipDistance5>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE6\nelse if (fClipDistance6>0.0)\n{discard;}\n#endif\n";
    lY.c.IncludesShadersStore[HY] || (lY.c.IncludesShadersStore[HY] = vY);
    const qY = {
      name: HY,
      shader: vY
    }
  },
  55527: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => qY
    });
    var lY = bY(42448);
    const HY = "clipPlaneFragmentDeclaration",
      vY = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClipDistance5;\n#endif\n#ifdef CLIPPLANE6\nvarying float fClipDistance6;\n#endif\n";
    lY.c.IncludesShadersStore[HY] || (lY.c.IncludesShadersStore[HY] = vY);
    const qY = {
      name: HY,
      shader: vY
    }
  },
  55542: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => qY
    });
    var lY = bY(42448);
    const HY = "fogFragment",
      vY = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
    lY.c.IncludesShadersStore[HY] || (lY.c.IncludesShadersStore[HY] = vY);
    const qY = {
      name: HY,
      shader: vY
    }
  },
  55530: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => qY
    });
    var lY = bY(42448);
    const HY = "fogFragmentDeclaration",
      vY = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogInfos.y;float fogEnd=vFogInfos.z;float fogDensity=vFogInfos.w;float fogDistance=length(vFogDistance);if (FOGMODE_LINEAR==vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);}\nelse if (FOGMODE_EXP==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDensity);}\nelse if (FOGMODE_EXP2==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDistance*fogDensity*fogDensity);}\nreturn clamp(fogCoeff,0.0,1.0);}\n#endif\n";
    lY.c.IncludesShadersStore[HY] || (lY.c.IncludesShadersStore[HY] = vY);
    const qY = {
      name: HY,
      shader: vY
    }
  },
  55747: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      colorPixelShader: () => ZY
    });
    var lY = bY(42448),
      HY = bY(55527),
      vY = bY(55530),
      qY = bY(55533),
      BY = bY(55542);
    const VY = "colorPixelShader",
      yY = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vec4 vColor;\n#else\nuniform vec4 color;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\n#include<clipPlaneFragment>\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\ngl_FragColor=vColor;\n#else\ngl_FragColor=color;\n#endif\n#include<fogFragment>(color,gl_FragColor)\n#define CUSTOM_FRAGMENT_MAIN_END\n}";
    lY.c.ShadersStore[VY] || (lY.c.ShadersStore[VY] = yY);
    const pY = [HY.d, vY.c, qY.e, BY.b];
    for (const fY of pY) lY.c.IncludesShadersStore[fY.name] || (lY.c.IncludesShadersStore[fY.name] = fY.shader);
    const ZY = {
      name: VY,
      shader: yY
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);