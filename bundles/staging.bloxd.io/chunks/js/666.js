export const id = 666;
export const ids = [666];
export const modules = {
  55446: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Cr
    });
    var pr = tr(42634);
    const sr = "clipPlaneFragment",
      Kr = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistance2>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE3\nelse if (fClipDistance3>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE4\nelse if (fClipDistance4>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE5\nelse if (fClipDistance5>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE6\nelse if (fClipDistance6>0.0)\n{discard;}\n#endif\n";
    pr.b.IncludesShadersStore[sr] || (pr.b.IncludesShadersStore[sr] = Kr);
    const Cr = {
      name: sr,
      shader: Kr
    }
  },
  55433: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Cr
    });
    var pr = tr(42634);
    const sr = "clipPlaneFragmentDeclaration",
      Kr = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClipDistance5;\n#endif\n#ifdef CLIPPLANE6\nvarying float fClipDistance6;\n#endif\n";
    pr.b.IncludesShadersStore[sr] || (pr.b.IncludesShadersStore[sr] = Kr);
    const Cr = {
      name: sr,
      shader: Kr
    }
  },
  55472: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Cr
    });
    var pr = tr(42634);
    const sr = "fogFragment",
      Kr = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
    pr.b.IncludesShadersStore[sr] || (pr.b.IncludesShadersStore[sr] = Kr);
    const Cr = {
      name: sr,
      shader: Kr
    }
  },
  55442: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Cr
    });
    var pr = tr(42634);
    const sr = "fogFragmentDeclaration",
      Kr = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogInfos.y;float fogEnd=vFogInfos.z;float fogDensity=vFogInfos.w;float fogDistance=length(vFogDistance);if (FOGMODE_LINEAR==vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);}\nelse if (FOGMODE_EXP==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDensity);}\nelse if (FOGMODE_EXP2==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDistance*fogDensity*fogDensity);}\nreturn clamp(fogCoeff,0.0,1.0);}\n#endif\n";
    pr.b.IncludesShadersStore[sr] || (pr.b.IncludesShadersStore[sr] = Kr);
    const Cr = {
      name: sr,
      shader: Kr
    }
  },
  55826: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      colorPixelShader: () => Nr
    });
    var pr = tr(42634),
      sr = tr(55433),
      Kr = tr(55442),
      Cr = tr(55446),
      br = tr(55472);
    const kr = "colorPixelShader",
      Sr = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vec4 vColor;\n#else\nuniform vec4 color;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\n#include<clipPlaneFragment>\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\ngl_FragColor=vColor;\n#else\ngl_FragColor=color;\n#endif\n#include<fogFragment>(color,gl_FragColor)\n#define CUSTOM_FRAGMENT_MAIN_END\n}";
    pr.b.ShadersStore[kr] || (pr.b.ShadersStore[kr] = Sr);
    const Rr = [sr.c, Kr.e, Cr.e, br.b];
    for (const yr of Rr) pr.b.IncludesShadersStore[yr.name] || (pr.b.IncludesShadersStore[yr.name] = yr.shader);
    const Nr = {
      name: kr,
      shader: Sr
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);