export const id = 400;
export const ids = [400];
export const modules = {
  56339: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => xD
    });
    var kD = FD(43135);
    const sD = "clipPlaneVertex",
      UD = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nvertexOutputs.fClipDistance4=dot(worldPos,uniforms.vClipPlane4);\n#endif\n#ifdef CLIPPLANE5\nvertexOutputs.fClipDistance5=dot(worldPos,uniforms.vClipPlane5);\n#endif\n#ifdef CLIPPLANE6\nvertexOutputs.fClipDistance6=dot(worldPos,uniforms.vClipPlane6);\n#endif\n";
    kD.b.IncludesShadersStoreWGSL[sD] || (kD.b.IncludesShadersStoreWGSL[sD] = UD);
    const xD = {
      name: sD,
      shader: UD
    }
  },
  56304: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => xD
    });
    var kD = FD(43135);
    const sD = "clipPlaneVertexDeclaration",
      UD = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nuniform vClipPlane4: vec4<f32>;varying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nuniform vClipPlane5: vec4<f32>;varying fClipDistance5: f32;\n#endif\n#ifdef CLIPPLANE6\nuniform vClipPlane6: vec4<f32>;varying fClipDistance6: f32;\n#endif\n";
    kD.b.IncludesShadersStoreWGSL[sD] || (kD.b.IncludesShadersStoreWGSL[sD] = UD);
    const xD = {
      name: sD,
      shader: UD
    }
  },
  56348: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => xD
    });
    var kD = FD(43135);
    const sD = "fogVertex",
      UD = "#ifdef FOG\n#ifdef SCENE_UBO\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#else\nvertexOutputs.vFogDistance=(uniforms.view*worldPos).xyz;\n#endif\n#endif\n";
    kD.b.IncludesShadersStoreWGSL[sD] || (kD.b.IncludesShadersStoreWGSL[sD] = UD);
    const xD = {
      name: sD,
      shader: UD
    }
  },
  56309: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => xD
    });
    var kD = FD(43135);
    const sD = "fogVertexDeclaration",
      UD = "#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n";
    kD.b.IncludesShadersStoreWGSL[sD] || (kD.b.IncludesShadersStoreWGSL[sD] = UD);
    const xD = {
      name: sD,
      shader: UD
    }
  },
  56317: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => xD
    });
    var kD = FD(43135);
    const sD = "logDepthDeclaration",
      UD = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
    kD.b.IncludesShadersStoreWGSL[sD] || (kD.b.IncludesShadersStoreWGSL[sD] = UD);
    const xD = {
      name: sD,
      shader: UD
    }
  },
  56358: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => xD
    });
    var kD = FD(43135);
    const sD = "logDepthVertex",
      UD = "#ifdef LOGARITHMICDEPTH\nvertexOutputs.vFragmentDepth=1.0+vertexOutputs.position.w;vertexOutputs.position.z=log2(max(0.000001,vertexOutputs.vFragmentDepth))*uniforms.logarithmicDepthConstant;\n#endif\n";
    kD.b.IncludesShadersStoreWGSL[sD] || (kD.b.IncludesShadersStoreWGSL[sD] = UD);
    const xD = {
      name: sD,
      shader: UD
    }
  },
  68843: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      skyVertexShaderWGSL: () => eD
    });
    var kD = FD(43135),
      sD = FD(56317),
      UD = FD(56304),
      xD = FD(56309),
      dD = FD(56339),
      uD = FD(56358),
      pD = FD(56348);
    const zD = "skyVertexShader",
      jD = "attribute position: vec3f;\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\nuniform world: mat4x4f;uniform view: mat4x4f;uniform viewProjection: mat4x4f;\n#ifdef POINTSIZE\nuniform pointSize: f32;\n#endif\nvarying vPositionW: vec3f;\n#ifdef VERTEXCOLOR\nvarying vColor: vec4f;\n#endif\n#include<logDepthDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.position=uniforms.viewProjection*uniforms.world* vec4f(vertexInputs.position,1.0);var worldPos: vec4f=uniforms.world* vec4f(vertexInputs.position,1.0);vertexOutputs.vPositionW= worldPos.xyz;\n#include<clipPlaneVertex>\n#include<logDepthVertex>\n#include<fogVertex>\n#ifdef VERTEXCOLOR\nvertexOutputs.vColor=vertexInputs.color;\n#endif\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    kD.b.ShadersStoreWGSL[zD] || (kD.b.ShadersStoreWGSL[zD] = jD);
    const tD = [sD.d, UD.d, xD.e, dD.d, uD.d, pD.d];
    for (const yD of tD) kD.b.IncludesShadersStoreWGSL[yD.name] || (kD.b.IncludesShadersStoreWGSL[yD.name] = yD.shader);
    const eD = {
      name: zD,
      shader: jD
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);