export const id = 407;
export const ids = [407];
export const modules = {
  57089: (II, JI, iI) => {
    iI.d(JI, {
      b: () => EI
    });
    var pI = iI(43466);
    const rI = "clipPlaneFragment",
      mI = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fragmentInputs.fClipDistance2>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE3\nelse if (fragmentInputs.fClipDistance3>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE4\nelse if (fragmentInputs.fClipDistance4>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE5\nelse if (fragmentInputs.fClipDistance5>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE6\nelse if (fragmentInputs.fClipDistance6>0.0)\n{discard;}\n#endif\n";
    pI.b.IncludesShadersStoreWGSL[rI] || (pI.b.IncludesShadersStoreWGSL[rI] = mI);
    const EI = {
      name: rI,
      shader: mI
    }
  },
  57081: (II, JI, iI) => {
    iI.d(JI, {
      e: () => EI
    });
    var pI = iI(43466);
    const rI = "clipPlaneFragmentDeclaration",
      mI = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: f32;\n#endif\n#ifdef CLIPPLANE6\nvarying fClipDistance6: f32;\n#endif\n";
    pI.b.IncludesShadersStoreWGSL[rI] || (pI.b.IncludesShadersStoreWGSL[rI] = mI);
    const EI = {
      name: rI,
      shader: mI
    }
  },
  57102: (II, JI, iI) => {
    iI.d(JI, {
      c: () => EI
    });
    var pI = iI(43466);
    const rI = "fogFragment",
      mI = "#ifdef FOG\nvar fog: f32=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor= vec4f(mix(uniforms.vFogColor,color.rgb,fog),color.a);\n#endif\n";
    pI.b.IncludesShadersStoreWGSL[rI] || (pI.b.IncludesShadersStoreWGSL[rI] = mI);
    const EI = {
      name: rI,
      shader: mI
    }
  },
  57083: (II, JI, iI) => {
    iI.d(JI, {
      d: () => EI
    });
    var pI = iI(43466);
    const rI = "fogFragmentDeclaration",
      mI = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\nconst E=2.71828;uniform vFogInfos: vec4f;uniform vFogColor: vec3f;varying vFogDistance: vec3f;fn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;var fogStart: f32=uniforms.vFogInfos.y;var fogEnd: f32=uniforms.vFogInfos.z;var fogDensity: f32=uniforms.vFogInfos.w;var fogDistance: f32=length(fragmentInputs.vFogDistance);if (FOGMODE_LINEAR==uniforms.vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);}\nelse if (FOGMODE_EXP==uniforms.vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDensity);}\nelse if (FOGMODE_EXP2==uniforms.vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDistance*fogDensity*fogDensity);}\nreturn clamp(fogCoeff,0.0,1.0);}\n#endif\n";
    pI.b.IncludesShadersStoreWGSL[rI] || (pI.b.IncludesShadersStoreWGSL[rI] = mI);
    const EI = {
      name: rI,
      shader: mI
    }
  },
  57116: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      colorPixelShaderWGSL: () => xI
    });
    var pI = iI(43466),
      rI = iI(57081),
      mI = iI(57083),
      EI = iI(57089),
      gI = iI(57102);
    const wI = "colorPixelShader",
      MI = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vColor: vec4f;\n#else\nuniform color: vec4f;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\n#include<clipPlaneFragment>\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nfragmentOutputs.color=input.vColor;\n#else\nfragmentOutputs.color=uniforms.color;\n#endif\n#include<fogFragment>(color,fragmentOutputs.color)\n#define CUSTOM_FRAGMENT_MAIN_END\n}";
    pI.b.ShadersStoreWGSL[wI] || (pI.b.ShadersStoreWGSL[wI] = MI);
    const uI = [rI.e, mI.d, EI.b, gI.c];
    for (const kI of uI) pI.b.IncludesShadersStoreWGSL[kI.name] || (pI.b.IncludesShadersStoreWGSL[kI.name] = kI.shader);
    const xI = {
      name: wI,
      shader: MI
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);