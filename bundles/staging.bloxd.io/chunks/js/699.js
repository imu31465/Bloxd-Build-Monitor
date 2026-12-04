export const id = 699;
export const ids = [699];
export const modules = {
  57257: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => bs
    });
    var Ps = qs(43379);
    const as = "clipPlaneVertex",
      Ys = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nvertexOutputs.fClipDistance4=dot(worldPos,uniforms.vClipPlane4);\n#endif\n#ifdef CLIPPLANE5\nvertexOutputs.fClipDistance5=dot(worldPos,uniforms.vClipPlane5);\n#endif\n#ifdef CLIPPLANE6\nvertexOutputs.fClipDistance6=dot(worldPos,uniforms.vClipPlane6);\n#endif\n";
    Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
    const bs = {
      name: as,
      shader: Ys
    }
  },
  57184: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => bs
    });
    var Ps = qs(43379);
    const as = "clipPlaneVertexDeclaration",
      Ys = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nuniform vClipPlane4: vec4<f32>;varying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nuniform vClipPlane5: vec4<f32>;varying fClipDistance5: f32;\n#endif\n#ifdef CLIPPLANE6\nuniform vClipPlane6: vec4<f32>;varying fClipDistance6: f32;\n#endif\n";
    Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
    const bs = {
      name: as,
      shader: Ys
    }
  },
  57263: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => bs
    });
    var Ps = qs(43379);
    const as = "fogVertex",
      Ys = "#ifdef FOG\n#ifdef SCENE_UBO\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#else\nvertexOutputs.vFogDistance=(uniforms.view*worldPos).xyz;\n#endif\n#endif\n";
    Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
    const bs = {
      name: as,
      shader: Ys
    }
  },
  57189: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => bs
    });
    var Ps = qs(43379);
    const as = "fogVertexDeclaration",
      Ys = "#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n";
    Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
    const bs = {
      name: as,
      shader: Ys
    }
  },
  57206: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => bs
    });
    var Ps = qs(43379);
    const as = "logDepthDeclaration",
      Ys = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
    Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
    const bs = {
      name: as,
      shader: Ys
    }
  },
  57275: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => bs
    });
    var Ps = qs(43379);
    const as = "logDepthVertex",
      Ys = "#ifdef LOGARITHMICDEPTH\nvertexOutputs.vFragmentDepth=1.0+vertexOutputs.position.w;vertexOutputs.position.z=log2(max(0.000001,vertexOutputs.vFragmentDepth))*uniforms.logarithmicDepthConstant;\n#endif\n";
    Ps.e.IncludesShadersStoreWGSL[as] || (Ps.e.IncludesShadersStoreWGSL[as] = Ys);
    const bs = {
      name: as,
      shader: Ys
    }
  },
  67371: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      skyVertexShaderWGSL: () => os
    });
    var Ps = qs(43379),
      as = qs(57206),
      Ys = qs(57184),
      bs = qs(57189),
      gs = qs(57257),
      vs = qs(57275),
      Fs = qs(57263);
    const zs = "skyVertexShader",
      Xs = "attribute position: vec3f;\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\nuniform world: mat4x4f;uniform view: mat4x4f;uniform viewProjection: mat4x4f;\n#ifdef POINTSIZE\nuniform pointSize: f32;\n#endif\nvarying vPositionW: vec3f;\n#ifdef VERTEXCOLOR\nvarying vColor: vec4f;\n#endif\n#include<logDepthDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.position=uniforms.viewProjection*uniforms.world* vec4f(vertexInputs.position,1.0);var worldPos: vec4f=uniforms.world* vec4f(vertexInputs.position,1.0);vertexOutputs.vPositionW= worldPos.xyz;\n#include<clipPlaneVertex>\n#include<logDepthVertex>\n#include<fogVertex>\n#ifdef VERTEXCOLOR\nvertexOutputs.vColor=vertexInputs.color;\n#endif\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    Ps.e.ShadersStoreWGSL[zs] || (Ps.e.ShadersStoreWGSL[zs] = Xs);
    const ds = [as.b, Ys.c, bs.e, gs.c, vs.e, Fs.e];
    for (const Bs of ds) Ps.e.IncludesShadersStoreWGSL[Bs.name] || (Ps.e.IncludesShadersStoreWGSL[Bs.name] = Bs.shader);
    const os = {
      name: zs,
      shader: Xs
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);