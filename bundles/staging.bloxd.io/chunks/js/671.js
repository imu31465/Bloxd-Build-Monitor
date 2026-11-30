export const id = 671;
export const ids = [671];
export const modules = {
  55223: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ks
    });
    var Ts = fs(42261);
    const ws = "clipPlaneVertex",
      Ds = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nvertexOutputs.fClipDistance4=dot(worldPos,uniforms.vClipPlane4);\n#endif\n#ifdef CLIPPLANE5\nvertexOutputs.fClipDistance5=dot(worldPos,uniforms.vClipPlane5);\n#endif\n#ifdef CLIPPLANE6\nvertexOutputs.fClipDistance6=dot(worldPos,uniforms.vClipPlane6);\n#endif\n";
    Ts.d.IncludesShadersStoreWGSL[ws] || (Ts.d.IncludesShadersStoreWGSL[ws] = Ds);
    const Ks = {
      name: ws,
      shader: Ds
    }
  },
  55139: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ks
    });
    var Ts = fs(42261);
    const ws = "clipPlaneVertexDeclaration",
      Ds = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nuniform vClipPlane4: vec4<f32>;varying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nuniform vClipPlane5: vec4<f32>;varying fClipDistance5: f32;\n#endif\n#ifdef CLIPPLANE6\nuniform vClipPlane6: vec4<f32>;varying fClipDistance6: f32;\n#endif\n";
    Ts.d.IncludesShadersStoreWGSL[ws] || (Ts.d.IncludesShadersStoreWGSL[ws] = Ds);
    const Ks = {
      name: ws,
      shader: Ds
    }
  },
  55232: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ks
    });
    var Ts = fs(42261);
    const ws = "fogVertex",
      Ds = "#ifdef FOG\n#ifdef SCENE_UBO\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#else\nvertexOutputs.vFogDistance=(uniforms.view*worldPos).xyz;\n#endif\n#endif\n";
    Ts.d.IncludesShadersStoreWGSL[ws] || (Ts.d.IncludesShadersStoreWGSL[ws] = Ds);
    const Ks = {
      name: ws,
      shader: Ds
    }
  },
  55148: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ks
    });
    var Ts = fs(42261);
    const ws = "fogVertexDeclaration",
      Ds = "#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n";
    Ts.d.IncludesShadersStoreWGSL[ws] || (Ts.d.IncludesShadersStoreWGSL[ws] = Ds);
    const Ks = {
      name: ws,
      shader: Ds
    }
  },
  55171: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ks
    });
    var Ts = fs(42261);
    const ws = "logDepthDeclaration",
      Ds = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
    Ts.d.IncludesShadersStoreWGSL[ws] || (Ts.d.IncludesShadersStoreWGSL[ws] = Ds);
    const Ks = {
      name: ws,
      shader: Ds
    }
  },
  55243: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ks
    });
    var Ts = fs(42261);
    const ws = "logDepthVertex",
      Ds = "#ifdef LOGARITHMICDEPTH\nvertexOutputs.vFragmentDepth=1.0+vertexOutputs.position.w;vertexOutputs.position.z=log2(max(0.000001,vertexOutputs.vFragmentDepth))*uniforms.logarithmicDepthConstant;\n#endif\n";
    Ts.d.IncludesShadersStoreWGSL[ws] || (Ts.d.IncludesShadersStoreWGSL[ws] = Ds);
    const Ks = {
      name: ws,
      shader: Ds
    }
  },
  65218: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      skyVertexShaderWGSL: () => Bs
    });
    var Ts = fs(42261),
      ws = fs(55171),
      Ds = fs(55139),
      Ks = fs(55148),
      ls = fs(55223),
      Fs = fs(55243),
      vs = fs(55232);
    const Us = "skyVertexShader",
      Hs = "attribute position: vec3f;\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\nuniform world: mat4x4f;uniform view: mat4x4f;uniform viewProjection: mat4x4f;\n#ifdef POINTSIZE\nuniform pointSize: f32;\n#endif\nvarying vPositionW: vec3f;\n#ifdef VERTEXCOLOR\nvarying vColor: vec4f;\n#endif\n#include<logDepthDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.position=uniforms.viewProjection*uniforms.world* vec4f(vertexInputs.position,1.0);var worldPos: vec4f=uniforms.world* vec4f(vertexInputs.position,1.0);vertexOutputs.vPositionW= worldPos.xyz;\n#include<clipPlaneVertex>\n#include<logDepthVertex>\n#include<fogVertex>\n#ifdef VERTEXCOLOR\nvertexOutputs.vColor=vertexInputs.color;\n#endif\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    Ts.d.ShadersStoreWGSL[Us] || (Ts.d.ShadersStoreWGSL[Us] = Hs);
    const as = [ws.d, Ds.b, Ks.b, ls.b, Fs.c, vs.b];
    for (const Os of as) Ts.d.IncludesShadersStoreWGSL[Os.name] || (Ts.d.IncludesShadersStoreWGSL[Os.name] = Os.shader);
    const Bs = {
      name: Us,
      shader: Hs
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);