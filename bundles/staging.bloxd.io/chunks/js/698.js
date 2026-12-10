export const id = 698;
export const ids = [698];
export const modules = {
  58054: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Es
    });
    var us = Gs(44377);
    const ns = "clipPlaneFragment",
      cs = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistance2>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE3\nelse if (fClipDistance3>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE4\nelse if (fClipDistance4>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE5\nelse if (fClipDistance5>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE6\nelse if (fClipDistance6>0.0)\n{discard;}\n#endif\n";
    us.e.IncludesShadersStore[ns] || (us.e.IncludesShadersStore[ns] = cs);
    const Es = {
      name: ns,
      shader: cs
    }
  },
  58047: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Es
    });
    var us = Gs(44377);
    const ns = "clipPlaneFragmentDeclaration",
      cs = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClipDistance5;\n#endif\n#ifdef CLIPPLANE6\nvarying float fClipDistance6;\n#endif\n";
    us.e.IncludesShadersStore[ns] || (us.e.IncludesShadersStore[ns] = cs);
    const Es = {
      name: ns,
      shader: cs
    }
  },
  58090: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Es
    });
    var us = Gs(44377);
    const ns = "fogFragment",
      cs = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
    us.e.IncludesShadersStore[ns] || (us.e.IncludesShadersStore[ns] = cs);
    const Es = {
      name: ns,
      shader: cs
    }
  },
  58050: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Es
    });
    var us = Gs(44377);
    const ns = "fogFragmentDeclaration",
      cs = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogInfos.y;float fogEnd=vFogInfos.z;float fogDensity=vFogInfos.w;float fogDistance=length(vFogDistance);if (FOGMODE_LINEAR==vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);}\nelse if (FOGMODE_EXP==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDensity);}\nelse if (FOGMODE_EXP2==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDistance*fogDensity*fogDensity);}\nreturn clamp(fogCoeff,0.0,1.0);}\n#endif\n";
    us.e.IncludesShadersStore[ns] || (us.e.IncludesShadersStore[ns] = cs);
    const Es = {
      name: ns,
      shader: cs
    }
  },
  58438: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      colorPixelShader: () => Us
    });
    var us = Gs(44377),
      ns = Gs(58047),
      cs = Gs(58050),
      Es = Gs(58054),
      Ks = Gs(58090);
    const bs = "colorPixelShader",
      os = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vec4 vColor;\n#else\nuniform vec4 color;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\n#include<clipPlaneFragment>\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\ngl_FragColor=vColor;\n#else\ngl_FragColor=color;\n#endif\n#include<fogFragment>(color,gl_FragColor)\n#define CUSTOM_FRAGMENT_MAIN_END\n}";
    us.e.ShadersStore[bs] || (us.e.ShadersStore[bs] = os);
    const Zs = [ns.b, cs.b, Es.e, Ks.d];
    for (const Ps of Zs) us.e.IncludesShadersStore[Ps.name] || (us.e.IncludesShadersStore[Ps.name] = Ps.shader);
    const Us = {
      name: bs,
      shader: os
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);