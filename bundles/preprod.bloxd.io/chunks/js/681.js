export const id = 681;
export const ids = [681];
export const modules = {
  55803: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => WF
    });
    var HF = pF(42669);
    const oF = "clipPlaneVertex",
      vF = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nvertexOutputs.fClipDistance4=dot(worldPos,uniforms.vClipPlane4);\n#endif\n#ifdef CLIPPLANE5\nvertexOutputs.fClipDistance5=dot(worldPos,uniforms.vClipPlane5);\n#endif\n#ifdef CLIPPLANE6\nvertexOutputs.fClipDistance6=dot(worldPos,uniforms.vClipPlane6);\n#endif\n";
    HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
    const WF = {
      name: oF,
      shader: vF
    }
  },
  55705: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => WF
    });
    var HF = pF(42669);
    const oF = "clipPlaneVertexDeclaration",
      vF = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nuniform vClipPlane4: vec4<f32>;varying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nuniform vClipPlane5: vec4<f32>;varying fClipDistance5: f32;\n#endif\n#ifdef CLIPPLANE6\nuniform vClipPlane6: vec4<f32>;varying fClipDistance6: f32;\n#endif\n";
    HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
    const WF = {
      name: oF,
      shader: vF
    }
  },
  55812: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => WF
    });
    var HF = pF(42669);
    const oF = "fogVertex",
      vF = "#ifdef FOG\n#ifdef SCENE_UBO\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#else\nvertexOutputs.vFogDistance=(uniforms.view*worldPos).xyz;\n#endif\n#endif\n";
    HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
    const WF = {
      name: oF,
      shader: vF
    }
  },
  55711: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => WF
    });
    var HF = pF(42669);
    const oF = "fogVertexDeclaration",
      vF = "#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n";
    HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
    const WF = {
      name: oF,
      shader: vF
    }
  },
  55734: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => WF
    });
    var HF = pF(42669);
    const oF = "logDepthDeclaration",
      vF = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
    HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
    const WF = {
      name: oF,
      shader: vF
    }
  },
  55824: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => WF
    });
    var HF = pF(42669);
    const oF = "logDepthVertex",
      vF = "#ifdef LOGARITHMICDEPTH\nvertexOutputs.vFragmentDepth=1.0+vertexOutputs.position.w;vertexOutputs.position.z=log2(max(0.000001,vertexOutputs.vFragmentDepth))*uniforms.logarithmicDepthConstant;\n#endif\n";
    HF.c.IncludesShadersStoreWGSL[oF] || (HF.c.IncludesShadersStoreWGSL[oF] = vF);
    const WF = {
      name: oF,
      shader: vF
    }
  },
  65793: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      skyVertexShaderWGSL: () => iF
    });
    var HF = pF(42669),
      oF = pF(55734),
      vF = pF(55705),
      WF = pF(55711),
      tF = pF(55803),
      KF = pF(55824),
      zF = pF(55812);
    const CF = "skyVertexShader",
      qF = "attribute position: vec3f;\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\nuniform world: mat4x4f;uniform view: mat4x4f;uniform viewProjection: mat4x4f;\n#ifdef POINTSIZE\nuniform pointSize: f32;\n#endif\nvarying vPositionW: vec3f;\n#ifdef VERTEXCOLOR\nvarying vColor: vec4f;\n#endif\n#include<logDepthDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.position=uniforms.viewProjection*uniforms.world* vec4f(vertexInputs.position,1.0);var worldPos: vec4f=uniforms.world* vec4f(vertexInputs.position,1.0);vertexOutputs.vPositionW= worldPos.xyz;\n#include<clipPlaneVertex>\n#include<logDepthVertex>\n#include<fogVertex>\n#ifdef VERTEXCOLOR\nvertexOutputs.vColor=vertexInputs.color;\n#endif\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    HF.c.ShadersStoreWGSL[CF] || (HF.c.ShadersStoreWGSL[CF] = qF);
    const gF = [oF.c, vF.b, WF.d, tF.b, KF.d, zF.d];
    for (const lF of gF) HF.c.IncludesShadersStoreWGSL[lF.name] || (HF.c.IncludesShadersStoreWGSL[lF.name] = lF.shader);
    const iF = {
      name: CF,
      shader: qF
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);