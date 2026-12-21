export const id = 406;
export const ids = [406];
export const modules = {
  56172: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => wk
    });
    var rk = jk(43187);
    const Yk = "clipPlaneVertex",
      Qk = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nvertexOutputs.fClipDistance4=dot(worldPos,uniforms.vClipPlane4);\n#endif\n#ifdef CLIPPLANE5\nvertexOutputs.fClipDistance5=dot(worldPos,uniforms.vClipPlane5);\n#endif\n#ifdef CLIPPLANE6\nvertexOutputs.fClipDistance6=dot(worldPos,uniforms.vClipPlane6);\n#endif\n";
    rk.e.IncludesShadersStoreWGSL[Yk] || (rk.e.IncludesShadersStoreWGSL[Yk] = Qk);
    const wk = {
      name: Yk,
      shader: Qk
    }
  },
  56141: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => wk
    });
    var rk = jk(43187);
    const Yk = "clipPlaneVertexDeclaration",
      Qk = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nuniform vClipPlane4: vec4<f32>;varying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nuniform vClipPlane5: vec4<f32>;varying fClipDistance5: f32;\n#endif\n#ifdef CLIPPLANE6\nuniform vClipPlane6: vec4<f32>;varying fClipDistance6: f32;\n#endif\n";
    rk.e.IncludesShadersStoreWGSL[Yk] || (rk.e.IncludesShadersStoreWGSL[Yk] = Qk);
    const wk = {
      name: Yk,
      shader: Qk
    }
  },
  56179: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => wk
    });
    var rk = jk(43187);
    const Yk = "fogVertex",
      Qk = "#ifdef FOG\n#ifdef SCENE_UBO\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#else\nvertexOutputs.vFogDistance=(uniforms.view*worldPos).xyz;\n#endif\n#endif\n";
    rk.e.IncludesShadersStoreWGSL[Yk] || (rk.e.IncludesShadersStoreWGSL[Yk] = Qk);
    const wk = {
      name: Yk,
      shader: Qk
    }
  },
  56144: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => wk
    });
    var rk = jk(43187);
    const Yk = "fogVertexDeclaration",
      Qk = "#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n";
    rk.e.IncludesShadersStoreWGSL[Yk] || (rk.e.IncludesShadersStoreWGSL[Yk] = Qk);
    const wk = {
      name: Yk,
      shader: Qk
    }
  },
  56153: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => wk
    });
    var rk = jk(43187);
    const Yk = "logDepthDeclaration",
      Qk = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
    rk.e.IncludesShadersStoreWGSL[Yk] || (rk.e.IncludesShadersStoreWGSL[Yk] = Qk);
    const wk = {
      name: Yk,
      shader: Qk
    }
  },
  56189: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => wk
    });
    var rk = jk(43187);
    const Yk = "logDepthVertex",
      Qk = "#ifdef LOGARITHMICDEPTH\nvertexOutputs.vFragmentDepth=1.0+vertexOutputs.position.w;vertexOutputs.position.z=log2(max(0.000001,vertexOutputs.vFragmentDepth))*uniforms.logarithmicDepthConstant;\n#endif\n";
    rk.e.IncludesShadersStoreWGSL[Yk] || (rk.e.IncludesShadersStoreWGSL[Yk] = Qk);
    const wk = {
      name: Yk,
      shader: Qk
    }
  },
  68690: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      skyVertexShaderWGSL: () => Ek
    });
    var rk = jk(43187),
      Yk = jk(56153),
      Qk = jk(56141),
      wk = jk(56144),
      Tk = jk(56172),
      ck = jk(56189),
      yk = jk(56179);
    const Uk = "skyVertexShader",
      Ak = "attribute position: vec3f;\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\nuniform world: mat4x4f;uniform view: mat4x4f;uniform viewProjection: mat4x4f;\n#ifdef POINTSIZE\nuniform pointSize: f32;\n#endif\nvarying vPositionW: vec3f;\n#ifdef VERTEXCOLOR\nvarying vColor: vec4f;\n#endif\n#include<logDepthDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.position=uniforms.viewProjection*uniforms.world* vec4f(vertexInputs.position,1.0);var worldPos: vec4f=uniforms.world* vec4f(vertexInputs.position,1.0);vertexOutputs.vPositionW= worldPos.xyz;\n#include<clipPlaneVertex>\n#include<logDepthVertex>\n#include<fogVertex>\n#ifdef VERTEXCOLOR\nvertexOutputs.vColor=vertexInputs.color;\n#endif\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    rk.e.ShadersStoreWGSL[Uk] || (rk.e.ShadersStoreWGSL[Uk] = Ak);
    const Ck = [Yk.b, Qk.b, wk.d, Tk.d, ck.b, yk.d];
    for (const Gk of Ck) rk.e.IncludesShadersStoreWGSL[Gk.name] || (rk.e.IncludesShadersStoreWGSL[Gk.name] = Gk.shader);
    const Ek = {
      name: Uk,
      shader: Ak
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);