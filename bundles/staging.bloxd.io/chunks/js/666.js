export const id = 666;
export const ids = [666];
export const modules = {
  55859: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ne
    });
    var Be = Pe(42872);
    const fe = "clipPlaneFragment",
      Ee = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistance2>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE3\nelse if (fClipDistance3>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE4\nelse if (fClipDistance4>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE5\nelse if (fClipDistance5>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE6\nelse if (fClipDistance6>0.0)\n{discard;}\n#endif\n";
    Be.d.IncludesShadersStore[fe] || (Be.d.IncludesShadersStore[fe] = Ee);
    const Ne = {
      name: fe,
      shader: Ee
    }
  },
  55847: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ne
    });
    var Be = Pe(42872);
    const fe = "clipPlaneFragmentDeclaration",
      Ee = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClipDistance5;\n#endif\n#ifdef CLIPPLANE6\nvarying float fClipDistance6;\n#endif\n";
    Be.d.IncludesShadersStore[fe] || (Be.d.IncludesShadersStore[fe] = Ee);
    const Ne = {
      name: fe,
      shader: Ee
    }
  },
  55897: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ne
    });
    var Be = Pe(42872);
    const fe = "fogFragment",
      Ee = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
    Be.d.IncludesShadersStore[fe] || (Be.d.IncludesShadersStore[fe] = Ee);
    const Ne = {
      name: fe,
      shader: Ee
    }
  },
  55852: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ne
    });
    var Be = Pe(42872);
    const fe = "fogFragmentDeclaration",
      Ee = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogInfos.y;float fogEnd=vFogInfos.z;float fogDensity=vFogInfos.w;float fogDistance=length(vFogDistance);if (FOGMODE_LINEAR==vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);}\nelse if (FOGMODE_EXP==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDensity);}\nelse if (FOGMODE_EXP2==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDistance*fogDensity*fogDensity);}\nreturn clamp(fogCoeff,0.0,1.0);}\n#endif\n";
    Be.d.IncludesShadersStore[fe] || (Be.d.IncludesShadersStore[fe] = Ee);
    const Ne = {
      name: fe,
      shader: Ee
    }
  },
  56282: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      colorPixelShader: () => Ke
    });
    var Be = Pe(42872),
      fe = Pe(55847),
      Ee = Pe(55852),
      Ne = Pe(55859),
      Qe = Pe(55897);
    const Fe = "colorPixelShader",
      ge = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vec4 vColor;\n#else\nuniform vec4 color;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\n#include<clipPlaneFragment>\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\ngl_FragColor=vColor;\n#else\ngl_FragColor=color;\n#endif\n#include<fogFragment>(color,gl_FragColor)\n#define CUSTOM_FRAGMENT_MAIN_END\n}";
    Be.d.ShadersStore[Fe] || (Be.d.ShadersStore[Fe] = ge);
    const Ue = [fe.d, Ee.d, Ne.d, Qe.e];
    for (const ke of Ue) Be.d.IncludesShadersStore[ke.name] || (Be.d.IncludesShadersStore[ke.name] = ke.shader);
    const Ke = {
      name: Fe,
      shader: ge
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);