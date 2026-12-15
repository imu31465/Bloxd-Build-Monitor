export const id = 388;
export const ids = [388];
export const modules = {
  55360: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => nO
    });
    var kO = EO(42085);
    const LO = "clipPlaneFragment",
      zO = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fragmentInputs.fClipDistance2>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE3\nelse if (fragmentInputs.fClipDistance3>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE4\nelse if (fragmentInputs.fClipDistance4>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE5\nelse if (fragmentInputs.fClipDistance5>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE6\nelse if (fragmentInputs.fClipDistance6>0.0)\n{discard;}\n#endif\n";
    kO.e.IncludesShadersStoreWGSL[LO] || (kO.e.IncludesShadersStoreWGSL[LO] = zO);
    const nO = {
      name: LO,
      shader: zO
    }
  },
  55350: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => nO
    });
    var kO = EO(42085);
    const LO = "clipPlaneFragmentDeclaration",
      zO = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: f32;\n#endif\n#ifdef CLIPPLANE6\nvarying fClipDistance6: f32;\n#endif\n";
    kO.e.IncludesShadersStoreWGSL[LO] || (kO.e.IncludesShadersStoreWGSL[LO] = zO);
    const nO = {
      name: LO,
      shader: zO
    }
  },
  55374: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => nO
    });
    var kO = EO(42085);
    const LO = "fogFragment",
      zO = "#ifdef FOG\nvar fog: f32=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor= vec4f(mix(uniforms.vFogColor,color.rgb,fog),color.a);\n#endif\n";
    kO.e.IncludesShadersStoreWGSL[LO] || (kO.e.IncludesShadersStoreWGSL[LO] = zO);
    const nO = {
      name: LO,
      shader: zO
    }
  },
  55352: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => nO
    });
    var kO = EO(42085);
    const LO = "fogFragmentDeclaration",
      zO = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\nconst E=2.71828;uniform vFogInfos: vec4f;uniform vFogColor: vec3f;varying vFogDistance: vec3f;fn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;var fogStart: f32=uniforms.vFogInfos.y;var fogEnd: f32=uniforms.vFogInfos.z;var fogDensity: f32=uniforms.vFogInfos.w;var fogDistance: f32=length(fragmentInputs.vFogDistance);if (FOGMODE_LINEAR==uniforms.vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);}\nelse if (FOGMODE_EXP==uniforms.vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDensity);}\nelse if (FOGMODE_EXP2==uniforms.vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDistance*fogDensity*fogDensity);}\nreturn clamp(fogCoeff,0.0,1.0);}\n#endif\n";
    kO.e.IncludesShadersStoreWGSL[LO] || (kO.e.IncludesShadersStoreWGSL[LO] = zO);
    const nO = {
      name: LO,
      shader: zO
    }
  },
  55400: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      colorPixelShaderWGSL: () => hO
    });
    var kO = EO(42085),
      LO = EO(55350),
      zO = EO(55352),
      nO = EO(55360),
      dO = EO(55374);
    const BO = "colorPixelShader",
      HO = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vColor: vec4f;\n#else\nuniform color: vec4f;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\n#include<clipPlaneFragment>\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nfragmentOutputs.color=input.vColor;\n#else\nfragmentOutputs.color=uniforms.color;\n#endif\n#include<fogFragment>(color,fragmentOutputs.color)\n#define CUSTOM_FRAGMENT_MAIN_END\n}";
    kO.e.ShadersStoreWGSL[BO] || (kO.e.ShadersStoreWGSL[BO] = HO);
    const QO = [LO.e, zO.e, nO.c, dO.d];
    for (const VO of QO) kO.e.IncludesShadersStoreWGSL[VO.name] || (kO.e.IncludesShadersStoreWGSL[VO.name] = VO.shader);
    const hO = {
      name: BO,
      shader: HO
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);