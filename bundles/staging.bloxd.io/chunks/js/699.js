export const id = 699;
export const ids = [699];
export const modules = {
  57230: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Ps
    });
    var ks = ts(43442);
    const os = "clipPlaneVertex",
      Es = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nvertexOutputs.fClipDistance4=dot(worldPos,uniforms.vClipPlane4);\n#endif\n#ifdef CLIPPLANE5\nvertexOutputs.fClipDistance5=dot(worldPos,uniforms.vClipPlane5);\n#endif\n#ifdef CLIPPLANE6\nvertexOutputs.fClipDistance6=dot(worldPos,uniforms.vClipPlane6);\n#endif\n";
    ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
    const Ps = {
      name: os,
      shader: Es
    }
  },
  57146: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Ps
    });
    var ks = ts(43442);
    const os = "clipPlaneVertexDeclaration",
      Es = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nuniform vClipPlane4: vec4<f32>;varying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nuniform vClipPlane5: vec4<f32>;varying fClipDistance5: f32;\n#endif\n#ifdef CLIPPLANE6\nuniform vClipPlane6: vec4<f32>;varying fClipDistance6: f32;\n#endif\n";
    ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
    const Ps = {
      name: os,
      shader: Es
    }
  },
  57235: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Ps
    });
    var ks = ts(43442);
    const os = "fogVertex",
      Es = "#ifdef FOG\n#ifdef SCENE_UBO\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#else\nvertexOutputs.vFogDistance=(uniforms.view*worldPos).xyz;\n#endif\n#endif\n";
    ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
    const Ps = {
      name: os,
      shader: Es
    }
  },
  57148: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Ps
    });
    var ks = ts(43442);
    const os = "fogVertexDeclaration",
      Es = "#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n";
    ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
    const Ps = {
      name: os,
      shader: Es
    }
  },
  57166: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Ps
    });
    var ks = ts(43442);
    const os = "logDepthDeclaration",
      Es = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
    ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
    const Ps = {
      name: os,
      shader: Es
    }
  },
  57248: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Ps
    });
    var ks = ts(43442);
    const os = "logDepthVertex",
      Es = "#ifdef LOGARITHMICDEPTH\nvertexOutputs.vFragmentDepth=1.0+vertexOutputs.position.w;vertexOutputs.position.z=log2(max(0.000001,vertexOutputs.vFragmentDepth))*uniforms.logarithmicDepthConstant;\n#endif\n";
    ks.e.IncludesShadersStoreWGSL[os] || (ks.e.IncludesShadersStoreWGSL[os] = Es);
    const Ps = {
      name: os,
      shader: Es
    }
  },
  67243: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      skyVertexShaderWGSL: () => qs
    });
    var ks = ts(43442),
      os = ts(57166),
      Es = ts(57146),
      Ps = ts(57148),
      Os = ts(57230),
      zs = ts(57248),
      hs = ts(57235);
    const ps = "skyVertexShader",
      xs = "attribute position: vec3f;\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\nuniform world: mat4x4f;uniform view: mat4x4f;uniform viewProjection: mat4x4f;\n#ifdef POINTSIZE\nuniform pointSize: f32;\n#endif\nvarying vPositionW: vec3f;\n#ifdef VERTEXCOLOR\nvarying vColor: vec4f;\n#endif\n#include<logDepthDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.position=uniforms.viewProjection*uniforms.world* vec4f(vertexInputs.position,1.0);var worldPos: vec4f=uniforms.world* vec4f(vertexInputs.position,1.0);vertexOutputs.vPositionW= worldPos.xyz;\n#include<clipPlaneVertex>\n#include<logDepthVertex>\n#include<fogVertex>\n#ifdef VERTEXCOLOR\nvertexOutputs.vColor=vertexInputs.color;\n#endif\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    ks.e.ShadersStoreWGSL[ps] || (ks.e.ShadersStoreWGSL[ps] = xs);
    const Ds = [os.e, Es.e, Ps.d, Os.b, zs.b, hs.e];
    for (const fs of Ds) ks.e.IncludesShadersStoreWGSL[fs.name] || (ks.e.IncludesShadersStoreWGSL[fs.name] = fs.shader);
    const qs = {
      name: ps,
      shader: xs
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);