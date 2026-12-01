export const id = 674;
export const ids = [674];
export const modules = {
  55895: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => cx
    });
    var rx = Ox(42569);
    const Kx = "clipPlaneFragment",
      hx = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fragmentInputs.fClipDistance2>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE3\nelse if (fragmentInputs.fClipDistance3>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE4\nelse if (fragmentInputs.fClipDistance4>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE5\nelse if (fragmentInputs.fClipDistance5>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE6\nelse if (fragmentInputs.fClipDistance6>0.0)\n{discard;}\n#endif\n";
    rx.d.IncludesShadersStoreWGSL[Kx] || (rx.d.IncludesShadersStoreWGSL[Kx] = hx);
    const cx = {
      name: Kx,
      shader: hx
    }
  },
  55887: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => cx
    });
    var rx = Ox(42569);
    const Kx = "clipPlaneFragmentDeclaration",
      hx = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: f32;\n#endif\n#ifdef CLIPPLANE6\nvarying fClipDistance6: f32;\n#endif\n";
    rx.d.IncludesShadersStoreWGSL[Kx] || (rx.d.IncludesShadersStoreWGSL[Kx] = hx);
    const cx = {
      name: Kx,
      shader: hx
    }
  },
  55929: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => cx
    });
    var rx = Ox(42569);
    const Kx = "fogFragment",
      hx = "#ifdef FOG\nvar fog: f32=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor= vec4f(mix(uniforms.vFogColor,color.rgb,fog),color.a);\n#endif\n";
    rx.d.IncludesShadersStoreWGSL[Kx] || (rx.d.IncludesShadersStoreWGSL[Kx] = hx);
    const cx = {
      name: Kx,
      shader: hx
    }
  },
  55893: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => cx
    });
    var rx = Ox(42569);
    const Kx = "fogFragmentDeclaration",
      hx = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\nconst E=2.71828;uniform vFogInfos: vec4f;uniform vFogColor: vec3f;varying vFogDistance: vec3f;fn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;var fogStart: f32=uniforms.vFogInfos.y;var fogEnd: f32=uniforms.vFogInfos.z;var fogDensity: f32=uniforms.vFogInfos.w;var fogDistance: f32=length(fragmentInputs.vFogDistance);if (FOGMODE_LINEAR==uniforms.vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);}\nelse if (FOGMODE_EXP==uniforms.vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDensity);}\nelse if (FOGMODE_EXP2==uniforms.vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDistance*fogDensity*fogDensity);}\nreturn clamp(fogCoeff,0.0,1.0);}\n#endif\n";
    rx.d.IncludesShadersStoreWGSL[Kx] || (rx.d.IncludesShadersStoreWGSL[Kx] = hx);
    const cx = {
      name: Kx,
      shader: hx
    }
  },
  55964: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      colorPixelShaderWGSL: () => ox
    });
    var rx = Ox(42569),
      Kx = Ox(55887),
      hx = Ox(55893),
      cx = Ox(55895),
      Jx = Ox(55929);
    const tx = "colorPixelShader",
      Sx = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vColor: vec4f;\n#else\nuniform color: vec4f;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\n#include<clipPlaneFragment>\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nfragmentOutputs.color=input.vColor;\n#else\nfragmentOutputs.color=uniforms.color;\n#endif\n#include<fogFragment>(color,fragmentOutputs.color)\n#define CUSTOM_FRAGMENT_MAIN_END\n}";
    rx.d.ShadersStoreWGSL[tx] || (rx.d.ShadersStoreWGSL[tx] = Sx);
    const Dx = [Kx.d, hx.e, cx.d, Jx.d];
    for (const ix of Dx) rx.d.IncludesShadersStoreWGSL[ix.name] || (rx.d.IncludesShadersStoreWGSL[ix.name] = ix.shader);
    const ox = {
      name: tx,
      shader: Sx
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);