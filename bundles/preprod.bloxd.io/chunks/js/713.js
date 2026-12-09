export const id = 713;
export const ids = [713];
export const modules = {
  58540: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => bt
    });
    var Lt = ht(44701);
    const Rt = "clipPlaneVertex",
      At = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nvertexOutputs.fClipDistance4=dot(worldPos,uniforms.vClipPlane4);\n#endif\n#ifdef CLIPPLANE5\nvertexOutputs.fClipDistance5=dot(worldPos,uniforms.vClipPlane5);\n#endif\n#ifdef CLIPPLANE6\nvertexOutputs.fClipDistance6=dot(worldPos,uniforms.vClipPlane6);\n#endif\n";
    Lt.d.IncludesShadersStoreWGSL[Rt] || (Lt.d.IncludesShadersStoreWGSL[Rt] = At);
    const bt = {
      name: Rt,
      shader: At
    }
  },
  58442: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => bt
    });
    var Lt = ht(44701);
    const Rt = "clipPlaneVertexDeclaration",
      At = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nuniform vClipPlane4: vec4<f32>;varying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nuniform vClipPlane5: vec4<f32>;varying fClipDistance5: f32;\n#endif\n#ifdef CLIPPLANE6\nuniform vClipPlane6: vec4<f32>;varying fClipDistance6: f32;\n#endif\n";
    Lt.d.IncludesShadersStoreWGSL[Rt] || (Lt.d.IncludesShadersStoreWGSL[Rt] = At);
    const bt = {
      name: Rt,
      shader: At
    }
  },
  58544: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => bt
    });
    var Lt = ht(44701);
    const Rt = "fogVertex",
      At = "#ifdef FOG\n#ifdef SCENE_UBO\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#else\nvertexOutputs.vFogDistance=(uniforms.view*worldPos).xyz;\n#endif\n#endif\n";
    Lt.d.IncludesShadersStoreWGSL[Rt] || (Lt.d.IncludesShadersStoreWGSL[Rt] = At);
    const bt = {
      name: Rt,
      shader: At
    }
  },
  58445: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => bt
    });
    var Lt = ht(44701);
    const Rt = "fogVertexDeclaration",
      At = "#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n";
    Lt.d.IncludesShadersStoreWGSL[Rt] || (Lt.d.IncludesShadersStoreWGSL[Rt] = At);
    const bt = {
      name: Rt,
      shader: At
    }
  },
  58466: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => bt
    });
    var Lt = ht(44701);
    const Rt = "logDepthDeclaration",
      At = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
    Lt.d.IncludesShadersStoreWGSL[Rt] || (Lt.d.IncludesShadersStoreWGSL[Rt] = At);
    const bt = {
      name: Rt,
      shader: At
    }
  },
  58556: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => bt
    });
    var Lt = ht(44701);
    const Rt = "logDepthVertex",
      At = "#ifdef LOGARITHMICDEPTH\nvertexOutputs.vFragmentDepth=1.0+vertexOutputs.position.w;vertexOutputs.position.z=log2(max(0.000001,vertexOutputs.vFragmentDepth))*uniforms.logarithmicDepthConstant;\n#endif\n";
    Lt.d.IncludesShadersStoreWGSL[Rt] || (Lt.d.IncludesShadersStoreWGSL[Rt] = At);
    const bt = {
      name: Rt,
      shader: At
    }
  },
  68510: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      skyVertexShaderWGSL: () => Ot
    });
    var Lt = ht(44701),
      Rt = ht(58466),
      At = ht(58442),
      bt = ht(58445),
      Ut = ht(58540),
      Gt = ht(58556),
      et = ht(58544);
    const kt = "skyVertexShader",
      mt = "attribute position: vec3f;\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\nuniform world: mat4x4f;uniform view: mat4x4f;uniform viewProjection: mat4x4f;\n#ifdef POINTSIZE\nuniform pointSize: f32;\n#endif\nvarying vPositionW: vec3f;\n#ifdef VERTEXCOLOR\nvarying vColor: vec4f;\n#endif\n#include<logDepthDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.position=uniforms.viewProjection*uniforms.world* vec4f(vertexInputs.position,1.0);var worldPos: vec4f=uniforms.world* vec4f(vertexInputs.position,1.0);vertexOutputs.vPositionW= worldPos.xyz;\n#include<clipPlaneVertex>\n#include<logDepthVertex>\n#include<fogVertex>\n#ifdef VERTEXCOLOR\nvertexOutputs.vColor=vertexInputs.color;\n#endif\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    Lt.d.ShadersStoreWGSL[kt] || (Lt.d.ShadersStoreWGSL[kt] = mt);
    const Tt = [Rt.b, At.c, bt.d, Ut.d, Gt.d, et.d];
    for (const rt of Tt) Lt.d.IncludesShadersStoreWGSL[rt.name] || (Lt.d.IncludesShadersStoreWGSL[rt.name] = rt.shader);
    const Ot = {
      name: kt,
      shader: mt
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);