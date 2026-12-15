export const id = 387;
export const ids = [387];
export const modules = {
  55305: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => nO
    });
    var kO = EO(42085);
    const LO = "clipPlaneVertex",
      zO = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nvertexOutputs.fClipDistance4=dot(worldPos,uniforms.vClipPlane4);\n#endif\n#ifdef CLIPPLANE5\nvertexOutputs.fClipDistance5=dot(worldPos,uniforms.vClipPlane5);\n#endif\n#ifdef CLIPPLANE6\nvertexOutputs.fClipDistance6=dot(worldPos,uniforms.vClipPlane6);\n#endif\n";
    kO.e.IncludesShadersStoreWGSL[LO] || (kO.e.IncludesShadersStoreWGSL[LO] = zO);
    const nO = {
      name: LO,
      shader: zO
    }
  },
  55275: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => nO
    });
    var kO = EO(42085);
    const LO = "clipPlaneVertexDeclaration",
      zO = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nuniform vClipPlane4: vec4<f32>;varying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nuniform vClipPlane5: vec4<f32>;varying fClipDistance5: f32;\n#endif\n#ifdef CLIPPLANE6\nuniform vClipPlane6: vec4<f32>;varying fClipDistance6: f32;\n#endif\n";
    kO.e.IncludesShadersStoreWGSL[LO] || (kO.e.IncludesShadersStoreWGSL[LO] = zO);
    const nO = {
      name: LO,
      shader: zO
    }
  },
  55313: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => nO
    });
    var kO = EO(42085);
    const LO = "fogVertex",
      zO = "#ifdef FOG\n#ifdef SCENE_UBO\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#else\nvertexOutputs.vFogDistance=(uniforms.view*worldPos).xyz;\n#endif\n#endif\n";
    kO.e.IncludesShadersStoreWGSL[LO] || (kO.e.IncludesShadersStoreWGSL[LO] = zO);
    const nO = {
      name: LO,
      shader: zO
    }
  },
  55282: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => nO
    });
    var kO = EO(42085);
    const LO = "fogVertexDeclaration",
      zO = "#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n";
    kO.e.IncludesShadersStoreWGSL[LO] || (kO.e.IncludesShadersStoreWGSL[LO] = zO);
    const nO = {
      name: LO,
      shader: zO
    }
  },
  55289: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => nO
    });
    var kO = EO(42085);
    const LO = "logDepthDeclaration",
      zO = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
    kO.e.IncludesShadersStoreWGSL[LO] || (kO.e.IncludesShadersStoreWGSL[LO] = zO);
    const nO = {
      name: LO,
      shader: zO
    }
  },
  55327: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => nO
    });
    var kO = EO(42085);
    const LO = "logDepthVertex",
      zO = "#ifdef LOGARITHMICDEPTH\nvertexOutputs.vFragmentDepth=1.0+vertexOutputs.position.w;vertexOutputs.position.z=log2(max(0.000001,vertexOutputs.vFragmentDepth))*uniforms.logarithmicDepthConstant;\n#endif\n";
    kO.e.IncludesShadersStoreWGSL[LO] || (kO.e.IncludesShadersStoreWGSL[LO] = zO);
    const nO = {
      name: LO,
      shader: zO
    }
  },
  67675: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      skyVertexShaderWGSL: () => tO
    });
    var kO = EO(42085),
      LO = EO(55289),
      zO = EO(55275),
      nO = EO(55282),
      dO = EO(55305),
      BO = EO(55327),
      HO = EO(55313);
    const QO = "skyVertexShader",
      hO = "attribute position: vec3f;\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\nuniform world: mat4x4f;uniform view: mat4x4f;uniform viewProjection: mat4x4f;\n#ifdef POINTSIZE\nuniform pointSize: f32;\n#endif\nvarying vPositionW: vec3f;\n#ifdef VERTEXCOLOR\nvarying vColor: vec4f;\n#endif\n#include<logDepthDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.position=uniforms.viewProjection*uniforms.world* vec4f(vertexInputs.position,1.0);var worldPos: vec4f=uniforms.world* vec4f(vertexInputs.position,1.0);vertexOutputs.vPositionW= worldPos.xyz;\n#include<clipPlaneVertex>\n#include<logDepthVertex>\n#include<fogVertex>\n#ifdef VERTEXCOLOR\nvertexOutputs.vColor=vertexInputs.color;\n#endif\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    kO.e.ShadersStoreWGSL[QO] || (kO.e.ShadersStoreWGSL[QO] = hO);
    const VO = [LO.c, zO.e, nO.d, dO.b, BO.c, HO.c];
    for (const gO of VO) kO.e.IncludesShadersStoreWGSL[gO.name] || (kO.e.IncludesShadersStoreWGSL[gO.name] = gO.shader);
    const tO = {
      name: QO,
      shader: hO
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);