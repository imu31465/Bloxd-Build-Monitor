export const id = 694;
export const ids = [694];
export const modules = {
  58235: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => SP
    });
    var AP = RP(44399);
    const fP = "clipPlaneFragment",
      sP = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistance2>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE3\nelse if (fClipDistance3>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE4\nelse if (fClipDistance4>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE5\nelse if (fClipDistance5>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE6\nelse if (fClipDistance6>0.0)\n{discard;}\n#endif\n";
    AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
    const SP = {
      name: fP,
      shader: sP
    }
  },
  58226: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => SP
    });
    var AP = RP(44399);
    const fP = "clipPlaneFragmentDeclaration",
      sP = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClipDistance5;\n#endif\n#ifdef CLIPPLANE6\nvarying float fClipDistance6;\n#endif\n";
    AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
    const SP = {
      name: fP,
      shader: sP
    }
  },
  58274: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => SP
    });
    var AP = RP(44399);
    const fP = "fogFragment",
      sP = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
    AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
    const SP = {
      name: fP,
      shader: sP
    }
  },
  58231: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => SP
    });
    var AP = RP(44399);
    const fP = "fogFragmentDeclaration",
      sP = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogInfos.y;float fogEnd=vFogInfos.z;float fogDensity=vFogInfos.w;float fogDistance=length(vFogDistance);if (FOGMODE_LINEAR==vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);}\nelse if (FOGMODE_EXP==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDensity);}\nelse if (FOGMODE_EXP2==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDistance*fogDensity*fogDensity);}\nreturn clamp(fogCoeff,0.0,1.0);}\n#endif\n";
    AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
    const SP = {
      name: fP,
      shader: sP
    }
  },
  58601: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      colorPixelShader: () => gP
    });
    var AP = RP(44399),
      fP = RP(58226),
      sP = RP(58231),
      SP = RP(58235),
      GP = RP(58274);
    const lP = "colorPixelShader",
      wP = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vec4 vColor;\n#else\nuniform vec4 color;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\n#include<clipPlaneFragment>\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\ngl_FragColor=vColor;\n#else\ngl_FragColor=color;\n#endif\n#include<fogFragment>(color,gl_FragColor)\n#define CUSTOM_FRAGMENT_MAIN_END\n}";
    AP.c.ShadersStore[lP] || (AP.c.ShadersStore[lP] = wP);
    const IP = [fP.b, sP.d, SP.b, GP.c];
    for (const jP of IP) AP.c.IncludesShadersStore[jP.name] || (AP.c.IncludesShadersStore[jP.name] = jP.shader);
    const gP = {
      name: lP,
      shader: wP
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);