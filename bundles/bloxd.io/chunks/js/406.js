export const id = 406;
export const ids = [406];
export const modules = {
  55885: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => Ye
    });
    var Me = Ne(42965);
    const qe = "clipPlaneVertex",
      ye = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nvertexOutputs.fClipDistance4=dot(worldPos,uniforms.vClipPlane4);\n#endif\n#ifdef CLIPPLANE5\nvertexOutputs.fClipDistance5=dot(worldPos,uniforms.vClipPlane5);\n#endif\n#ifdef CLIPPLANE6\nvertexOutputs.fClipDistance6=dot(worldPos,uniforms.vClipPlane6);\n#endif\n";
    Me.e.IncludesShadersStoreWGSL[qe] || (Me.e.IncludesShadersStoreWGSL[qe] = ye);
    const Ye = {
      name: qe,
      shader: ye
    }
  },
  55849: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => Ye
    });
    var Me = Ne(42965);
    const qe = "clipPlaneVertexDeclaration",
      ye = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nuniform vClipPlane4: vec4<f32>;varying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nuniform vClipPlane5: vec4<f32>;varying fClipDistance5: f32;\n#endif\n#ifdef CLIPPLANE6\nuniform vClipPlane6: vec4<f32>;varying fClipDistance6: f32;\n#endif\n";
    Me.e.IncludesShadersStoreWGSL[qe] || (Me.e.IncludesShadersStoreWGSL[qe] = ye);
    const Ye = {
      name: qe,
      shader: ye
    }
  },
  55888: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => Ye
    });
    var Me = Ne(42965);
    const qe = "fogVertex",
      ye = "#ifdef FOG\n#ifdef SCENE_UBO\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#else\nvertexOutputs.vFogDistance=(uniforms.view*worldPos).xyz;\n#endif\n#endif\n";
    Me.e.IncludesShadersStoreWGSL[qe] || (Me.e.IncludesShadersStoreWGSL[qe] = ye);
    const Ye = {
      name: qe,
      shader: ye
    }
  },
  55853: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Ye
    });
    var Me = Ne(42965);
    const qe = "fogVertexDeclaration",
      ye = "#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n";
    Me.e.IncludesShadersStoreWGSL[qe] || (Me.e.IncludesShadersStoreWGSL[qe] = ye);
    const Ye = {
      name: qe,
      shader: ye
    }
  },
  55859: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Ye
    });
    var Me = Ne(42965);
    const qe = "logDepthDeclaration",
      ye = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
    Me.e.IncludesShadersStoreWGSL[qe] || (Me.e.IncludesShadersStoreWGSL[qe] = ye);
    const Ye = {
      name: qe,
      shader: ye
    }
  },
  55898: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Ye
    });
    var Me = Ne(42965);
    const qe = "logDepthVertex",
      ye = "#ifdef LOGARITHMICDEPTH\nvertexOutputs.vFragmentDepth=1.0+vertexOutputs.position.w;vertexOutputs.position.z=log2(max(0.000001,vertexOutputs.vFragmentDepth))*uniforms.logarithmicDepthConstant;\n#endif\n";
    Me.e.IncludesShadersStoreWGSL[qe] || (Me.e.IncludesShadersStoreWGSL[qe] = ye);
    const Ye = {
      name: qe,
      shader: ye
    }
  },
  68502: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      skyVertexShaderWGSL: () => Le
    });
    var Me = Ne(42965),
      qe = Ne(55859),
      ye = Ne(55849),
      Ye = Ne(55853),
      te = Ne(55885),
      le = Ne(55898),
      se = Ne(55888);
    const Qe = "skyVertexShader",
      xe = "attribute position: vec3f;\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\nuniform world: mat4x4f;uniform view: mat4x4f;uniform viewProjection: mat4x4f;\n#ifdef POINTSIZE\nuniform pointSize: f32;\n#endif\nvarying vPositionW: vec3f;\n#ifdef VERTEXCOLOR\nvarying vColor: vec4f;\n#endif\n#include<logDepthDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.position=uniforms.viewProjection*uniforms.world* vec4f(vertexInputs.position,1.0);var worldPos: vec4f=uniforms.world* vec4f(vertexInputs.position,1.0);vertexOutputs.vPositionW= worldPos.xyz;\n#include<clipPlaneVertex>\n#include<logDepthVertex>\n#include<fogVertex>\n#ifdef VERTEXCOLOR\nvertexOutputs.vColor=vertexInputs.color;\n#endif\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    Me.e.ShadersStoreWGSL[Qe] || (Me.e.ShadersStoreWGSL[Qe] = xe);
    const Re = [qe.e, ye.b, Ye.e, te.b, le.e, se.b];
    for (const me of Re) Me.e.IncludesShadersStoreWGSL[me.name] || (Me.e.IncludesShadersStoreWGSL[me.name] = me.shader);
    const Le = {
      name: Qe,
      shader: xe
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);