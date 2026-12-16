export const id = 406;
export const ids = [406];
export const modules = {
  57041: (II, JI, iI) => {
    iI.d(JI, {
      e: () => EI
    });
    var pI = iI(43466);
    const rI = "clipPlaneVertex",
      mI = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nvertexOutputs.fClipDistance4=dot(worldPos,uniforms.vClipPlane4);\n#endif\n#ifdef CLIPPLANE5\nvertexOutputs.fClipDistance5=dot(worldPos,uniforms.vClipPlane5);\n#endif\n#ifdef CLIPPLANE6\nvertexOutputs.fClipDistance6=dot(worldPos,uniforms.vClipPlane6);\n#endif\n";
    pI.b.IncludesShadersStoreWGSL[rI] || (pI.b.IncludesShadersStoreWGSL[rI] = mI);
    const EI = {
      name: rI,
      shader: mI
    }
  },
  57009: (II, JI, iI) => {
    iI.d(JI, {
      e: () => EI
    });
    var pI = iI(43466);
    const rI = "clipPlaneVertexDeclaration",
      mI = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nuniform vClipPlane4: vec4<f32>;varying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nuniform vClipPlane5: vec4<f32>;varying fClipDistance5: f32;\n#endif\n#ifdef CLIPPLANE6\nuniform vClipPlane6: vec4<f32>;varying fClipDistance6: f32;\n#endif\n";
    pI.b.IncludesShadersStoreWGSL[rI] || (pI.b.IncludesShadersStoreWGSL[rI] = mI);
    const EI = {
      name: rI,
      shader: mI
    }
  },
  57047: (II, JI, iI) => {
    iI.d(JI, {
      c: () => EI
    });
    var pI = iI(43466);
    const rI = "fogVertex",
      mI = "#ifdef FOG\n#ifdef SCENE_UBO\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#else\nvertexOutputs.vFogDistance=(uniforms.view*worldPos).xyz;\n#endif\n#endif\n";
    pI.b.IncludesShadersStoreWGSL[rI] || (pI.b.IncludesShadersStoreWGSL[rI] = mI);
    const EI = {
      name: rI,
      shader: mI
    }
  },
  57018: (II, JI, iI) => {
    iI.d(JI, {
      e: () => EI
    });
    var pI = iI(43466);
    const rI = "fogVertexDeclaration",
      mI = "#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n";
    pI.b.IncludesShadersStoreWGSL[rI] || (pI.b.IncludesShadersStoreWGSL[rI] = mI);
    const EI = {
      name: rI,
      shader: mI
    }
  },
  57020: (II, JI, iI) => {
    iI.d(JI, {
      e: () => EI
    });
    var pI = iI(43466);
    const rI = "logDepthDeclaration",
      mI = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
    pI.b.IncludesShadersStoreWGSL[rI] || (pI.b.IncludesShadersStoreWGSL[rI] = mI);
    const EI = {
      name: rI,
      shader: mI
    }
  },
  57052: (II, JI, iI) => {
    iI.d(JI, {
      b: () => EI
    });
    var pI = iI(43466);
    const rI = "logDepthVertex",
      mI = "#ifdef LOGARITHMICDEPTH\nvertexOutputs.vFragmentDepth=1.0+vertexOutputs.position.w;vertexOutputs.position.z=log2(max(0.000001,vertexOutputs.vFragmentDepth))*uniforms.logarithmicDepthConstant;\n#endif\n";
    pI.b.IncludesShadersStoreWGSL[rI] || (pI.b.IncludesShadersStoreWGSL[rI] = mI);
    const EI = {
      name: rI,
      shader: mI
    }
  },
  69262: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      skyVertexShaderWGSL: () => eI
    });
    var pI = iI(43466),
      rI = iI(57020),
      mI = iI(57009),
      EI = iI(57018),
      gI = iI(57041),
      wI = iI(57052),
      MI = iI(57047);
    const uI = "skyVertexShader",
      xI = "attribute position: vec3f;\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\nuniform world: mat4x4f;uniform view: mat4x4f;uniform viewProjection: mat4x4f;\n#ifdef POINTSIZE\nuniform pointSize: f32;\n#endif\nvarying vPositionW: vec3f;\n#ifdef VERTEXCOLOR\nvarying vColor: vec4f;\n#endif\n#include<logDepthDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.position=uniforms.viewProjection*uniforms.world* vec4f(vertexInputs.position,1.0);var worldPos: vec4f=uniforms.world* vec4f(vertexInputs.position,1.0);vertexOutputs.vPositionW= worldPos.xyz;\n#include<clipPlaneVertex>\n#include<logDepthVertex>\n#include<fogVertex>\n#ifdef VERTEXCOLOR\nvertexOutputs.vColor=vertexInputs.color;\n#endif\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    pI.b.ShadersStoreWGSL[uI] || (pI.b.ShadersStoreWGSL[uI] = xI);
    const kI = [rI.e, mI.e, EI.e, gI.e, wI.b, MI.c];
    for (const PI of kI) pI.b.IncludesShadersStoreWGSL[PI.name] || (pI.b.IncludesShadersStoreWGSL[PI.name] = PI.shader);
    const eI = {
      name: uI,
      shader: xI
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);