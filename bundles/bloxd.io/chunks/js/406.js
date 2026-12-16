export const id = 406;
export const ids = [406];
export const modules = {
  56268: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => jw
    });
    var Fw = Uw(42936);
    const Dw = "clipPlaneVertex",
      uw = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nvertexOutputs.fClipDistance4=dot(worldPos,uniforms.vClipPlane4);\n#endif\n#ifdef CLIPPLANE5\nvertexOutputs.fClipDistance5=dot(worldPos,uniforms.vClipPlane5);\n#endif\n#ifdef CLIPPLANE6\nvertexOutputs.fClipDistance6=dot(worldPos,uniforms.vClipPlane6);\n#endif\n";
    Fw.d.IncludesShadersStoreWGSL[Dw] || (Fw.d.IncludesShadersStoreWGSL[Dw] = uw);
    const jw = {
      name: Dw,
      shader: uw
    }
  },
  56239: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => jw
    });
    var Fw = Uw(42936);
    const Dw = "clipPlaneVertexDeclaration",
      uw = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nuniform vClipPlane4: vec4<f32>;varying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nuniform vClipPlane5: vec4<f32>;varying fClipDistance5: f32;\n#endif\n#ifdef CLIPPLANE6\nuniform vClipPlane6: vec4<f32>;varying fClipDistance6: f32;\n#endif\n";
    Fw.d.IncludesShadersStoreWGSL[Dw] || (Fw.d.IncludesShadersStoreWGSL[Dw] = uw);
    const jw = {
      name: Dw,
      shader: uw
    }
  },
  56271: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => jw
    });
    var Fw = Uw(42936);
    const Dw = "fogVertex",
      uw = "#ifdef FOG\n#ifdef SCENE_UBO\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#else\nvertexOutputs.vFogDistance=(uniforms.view*worldPos).xyz;\n#endif\n#endif\n";
    Fw.d.IncludesShadersStoreWGSL[Dw] || (Fw.d.IncludesShadersStoreWGSL[Dw] = uw);
    const jw = {
      name: Dw,
      shader: uw
    }
  },
  56247: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => jw
    });
    var Fw = Uw(42936);
    const Dw = "fogVertexDeclaration",
      uw = "#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n";
    Fw.d.IncludesShadersStoreWGSL[Dw] || (Fw.d.IncludesShadersStoreWGSL[Dw] = uw);
    const jw = {
      name: Dw,
      shader: uw
    }
  },
  56254: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => jw
    });
    var Fw = Uw(42936);
    const Dw = "logDepthDeclaration",
      uw = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
    Fw.d.IncludesShadersStoreWGSL[Dw] || (Fw.d.IncludesShadersStoreWGSL[Dw] = uw);
    const jw = {
      name: Dw,
      shader: uw
    }
  },
  56276: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => jw
    });
    var Fw = Uw(42936);
    const Dw = "logDepthVertex",
      uw = "#ifdef LOGARITHMICDEPTH\nvertexOutputs.vFragmentDepth=1.0+vertexOutputs.position.w;vertexOutputs.position.z=log2(max(0.000001,vertexOutputs.vFragmentDepth))*uniforms.logarithmicDepthConstant;\n#endif\n";
    Fw.d.IncludesShadersStoreWGSL[Dw] || (Fw.d.IncludesShadersStoreWGSL[Dw] = uw);
    const jw = {
      name: Dw,
      shader: uw
    }
  },
  68850: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      skyVertexShaderWGSL: () => Qw
    });
    var Fw = Uw(42936),
      Dw = Uw(56254),
      uw = Uw(56239),
      jw = Uw(56247),
      pw = Uw(56268),
      ow = Uw(56276),
      Lw = Uw(56271);
    const Kw = "skyVertexShader",
      tw = "attribute position: vec3f;\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\nuniform world: mat4x4f;uniform view: mat4x4f;uniform viewProjection: mat4x4f;\n#ifdef POINTSIZE\nuniform pointSize: f32;\n#endif\nvarying vPositionW: vec3f;\n#ifdef VERTEXCOLOR\nvarying vColor: vec4f;\n#endif\n#include<logDepthDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.position=uniforms.viewProjection*uniforms.world* vec4f(vertexInputs.position,1.0);var worldPos: vec4f=uniforms.world* vec4f(vertexInputs.position,1.0);vertexOutputs.vPositionW= worldPos.xyz;\n#include<clipPlaneVertex>\n#include<logDepthVertex>\n#include<fogVertex>\n#ifdef VERTEXCOLOR\nvertexOutputs.vColor=vertexInputs.color;\n#endif\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    Fw.d.ShadersStoreWGSL[Kw] || (Fw.d.ShadersStoreWGSL[Kw] = tw);
    const ew = [Dw.e, uw.b, jw.c, pw.b, ow.c, Lw.d];
    for (const hw of ew) Fw.d.IncludesShadersStoreWGSL[hw.name] || (Fw.d.IncludesShadersStoreWGSL[hw.name] = hw.shader);
    const Qw = {
      name: Kw,
      shader: tw
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);