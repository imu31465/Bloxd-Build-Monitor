export const id = 709;
export const ids = [709];
export const modules = {
  58420: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => SP
    });
    var AP = RP(44399);
    const fP = "clipPlaneVertex",
      sP = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nvertexOutputs.fClipDistance4=dot(worldPos,uniforms.vClipPlane4);\n#endif\n#ifdef CLIPPLANE5\nvertexOutputs.fClipDistance5=dot(worldPos,uniforms.vClipPlane5);\n#endif\n#ifdef CLIPPLANE6\nvertexOutputs.fClipDistance6=dot(worldPos,uniforms.vClipPlane6);\n#endif\n";
    AP.c.IncludesShadersStoreWGSL[fP] || (AP.c.IncludesShadersStoreWGSL[fP] = sP);
    const SP = {
      name: fP,
      shader: sP
    }
  },
  58347: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => SP
    });
    var AP = RP(44399);
    const fP = "clipPlaneVertexDeclaration",
      sP = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nuniform vClipPlane4: vec4<f32>;varying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nuniform vClipPlane5: vec4<f32>;varying fClipDistance5: f32;\n#endif\n#ifdef CLIPPLANE6\nuniform vClipPlane6: vec4<f32>;varying fClipDistance6: f32;\n#endif\n";
    AP.c.IncludesShadersStoreWGSL[fP] || (AP.c.IncludesShadersStoreWGSL[fP] = sP);
    const SP = {
      name: fP,
      shader: sP
    }
  },
  58423: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => SP
    });
    var AP = RP(44399);
    const fP = "fogVertex",
      sP = "#ifdef FOG\n#ifdef SCENE_UBO\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#else\nvertexOutputs.vFogDistance=(uniforms.view*worldPos).xyz;\n#endif\n#endif\n";
    AP.c.IncludesShadersStoreWGSL[fP] || (AP.c.IncludesShadersStoreWGSL[fP] = sP);
    const SP = {
      name: fP,
      shader: sP
    }
  },
  58350: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => SP
    });
    var AP = RP(44399);
    const fP = "fogVertexDeclaration",
      sP = "#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n";
    AP.c.IncludesShadersStoreWGSL[fP] || (AP.c.IncludesShadersStoreWGSL[fP] = sP);
    const SP = {
      name: fP,
      shader: sP
    }
  },
  58373: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => SP
    });
    var AP = RP(44399);
    const fP = "logDepthDeclaration",
      sP = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
    AP.c.IncludesShadersStoreWGSL[fP] || (AP.c.IncludesShadersStoreWGSL[fP] = sP);
    const SP = {
      name: fP,
      shader: sP
    }
  },
  58446: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => SP
    });
    var AP = RP(44399);
    const fP = "logDepthVertex",
      sP = "#ifdef LOGARITHMICDEPTH\nvertexOutputs.vFragmentDepth=1.0+vertexOutputs.position.w;vertexOutputs.position.z=log2(max(0.000001,vertexOutputs.vFragmentDepth))*uniforms.logarithmicDepthConstant;\n#endif\n";
    AP.c.IncludesShadersStoreWGSL[fP] || (AP.c.IncludesShadersStoreWGSL[fP] = sP);
    const SP = {
      name: fP,
      shader: sP
    }
  },
  68322: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      skyVertexShaderWGSL: () => vP
    });
    var AP = RP(44399),
      fP = RP(58373),
      sP = RP(58347),
      SP = RP(58350),
      GP = RP(58420),
      lP = RP(58446),
      wP = RP(58423);
    const IP = "skyVertexShader",
      gP = "attribute position: vec3f;\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\nuniform world: mat4x4f;uniform view: mat4x4f;uniform viewProjection: mat4x4f;\n#ifdef POINTSIZE\nuniform pointSize: f32;\n#endif\nvarying vPositionW: vec3f;\n#ifdef VERTEXCOLOR\nvarying vColor: vec4f;\n#endif\n#include<logDepthDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.position=uniforms.viewProjection*uniforms.world* vec4f(vertexInputs.position,1.0);var worldPos: vec4f=uniforms.world* vec4f(vertexInputs.position,1.0);vertexOutputs.vPositionW= worldPos.xyz;\n#include<clipPlaneVertex>\n#include<logDepthVertex>\n#include<fogVertex>\n#ifdef VERTEXCOLOR\nvertexOutputs.vColor=vertexInputs.color;\n#endif\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    AP.c.ShadersStoreWGSL[IP] || (AP.c.ShadersStoreWGSL[IP] = gP);
    const jP = [fP.b, sP.b, SP.b, GP.b, lP.d, wP.b];
    for (const yP of jP) AP.c.IncludesShadersStoreWGSL[yP.name] || (AP.c.IncludesShadersStoreWGSL[yP.name] = yP.shader);
    const vP = {
      name: IP,
      shader: gP
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);