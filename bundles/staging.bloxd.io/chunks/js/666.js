export const id = 666;
export const ids = [666];
export const modules = {
  54770: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Wt
    });
    var dt = bt(41674);
    const qt = "clipPlaneVertex",
      Kt = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nvertexOutputs.fClipDistance4=dot(worldPos,uniforms.vClipPlane4);\n#endif\n#ifdef CLIPPLANE5\nvertexOutputs.fClipDistance5=dot(worldPos,uniforms.vClipPlane5);\n#endif\n#ifdef CLIPPLANE6\nvertexOutputs.fClipDistance6=dot(worldPos,uniforms.vClipPlane6);\n#endif\n";
    dt.b.IncludesShadersStoreWGSL[qt] || (dt.b.IncludesShadersStoreWGSL[qt] = Kt);
    const Wt = {
      name: qt,
      shader: Kt
    }
  },
  54676: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Wt
    });
    var dt = bt(41674);
    const qt = "clipPlaneVertexDeclaration",
      Kt = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nuniform vClipPlane4: vec4<f32>;varying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nuniform vClipPlane5: vec4<f32>;varying fClipDistance5: f32;\n#endif\n#ifdef CLIPPLANE6\nuniform vClipPlane6: vec4<f32>;varying fClipDistance6: f32;\n#endif\n";
    dt.b.IncludesShadersStoreWGSL[qt] || (dt.b.IncludesShadersStoreWGSL[qt] = Kt);
    const Wt = {
      name: qt,
      shader: Kt
    }
  },
  54775: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Wt
    });
    var dt = bt(41674);
    const qt = "fogVertex",
      Kt = "#ifdef FOG\n#ifdef SCENE_UBO\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#else\nvertexOutputs.vFogDistance=(uniforms.view*worldPos).xyz;\n#endif\n#endif\n";
    dt.b.IncludesShadersStoreWGSL[qt] || (dt.b.IncludesShadersStoreWGSL[qt] = Kt);
    const Wt = {
      name: qt,
      shader: Kt
    }
  },
  54680: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Wt
    });
    var dt = bt(41674);
    const qt = "fogVertexDeclaration",
      Kt = "#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n";
    dt.b.IncludesShadersStoreWGSL[qt] || (dt.b.IncludesShadersStoreWGSL[qt] = Kt);
    const Wt = {
      name: qt,
      shader: Kt
    }
  },
  54700: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Wt
    });
    var dt = bt(41674);
    const qt = "logDepthDeclaration",
      Kt = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
    dt.b.IncludesShadersStoreWGSL[qt] || (dt.b.IncludesShadersStoreWGSL[qt] = Kt);
    const Wt = {
      name: qt,
      shader: Kt
    }
  },
  54796: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Wt
    });
    var dt = bt(41674);
    const qt = "logDepthVertex",
      Kt = "#ifdef LOGARITHMICDEPTH\nvertexOutputs.vFragmentDepth=1.0+vertexOutputs.position.w;vertexOutputs.position.z=log2(max(0.000001,vertexOutputs.vFragmentDepth))*uniforms.logarithmicDepthConstant;\n#endif\n";
    dt.b.IncludesShadersStoreWGSL[qt] || (dt.b.IncludesShadersStoreWGSL[qt] = Kt);
    const Wt = {
      name: qt,
      shader: Kt
    }
  },
  64718: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      skyVertexShaderWGSL: () => It
    });
    var dt = bt(41674),
      qt = bt(54700),
      Kt = bt(54676),
      Wt = bt(54680),
      Dt = bt(54770),
      Qt = bt(54796),
      Ct = bt(54775);
    const Jt = "skyVertexShader",
      Vt = "attribute position: vec3f;\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\nuniform world: mat4x4f;uniform view: mat4x4f;uniform viewProjection: mat4x4f;\n#ifdef POINTSIZE\nuniform pointSize: f32;\n#endif\nvarying vPositionW: vec3f;\n#ifdef VERTEXCOLOR\nvarying vColor: vec4f;\n#endif\n#include<logDepthDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.position=uniforms.viewProjection*uniforms.world* vec4f(vertexInputs.position,1.0);var worldPos: vec4f=uniforms.world* vec4f(vertexInputs.position,1.0);vertexOutputs.vPositionW= worldPos.xyz;\n#include<clipPlaneVertex>\n#include<logDepthVertex>\n#include<fogVertex>\n#ifdef VERTEXCOLOR\nvertexOutputs.vColor=vertexInputs.color;\n#endif\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    dt.b.ShadersStoreWGSL[Jt] || (dt.b.ShadersStoreWGSL[Jt] = Vt);
    const pt = [qt.e, Kt.d, Wt.d, Dt.c, Qt.e, Ct.b];
    for (const Tt of pt) dt.b.IncludesShadersStoreWGSL[Tt.name] || (dt.b.IncludesShadersStoreWGSL[Tt.name] = Tt.shader);
    const It = {
      name: Jt,
      shader: Vt
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);