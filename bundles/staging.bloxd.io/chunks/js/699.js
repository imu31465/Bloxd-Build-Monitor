export const id = 699;
export const ids = [699];
export const modules = {
  57225: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => uF
    });
    var KF = IF(43316);
    const sF = "clipPlaneVertex",
      AF = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nvertexOutputs.fClipDistance4=dot(worldPos,uniforms.vClipPlane4);\n#endif\n#ifdef CLIPPLANE5\nvertexOutputs.fClipDistance5=dot(worldPos,uniforms.vClipPlane5);\n#endif\n#ifdef CLIPPLANE6\nvertexOutputs.fClipDistance6=dot(worldPos,uniforms.vClipPlane6);\n#endif\n";
    KF.e.IncludesShadersStoreWGSL[sF] || (KF.e.IncludesShadersStoreWGSL[sF] = AF);
    const uF = {
      name: sF,
      shader: AF
    }
  },
  57142: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => uF
    });
    var KF = IF(43316);
    const sF = "clipPlaneVertexDeclaration",
      AF = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nuniform vClipPlane4: vec4<f32>;varying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nuniform vClipPlane5: vec4<f32>;varying fClipDistance5: f32;\n#endif\n#ifdef CLIPPLANE6\nuniform vClipPlane6: vec4<f32>;varying fClipDistance6: f32;\n#endif\n";
    KF.e.IncludesShadersStoreWGSL[sF] || (KF.e.IncludesShadersStoreWGSL[sF] = AF);
    const uF = {
      name: sF,
      shader: AF
    }
  },
  57229: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => uF
    });
    var KF = IF(43316);
    const sF = "fogVertex",
      AF = "#ifdef FOG\n#ifdef SCENE_UBO\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#else\nvertexOutputs.vFogDistance=(uniforms.view*worldPos).xyz;\n#endif\n#endif\n";
    KF.e.IncludesShadersStoreWGSL[sF] || (KF.e.IncludesShadersStoreWGSL[sF] = AF);
    const uF = {
      name: sF,
      shader: AF
    }
  },
  57146: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => uF
    });
    var KF = IF(43316);
    const sF = "fogVertexDeclaration",
      AF = "#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n";
    KF.e.IncludesShadersStoreWGSL[sF] || (KF.e.IncludesShadersStoreWGSL[sF] = AF);
    const uF = {
      name: sF,
      shader: AF
    }
  },
  57166: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => uF
    });
    var KF = IF(43316);
    const sF = "logDepthDeclaration",
      AF = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
    KF.e.IncludesShadersStoreWGSL[sF] || (KF.e.IncludesShadersStoreWGSL[sF] = AF);
    const uF = {
      name: sF,
      shader: AF
    }
  },
  57245: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => uF
    });
    var KF = IF(43316);
    const sF = "logDepthVertex",
      AF = "#ifdef LOGARITHMICDEPTH\nvertexOutputs.vFragmentDepth=1.0+vertexOutputs.position.w;vertexOutputs.position.z=log2(max(0.000001,vertexOutputs.vFragmentDepth))*uniforms.logarithmicDepthConstant;\n#endif\n";
    KF.e.IncludesShadersStoreWGSL[sF] || (KF.e.IncludesShadersStoreWGSL[sF] = AF);
    const uF = {
      name: sF,
      shader: AF
    }
  },
  67124: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      skyVertexShaderWGSL: () => QF
    });
    var KF = IF(43316),
      sF = IF(57166),
      AF = IF(57142),
      uF = IF(57146),
      iF = IF(57225),
      bF = IF(57245),
      oF = IF(57229);
    const rF = "skyVertexShader",
      GF = "attribute position: vec3f;\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\nuniform world: mat4x4f;uniform view: mat4x4f;uniform viewProjection: mat4x4f;\n#ifdef POINTSIZE\nuniform pointSize: f32;\n#endif\nvarying vPositionW: vec3f;\n#ifdef VERTEXCOLOR\nvarying vColor: vec4f;\n#endif\n#include<logDepthDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.position=uniforms.viewProjection*uniforms.world* vec4f(vertexInputs.position,1.0);var worldPos: vec4f=uniforms.world* vec4f(vertexInputs.position,1.0);vertexOutputs.vPositionW= worldPos.xyz;\n#include<clipPlaneVertex>\n#include<logDepthVertex>\n#include<fogVertex>\n#ifdef VERTEXCOLOR\nvertexOutputs.vColor=vertexInputs.color;\n#endif\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    KF.e.ShadersStoreWGSL[rF] || (KF.e.ShadersStoreWGSL[rF] = GF);
    const kF = [sF.d, AF.c, uF.d, iF.e, bF.e, oF.d];
    for (const YF of kF) KF.e.IncludesShadersStoreWGSL[YF.name] || (KF.e.IncludesShadersStoreWGSL[YF.name] = YF.shader);
    const QF = {
      name: rF,
      shader: GF
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);