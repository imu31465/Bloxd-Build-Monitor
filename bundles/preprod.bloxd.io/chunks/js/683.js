export const id = 683;
export const ids = [683];
export const modules = {
  56125: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => IV
    });
    var tV = PV(43189);
    const pV = "clipPlaneVertex",
      fV = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nvertexOutputs.fClipDistance4=dot(worldPos,uniforms.vClipPlane4);\n#endif\n#ifdef CLIPPLANE5\nvertexOutputs.fClipDistance5=dot(worldPos,uniforms.vClipPlane5);\n#endif\n#ifdef CLIPPLANE6\nvertexOutputs.fClipDistance6=dot(worldPos,uniforms.vClipPlane6);\n#endif\n";
    tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
    const IV = {
      name: pV,
      shader: fV
    }
  },
  56021: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => IV
    });
    var tV = PV(43189);
    const pV = "clipPlaneVertexDeclaration",
      fV = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nuniform vClipPlane4: vec4<f32>;varying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nuniform vClipPlane5: vec4<f32>;varying fClipDistance5: f32;\n#endif\n#ifdef CLIPPLANE6\nuniform vClipPlane6: vec4<f32>;varying fClipDistance6: f32;\n#endif\n";
    tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
    const IV = {
      name: pV,
      shader: fV
    }
  },
  56128: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => IV
    });
    var tV = PV(43189);
    const pV = "fogVertex",
      fV = "#ifdef FOG\n#ifdef SCENE_UBO\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#else\nvertexOutputs.vFogDistance=(uniforms.view*worldPos).xyz;\n#endif\n#endif\n";
    tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
    const IV = {
      name: pV,
      shader: fV
    }
  },
  56028: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => IV
    });
    var tV = PV(43189);
    const pV = "fogVertexDeclaration",
      fV = "#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n";
    tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
    const IV = {
      name: pV,
      shader: fV
    }
  },
  56048: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => IV
    });
    var tV = PV(43189);
    const pV = "logDepthDeclaration",
      fV = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
    tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
    const IV = {
      name: pV,
      shader: fV
    }
  },
  56148: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => IV
    });
    var tV = PV(43189);
    const pV = "logDepthVertex",
      fV = "#ifdef LOGARITHMICDEPTH\nvertexOutputs.vFragmentDepth=1.0+vertexOutputs.position.w;vertexOutputs.position.z=log2(max(0.000001,vertexOutputs.vFragmentDepth))*uniforms.logarithmicDepthConstant;\n#endif\n";
    tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
    const IV = {
      name: pV,
      shader: fV
    }
  },
  65947: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      skyVertexShaderWGSL: () => kV
    });
    var tV = PV(43189),
      pV = PV(56048),
      fV = PV(56021),
      IV = PV(56028),
      SV = PV(56125),
      gV = PV(56148),
      jV = PV(56128);
    const ZV = "skyVertexShader",
      cV = "attribute position: vec3f;\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\nuniform world: mat4x4f;uniform view: mat4x4f;uniform viewProjection: mat4x4f;\n#ifdef POINTSIZE\nuniform pointSize: f32;\n#endif\nvarying vPositionW: vec3f;\n#ifdef VERTEXCOLOR\nvarying vColor: vec4f;\n#endif\n#include<logDepthDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.position=uniforms.viewProjection*uniforms.world* vec4f(vertexInputs.position,1.0);var worldPos: vec4f=uniforms.world* vec4f(vertexInputs.position,1.0);vertexOutputs.vPositionW= worldPos.xyz;\n#include<clipPlaneVertex>\n#include<logDepthVertex>\n#include<fogVertex>\n#ifdef VERTEXCOLOR\nvertexOutputs.vColor=vertexInputs.color;\n#endif\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    tV.d.ShadersStoreWGSL[ZV] || (tV.d.ShadersStoreWGSL[ZV] = cV);
    const bV = [pV.e, fV.e, IV.e, SV.e, gV.e, jV.e];
    for (const LV of bV) tV.d.IncludesShadersStoreWGSL[LV.name] || (tV.d.IncludesShadersStoreWGSL[LV.name] = LV.shader);
    const kV = {
      name: ZV,
      shader: cV
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);