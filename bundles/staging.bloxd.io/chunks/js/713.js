export const id = 713;
export const ids = [713];
export const modules = {
  58255: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Es
    });
    var us = Gs(44377);
    const ns = "clipPlaneVertex",
      cs = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nvertexOutputs.fClipDistance4=dot(worldPos,uniforms.vClipPlane4);\n#endif\n#ifdef CLIPPLANE5\nvertexOutputs.fClipDistance5=dot(worldPos,uniforms.vClipPlane5);\n#endif\n#ifdef CLIPPLANE6\nvertexOutputs.fClipDistance6=dot(worldPos,uniforms.vClipPlane6);\n#endif\n";
    us.e.IncludesShadersStoreWGSL[ns] || (us.e.IncludesShadersStoreWGSL[ns] = cs);
    const Es = {
      name: ns,
      shader: cs
    }
  },
  58172: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Es
    });
    var us = Gs(44377);
    const ns = "clipPlaneVertexDeclaration",
      cs = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nuniform vClipPlane4: vec4<f32>;varying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nuniform vClipPlane5: vec4<f32>;varying fClipDistance5: f32;\n#endif\n#ifdef CLIPPLANE6\nuniform vClipPlane6: vec4<f32>;varying fClipDistance6: f32;\n#endif\n";
    us.e.IncludesShadersStoreWGSL[ns] || (us.e.IncludesShadersStoreWGSL[ns] = cs);
    const Es = {
      name: ns,
      shader: cs
    }
  },
  58258: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Es
    });
    var us = Gs(44377);
    const ns = "fogVertex",
      cs = "#ifdef FOG\n#ifdef SCENE_UBO\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#else\nvertexOutputs.vFogDistance=(uniforms.view*worldPos).xyz;\n#endif\n#endif\n";
    us.e.IncludesShadersStoreWGSL[ns] || (us.e.IncludesShadersStoreWGSL[ns] = cs);
    const Es = {
      name: ns,
      shader: cs
    }
  },
  58180: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Es
    });
    var us = Gs(44377);
    const ns = "fogVertexDeclaration",
      cs = "#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n";
    us.e.IncludesShadersStoreWGSL[ns] || (us.e.IncludesShadersStoreWGSL[ns] = cs);
    const Es = {
      name: ns,
      shader: cs
    }
  },
  58196: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Es
    });
    var us = Gs(44377);
    const ns = "logDepthDeclaration",
      cs = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
    us.e.IncludesShadersStoreWGSL[ns] || (us.e.IncludesShadersStoreWGSL[ns] = cs);
    const Es = {
      name: ns,
      shader: cs
    }
  },
  58280: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Es
    });
    var us = Gs(44377);
    const ns = "logDepthVertex",
      cs = "#ifdef LOGARITHMICDEPTH\nvertexOutputs.vFragmentDepth=1.0+vertexOutputs.position.w;vertexOutputs.position.z=log2(max(0.000001,vertexOutputs.vFragmentDepth))*uniforms.logarithmicDepthConstant;\n#endif\n";
    us.e.IncludesShadersStoreWGSL[ns] || (us.e.IncludesShadersStoreWGSL[ns] = cs);
    const Es = {
      name: ns,
      shader: cs
    }
  },
  68311: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      skyVertexShaderWGSL: () => xs
    });
    var us = Gs(44377),
      ns = Gs(58196),
      cs = Gs(58172),
      Es = Gs(58180),
      Ks = Gs(58255),
      bs = Gs(58280),
      os = Gs(58258);
    const Zs = "skyVertexShader",
      Us = "attribute position: vec3f;\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\nuniform world: mat4x4f;uniform view: mat4x4f;uniform viewProjection: mat4x4f;\n#ifdef POINTSIZE\nuniform pointSize: f32;\n#endif\nvarying vPositionW: vec3f;\n#ifdef VERTEXCOLOR\nvarying vColor: vec4f;\n#endif\n#include<logDepthDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.position=uniforms.viewProjection*uniforms.world* vec4f(vertexInputs.position,1.0);var worldPos: vec4f=uniforms.world* vec4f(vertexInputs.position,1.0);vertexOutputs.vPositionW= worldPos.xyz;\n#include<clipPlaneVertex>\n#include<logDepthVertex>\n#include<fogVertex>\n#ifdef VERTEXCOLOR\nvertexOutputs.vColor=vertexInputs.color;\n#endif\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    us.e.ShadersStoreWGSL[Zs] || (us.e.ShadersStoreWGSL[Zs] = Us);
    const Ps = [ns.e, cs.e, Es.c, Ks.c, bs.c, os.c];
    for (const qs of Ps) us.e.IncludesShadersStoreWGSL[qs.name] || (us.e.IncludesShadersStoreWGSL[qs.name] = qs.shader);
    const xs = {
      name: Zs,
      shader: Us
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);