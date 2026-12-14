export const id = 374;
export const ids = [374];
export const modules = {
  54297: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => xT
    });
    var dT = NT(41167);
    const yT = "clipPlaneFragment",
      rT = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fragmentInputs.fClipDistance2>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE3\nelse if (fragmentInputs.fClipDistance3>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE4\nelse if (fragmentInputs.fClipDistance4>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE5\nelse if (fragmentInputs.fClipDistance5>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE6\nelse if (fragmentInputs.fClipDistance6>0.0)\n{discard;}\n#endif\n";
    dT.e.IncludesShadersStoreWGSL[yT] || (dT.e.IncludesShadersStoreWGSL[yT] = rT);
    const xT = {
      name: yT,
      shader: rT
    }
  },
  54285: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => xT
    });
    var dT = NT(41167);
    const yT = "clipPlaneFragmentDeclaration",
      rT = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: f32;\n#endif\n#ifdef CLIPPLANE6\nvarying fClipDistance6: f32;\n#endif\n";
    dT.e.IncludesShadersStoreWGSL[yT] || (dT.e.IncludesShadersStoreWGSL[yT] = rT);
    const xT = {
      name: yT,
      shader: rT
    }
  },
  54306: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => xT
    });
    var dT = NT(41167);
    const yT = "fogFragment",
      rT = "#ifdef FOG\nvar fog: f32=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor= vec4f(mix(uniforms.vFogColor,color.rgb,fog),color.a);\n#endif\n";
    dT.e.IncludesShadersStoreWGSL[yT] || (dT.e.IncludesShadersStoreWGSL[yT] = rT);
    const xT = {
      name: yT,
      shader: rT
    }
  },
  54290: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => xT
    });
    var dT = NT(41167);
    const yT = "fogFragmentDeclaration",
      rT = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\nconst E=2.71828;uniform vFogInfos: vec4f;uniform vFogColor: vec3f;varying vFogDistance: vec3f;fn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;var fogStart: f32=uniforms.vFogInfos.y;var fogEnd: f32=uniforms.vFogInfos.z;var fogDensity: f32=uniforms.vFogInfos.w;var fogDistance: f32=length(fragmentInputs.vFogDistance);if (FOGMODE_LINEAR==uniforms.vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);}\nelse if (FOGMODE_EXP==uniforms.vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDensity);}\nelse if (FOGMODE_EXP2==uniforms.vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDistance*fogDensity*fogDensity);}\nreturn clamp(fogCoeff,0.0,1.0);}\n#endif\n";
    dT.e.IncludesShadersStoreWGSL[yT] || (dT.e.IncludesShadersStoreWGSL[yT] = rT);
    const xT = {
      name: yT,
      shader: rT
    }
  },
  54326: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      colorPixelShaderWGSL: () => hT
    });
    var dT = NT(41167),
      yT = NT(54285),
      rT = NT(54290),
      xT = NT(54297),
      YT = NT(54306);
    const GT = "colorPixelShader",
      oT = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vColor: vec4f;\n#else\nuniform color: vec4f;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\n#include<clipPlaneFragment>\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nfragmentOutputs.color=input.vColor;\n#else\nfragmentOutputs.color=uniforms.color;\n#endif\n#include<fogFragment>(color,fragmentOutputs.color)\n#define CUSTOM_FRAGMENT_MAIN_END\n}";
    dT.e.ShadersStoreWGSL[GT] || (dT.e.ShadersStoreWGSL[GT] = oT);
    const VT = [yT.c, rT.e, xT.c, YT.b];
    for (const mT of VT) dT.e.IncludesShadersStoreWGSL[mT.name] || (dT.e.IncludesShadersStoreWGSL[mT.name] = mT.shader);
    const hT = {
      name: GT,
      shader: oT
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);