export const id = 703;
export const ids = [703];
export const modules = {
  57392: (II, RI, sI) => {
    sI.d(RI, {
      c: () => eI
    });
    var WI = sI(43483);
    const QI = "clipPlaneFragment",
      TI = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fragmentInputs.fClipDistance2>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE3\nelse if (fragmentInputs.fClipDistance3>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE4\nelse if (fragmentInputs.fClipDistance4>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE5\nelse if (fragmentInputs.fClipDistance5>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE6\nelse if (fragmentInputs.fClipDistance6>0.0)\n{discard;}\n#endif\n";
    WI.d.IncludesShadersStoreWGSL[QI] || (WI.d.IncludesShadersStoreWGSL[QI] = TI);
    const eI = {
      name: QI,
      shader: TI
    }
  },
  57384: (II, RI, sI) => {
    sI.d(RI, {
      e: () => eI
    });
    var WI = sI(43483);
    const QI = "clipPlaneFragmentDeclaration",
      TI = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: f32;\n#endif\n#ifdef CLIPPLANE6\nvarying fClipDistance6: f32;\n#endif\n";
    WI.d.IncludesShadersStoreWGSL[QI] || (WI.d.IncludesShadersStoreWGSL[QI] = TI);
    const eI = {
      name: QI,
      shader: TI
    }
  },
  57422: (II, RI, sI) => {
    sI.d(RI, {
      c: () => eI
    });
    var WI = sI(43483);
    const QI = "fogFragment",
      TI = "#ifdef FOG\nvar fog: f32=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor= vec4f(mix(uniforms.vFogColor,color.rgb,fog),color.a);\n#endif\n";
    WI.d.IncludesShadersStoreWGSL[QI] || (WI.d.IncludesShadersStoreWGSL[QI] = TI);
    const eI = {
      name: QI,
      shader: TI
    }
  },
  57386: (II, RI, sI) => {
    sI.d(RI, {
      b: () => eI
    });
    var WI = sI(43483);
    const QI = "fogFragmentDeclaration",
      TI = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\nconst E=2.71828;uniform vFogInfos: vec4f;uniform vFogColor: vec3f;varying vFogDistance: vec3f;fn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;var fogStart: f32=uniforms.vFogInfos.y;var fogEnd: f32=uniforms.vFogInfos.z;var fogDensity: f32=uniforms.vFogInfos.w;var fogDistance: f32=length(fragmentInputs.vFogDistance);if (FOGMODE_LINEAR==uniforms.vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);}\nelse if (FOGMODE_EXP==uniforms.vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDensity);}\nelse if (FOGMODE_EXP2==uniforms.vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDistance*fogDensity*fogDensity);}\nreturn clamp(fogCoeff,0.0,1.0);}\n#endif\n";
    WI.d.IncludesShadersStoreWGSL[QI] || (WI.d.IncludesShadersStoreWGSL[QI] = TI);
    const eI = {
      name: QI,
      shader: TI
    }
  },
  57436: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      colorPixelShaderWGSL: () => AI
    });
    var WI = sI(43483),
      QI = sI(57384),
      TI = sI(57386),
      eI = sI(57392),
      gI = sI(57422);
    const MI = "colorPixelShader",
      OI = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vColor: vec4f;\n#else\nuniform color: vec4f;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\n#include<clipPlaneFragment>\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nfragmentOutputs.color=input.vColor;\n#else\nfragmentOutputs.color=uniforms.color;\n#endif\n#include<fogFragment>(color,fragmentOutputs.color)\n#define CUSTOM_FRAGMENT_MAIN_END\n}";
    WI.d.ShadersStoreWGSL[MI] || (WI.d.ShadersStoreWGSL[MI] = OI);
    const lI = [QI.e, TI.b, eI.c, gI.c];
    for (const cI of lI) WI.d.IncludesShadersStoreWGSL[cI.name] || (WI.d.IncludesShadersStoreWGSL[cI.name] = cI.shader);
    const AI = {
      name: MI,
      shader: OI
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);