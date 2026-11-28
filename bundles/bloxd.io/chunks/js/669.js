export const id = 669;
export const ids = [669];
export const modules = {
  55136: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => WJ
    });
    var eJ = cJ(41811);
    const sJ = "clipPlaneFragment",
      nJ = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fragmentInputs.fClipDistance2>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE3\nelse if (fragmentInputs.fClipDistance3>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE4\nelse if (fragmentInputs.fClipDistance4>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE5\nelse if (fragmentInputs.fClipDistance5>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE6\nelse if (fragmentInputs.fClipDistance6>0.0)\n{discard;}\n#endif\n";
    eJ.c.IncludesShadersStoreWGSL[sJ] || (eJ.c.IncludesShadersStoreWGSL[sJ] = nJ);
    const WJ = {
      name: sJ,
      shader: nJ
    }
  },
  55128: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => WJ
    });
    var eJ = cJ(41811);
    const sJ = "clipPlaneFragmentDeclaration",
      nJ = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: f32;\n#endif\n#ifdef CLIPPLANE6\nvarying fClipDistance6: f32;\n#endif\n";
    eJ.c.IncludesShadersStoreWGSL[sJ] || (eJ.c.IncludesShadersStoreWGSL[sJ] = nJ);
    const WJ = {
      name: sJ,
      shader: nJ
    }
  },
  55166: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => WJ
    });
    var eJ = cJ(41811);
    const sJ = "fogFragment",
      nJ = "#ifdef FOG\nvar fog: f32=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor= vec4f(mix(uniforms.vFogColor,color.rgb,fog),color.a);\n#endif\n";
    eJ.c.IncludesShadersStoreWGSL[sJ] || (eJ.c.IncludesShadersStoreWGSL[sJ] = nJ);
    const WJ = {
      name: sJ,
      shader: nJ
    }
  },
  55133: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => WJ
    });
    var eJ = cJ(41811);
    const sJ = "fogFragmentDeclaration",
      nJ = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\nconst E=2.71828;uniform vFogInfos: vec4f;uniform vFogColor: vec3f;varying vFogDistance: vec3f;fn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;var fogStart: f32=uniforms.vFogInfos.y;var fogEnd: f32=uniforms.vFogInfos.z;var fogDensity: f32=uniforms.vFogInfos.w;var fogDistance: f32=length(fragmentInputs.vFogDistance);if (FOGMODE_LINEAR==uniforms.vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);}\nelse if (FOGMODE_EXP==uniforms.vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDensity);}\nelse if (FOGMODE_EXP2==uniforms.vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDistance*fogDensity*fogDensity);}\nreturn clamp(fogCoeff,0.0,1.0);}\n#endif\n";
    eJ.c.IncludesShadersStoreWGSL[sJ] || (eJ.c.IncludesShadersStoreWGSL[sJ] = nJ);
    const WJ = {
      name: sJ,
      shader: nJ
    }
  },
  55200: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      colorPixelShaderWGSL: () => hJ
    });
    var eJ = cJ(41811),
      sJ = cJ(55128),
      nJ = cJ(55133),
      WJ = cJ(55136),
      PJ = cJ(55166);
    const xJ = "colorPixelShader",
      FJ = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vColor: vec4f;\n#else\nuniform color: vec4f;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\n#include<clipPlaneFragment>\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nfragmentOutputs.color=input.vColor;\n#else\nfragmentOutputs.color=uniforms.color;\n#endif\n#include<fogFragment>(color,fragmentOutputs.color)\n#define CUSTOM_FRAGMENT_MAIN_END\n}";
    eJ.c.ShadersStoreWGSL[xJ] || (eJ.c.ShadersStoreWGSL[xJ] = FJ);
    const iJ = [sJ.c, nJ.e, WJ.b, PJ.e];
    for (const SJ of iJ) eJ.c.IncludesShadersStoreWGSL[SJ.name] || (eJ.c.IncludesShadersStoreWGSL[SJ.name] = SJ.shader);
    const hJ = {
      name: xJ,
      shader: FJ
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);