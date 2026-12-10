export const id = 713;
export const ids = [713];
export const modules = {
  58613: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => uN
    });
    var tN = eN(44633);
    const ON = "clipPlaneVertex",
      VN = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nvertexOutputs.fClipDistance4=dot(worldPos,uniforms.vClipPlane4);\n#endif\n#ifdef CLIPPLANE5\nvertexOutputs.fClipDistance5=dot(worldPos,uniforms.vClipPlane5);\n#endif\n#ifdef CLIPPLANE6\nvertexOutputs.fClipDistance6=dot(worldPos,uniforms.vClipPlane6);\n#endif\n";
    tN.d.IncludesShadersStoreWGSL[ON] || (tN.d.IncludesShadersStoreWGSL[ON] = VN);
    const uN = {
      name: ON,
      shader: VN
    }
  },
  58512: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => uN
    });
    var tN = eN(44633);
    const ON = "clipPlaneVertexDeclaration",
      VN = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nuniform vClipPlane4: vec4<f32>;varying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nuniform vClipPlane5: vec4<f32>;varying fClipDistance5: f32;\n#endif\n#ifdef CLIPPLANE6\nuniform vClipPlane6: vec4<f32>;varying fClipDistance6: f32;\n#endif\n";
    tN.d.IncludesShadersStoreWGSL[ON] || (tN.d.IncludesShadersStoreWGSL[ON] = VN);
    const uN = {
      name: ON,
      shader: VN
    }
  },
  58615: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => uN
    });
    var tN = eN(44633);
    const ON = "fogVertex",
      VN = "#ifdef FOG\n#ifdef SCENE_UBO\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#else\nvertexOutputs.vFogDistance=(uniforms.view*worldPos).xyz;\n#endif\n#endif\n";
    tN.d.IncludesShadersStoreWGSL[ON] || (tN.d.IncludesShadersStoreWGSL[ON] = VN);
    const uN = {
      name: ON,
      shader: VN
    }
  },
  58514: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => uN
    });
    var tN = eN(44633);
    const ON = "fogVertexDeclaration",
      VN = "#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n";
    tN.d.IncludesShadersStoreWGSL[ON] || (tN.d.IncludesShadersStoreWGSL[ON] = VN);
    const uN = {
      name: ON,
      shader: VN
    }
  },
  58539: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => uN
    });
    var tN = eN(44633);
    const ON = "logDepthDeclaration",
      VN = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
    tN.d.IncludesShadersStoreWGSL[ON] || (tN.d.IncludesShadersStoreWGSL[ON] = VN);
    const uN = {
      name: ON,
      shader: VN
    }
  },
  58641: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => uN
    });
    var tN = eN(44633);
    const ON = "logDepthVertex",
      VN = "#ifdef LOGARITHMICDEPTH\nvertexOutputs.vFragmentDepth=1.0+vertexOutputs.position.w;vertexOutputs.position.z=log2(max(0.000001,vertexOutputs.vFragmentDepth))*uniforms.logarithmicDepthConstant;\n#endif\n";
    tN.d.IncludesShadersStoreWGSL[ON] || (tN.d.IncludesShadersStoreWGSL[ON] = VN);
    const uN = {
      name: ON,
      shader: VN
    }
  },
  68624: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      skyVertexShaderWGSL: () => LN
    });
    var tN = eN(44633),
      ON = eN(58539),
      VN = eN(58512),
      uN = eN(58514),
      KN = eN(58613),
      HN = eN(58641),
      FN = eN(58615);
    const fN = "skyVertexShader",
      rN = "attribute position: vec3f;\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\nuniform world: mat4x4f;uniform view: mat4x4f;uniform viewProjection: mat4x4f;\n#ifdef POINTSIZE\nuniform pointSize: f32;\n#endif\nvarying vPositionW: vec3f;\n#ifdef VERTEXCOLOR\nvarying vColor: vec4f;\n#endif\n#include<logDepthDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.position=uniforms.viewProjection*uniforms.world* vec4f(vertexInputs.position,1.0);var worldPos: vec4f=uniforms.world* vec4f(vertexInputs.position,1.0);vertexOutputs.vPositionW= worldPos.xyz;\n#include<clipPlaneVertex>\n#include<logDepthVertex>\n#include<fogVertex>\n#ifdef VERTEXCOLOR\nvertexOutputs.vColor=vertexInputs.color;\n#endif\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    tN.d.ShadersStoreWGSL[fN] || (tN.d.ShadersStoreWGSL[fN] = rN);
    const dN = [ON.e, VN.c, uN.e, KN.b, HN.e, FN.d];
    for (const BN of dN) tN.d.IncludesShadersStoreWGSL[BN.name] || (tN.d.IncludesShadersStoreWGSL[BN.name] = BN.shader);
    const LN = {
      name: fN,
      shader: rN
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);