export const id = 401;
export const ids = [401];
export const modules = {
  56403: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => xD
    });
    var kD = FD(43135);
    const sD = "clipPlaneFragment",
      UD = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fragmentInputs.fClipDistance2>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE3\nelse if (fragmentInputs.fClipDistance3>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE4\nelse if (fragmentInputs.fClipDistance4>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE5\nelse if (fragmentInputs.fClipDistance5>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE6\nelse if (fragmentInputs.fClipDistance6>0.0)\n{discard;}\n#endif\n";
    kD.b.IncludesShadersStoreWGSL[sD] || (kD.b.IncludesShadersStoreWGSL[sD] = UD);
    const xD = {
      name: sD,
      shader: UD
    }
  },
  56389: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => xD
    });
    var kD = FD(43135);
    const sD = "clipPlaneFragmentDeclaration",
      UD = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: f32;\n#endif\n#ifdef CLIPPLANE6\nvarying fClipDistance6: f32;\n#endif\n";
    kD.b.IncludesShadersStoreWGSL[sD] || (kD.b.IncludesShadersStoreWGSL[sD] = UD);
    const xD = {
      name: sD,
      shader: UD
    }
  },
  56409: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => xD
    });
    var kD = FD(43135);
    const sD = "fogFragment",
      UD = "#ifdef FOG\nvar fog: f32=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor= vec4f(mix(uniforms.vFogColor,color.rgb,fog),color.a);\n#endif\n";
    kD.b.IncludesShadersStoreWGSL[sD] || (kD.b.IncludesShadersStoreWGSL[sD] = UD);
    const xD = {
      name: sD,
      shader: UD
    }
  },
  56394: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => xD
    });
    var kD = FD(43135);
    const sD = "fogFragmentDeclaration",
      UD = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\nconst E=2.71828;uniform vFogInfos: vec4f;uniform vFogColor: vec3f;varying vFogDistance: vec3f;fn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;var fogStart: f32=uniforms.vFogInfos.y;var fogEnd: f32=uniforms.vFogInfos.z;var fogDensity: f32=uniforms.vFogInfos.w;var fogDistance: f32=length(fragmentInputs.vFogDistance);if (FOGMODE_LINEAR==uniforms.vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);}\nelse if (FOGMODE_EXP==uniforms.vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDensity);}\nelse if (FOGMODE_EXP2==uniforms.vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDistance*fogDensity*fogDensity);}\nreturn clamp(fogCoeff,0.0,1.0);}\n#endif\n";
    kD.b.IncludesShadersStoreWGSL[sD] || (kD.b.IncludesShadersStoreWGSL[sD] = UD);
    const xD = {
      name: sD,
      shader: UD
    }
  },
  56432: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      colorPixelShaderWGSL: () => jD
    });
    var kD = FD(43135),
      sD = FD(56389),
      UD = FD(56394),
      xD = FD(56403),
      dD = FD(56409);
    const uD = "colorPixelShader",
      pD = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vColor: vec4f;\n#else\nuniform color: vec4f;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\n#include<clipPlaneFragment>\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nfragmentOutputs.color=input.vColor;\n#else\nfragmentOutputs.color=uniforms.color;\n#endif\n#include<fogFragment>(color,fragmentOutputs.color)\n#define CUSTOM_FRAGMENT_MAIN_END\n}";
    kD.b.ShadersStoreWGSL[uD] || (kD.b.ShadersStoreWGSL[uD] = pD);
    const zD = [sD.c, UD.e, xD.d, dD.d];
    for (const tD of zD) kD.b.IncludesShadersStoreWGSL[tD.name] || (kD.b.IncludesShadersStoreWGSL[tD.name] = tD.shader);
    const jD = {
      name: uD,
      shader: pD
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);