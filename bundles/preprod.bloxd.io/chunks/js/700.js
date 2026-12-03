export const id = 700;
export const ids = [700];
export const modules = {
  57272: (II, RI, sI) => {
    sI.d(RI, {
      c: () => eI
    });
    var WI = sI(43483);
    const QI = "clipPlaneVertex",
      TI = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nvertexOutputs.fClipDistance4=dot(worldPos,uniforms.vClipPlane4);\n#endif\n#ifdef CLIPPLANE5\nvertexOutputs.fClipDistance5=dot(worldPos,uniforms.vClipPlane5);\n#endif\n#ifdef CLIPPLANE6\nvertexOutputs.fClipDistance6=dot(worldPos,uniforms.vClipPlane6);\n#endif\n";
    WI.d.IncludesShadersStoreWGSL[QI] || (WI.d.IncludesShadersStoreWGSL[QI] = TI);
    const eI = {
      name: QI,
      shader: TI
    }
  },
  57169: (II, RI, sI) => {
    sI.d(RI, {
      c: () => eI
    });
    var WI = sI(43483);
    const QI = "clipPlaneVertexDeclaration",
      TI = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nuniform vClipPlane4: vec4<f32>;varying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nuniform vClipPlane5: vec4<f32>;varying fClipDistance5: f32;\n#endif\n#ifdef CLIPPLANE6\nuniform vClipPlane6: vec4<f32>;varying fClipDistance6: f32;\n#endif\n";
    WI.d.IncludesShadersStoreWGSL[QI] || (WI.d.IncludesShadersStoreWGSL[QI] = TI);
    const eI = {
      name: QI,
      shader: TI
    }
  },
  57280: (II, RI, sI) => {
    sI.d(RI, {
      d: () => eI
    });
    var WI = sI(43483);
    const QI = "fogVertex",
      TI = "#ifdef FOG\n#ifdef SCENE_UBO\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#else\nvertexOutputs.vFogDistance=(uniforms.view*worldPos).xyz;\n#endif\n#endif\n";
    WI.d.IncludesShadersStoreWGSL[QI] || (WI.d.IncludesShadersStoreWGSL[QI] = TI);
    const eI = {
      name: QI,
      shader: TI
    }
  },
  57178: (II, RI, sI) => {
    sI.d(RI, {
      c: () => eI
    });
    var WI = sI(43483);
    const QI = "fogVertexDeclaration",
      TI = "#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n";
    WI.d.IncludesShadersStoreWGSL[QI] || (WI.d.IncludesShadersStoreWGSL[QI] = TI);
    const eI = {
      name: QI,
      shader: TI
    }
  },
  57203: (II, RI, sI) => {
    sI.d(RI, {
      d: () => eI
    });
    var WI = sI(43483);
    const QI = "logDepthDeclaration",
      TI = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
    WI.d.IncludesShadersStoreWGSL[QI] || (WI.d.IncludesShadersStoreWGSL[QI] = TI);
    const eI = {
      name: QI,
      shader: TI
    }
  },
  57296: (II, RI, sI) => {
    sI.d(RI, {
      d: () => eI
    });
    var WI = sI(43483);
    const QI = "logDepthVertex",
      TI = "#ifdef LOGARITHMICDEPTH\nvertexOutputs.vFragmentDepth=1.0+vertexOutputs.position.w;vertexOutputs.position.z=log2(max(0.000001,vertexOutputs.vFragmentDepth))*uniforms.logarithmicDepthConstant;\n#endif\n";
    WI.d.IncludesShadersStoreWGSL[QI] || (WI.d.IncludesShadersStoreWGSL[QI] = TI);
    const eI = {
      name: QI,
      shader: TI
    }
  },
  67159: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      skyVertexShaderWGSL: () => zI
    });
    var WI = sI(43483),
      QI = sI(57203),
      TI = sI(57169),
      eI = sI(57178),
      gI = sI(57272),
      MI = sI(57296),
      OI = sI(57280);
    const lI = "skyVertexShader",
      AI = "attribute position: vec3f;\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\nuniform world: mat4x4f;uniform view: mat4x4f;uniform viewProjection: mat4x4f;\n#ifdef POINTSIZE\nuniform pointSize: f32;\n#endif\nvarying vPositionW: vec3f;\n#ifdef VERTEXCOLOR\nvarying vColor: vec4f;\n#endif\n#include<logDepthDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.position=uniforms.viewProjection*uniforms.world* vec4f(vertexInputs.position,1.0);var worldPos: vec4f=uniforms.world* vec4f(vertexInputs.position,1.0);vertexOutputs.vPositionW= worldPos.xyz;\n#include<clipPlaneVertex>\n#include<logDepthVertex>\n#include<fogVertex>\n#ifdef VERTEXCOLOR\nvertexOutputs.vColor=vertexInputs.color;\n#endif\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    WI.d.ShadersStoreWGSL[lI] || (WI.d.ShadersStoreWGSL[lI] = AI);
    const cI = [QI.d, TI.c, eI.c, gI.c, MI.d, OI.d];
    for (const JI of cI) WI.d.IncludesShadersStoreWGSL[JI.name] || (WI.d.IncludesShadersStoreWGSL[JI.name] = JI.shader);
    const zI = {
      name: lI,
      shader: AI
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);