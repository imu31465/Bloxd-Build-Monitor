export const id = 671;
export const ids = [671];
export const modules = {
  55225: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => AC
    });
    var oC = lC(42376);
    const aC = "clipPlaneVertex",
      PC = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nvertexOutputs.fClipDistance4=dot(worldPos,uniforms.vClipPlane4);\n#endif\n#ifdef CLIPPLANE5\nvertexOutputs.fClipDistance5=dot(worldPos,uniforms.vClipPlane5);\n#endif\n#ifdef CLIPPLANE6\nvertexOutputs.fClipDistance6=dot(worldPos,uniforms.vClipPlane6);\n#endif\n";
    oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
    const AC = {
      name: aC,
      shader: PC
    }
  },
  55125: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => AC
    });
    var oC = lC(42376);
    const aC = "clipPlaneVertexDeclaration",
      PC = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nuniform vClipPlane4: vec4<f32>;varying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nuniform vClipPlane5: vec4<f32>;varying fClipDistance5: f32;\n#endif\n#ifdef CLIPPLANE6\nuniform vClipPlane6: vec4<f32>;varying fClipDistance6: f32;\n#endif\n";
    oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
    const AC = {
      name: aC,
      shader: PC
    }
  },
  55234: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => AC
    });
    var oC = lC(42376);
    const aC = "fogVertex",
      PC = "#ifdef FOG\n#ifdef SCENE_UBO\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#else\nvertexOutputs.vFogDistance=(uniforms.view*worldPos).xyz;\n#endif\n#endif\n";
    oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
    const AC = {
      name: aC,
      shader: PC
    }
  },
  55128: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => AC
    });
    var oC = lC(42376);
    const aC = "fogVertexDeclaration",
      PC = "#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n";
    oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
    const AC = {
      name: aC,
      shader: PC
    }
  },
  55151: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => AC
    });
    var oC = lC(42376);
    const aC = "logDepthDeclaration",
      PC = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
    oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
    const AC = {
      name: aC,
      shader: PC
    }
  },
  55248: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => AC
    });
    var oC = lC(42376);
    const aC = "logDepthVertex",
      PC = "#ifdef LOGARITHMICDEPTH\nvertexOutputs.vFragmentDepth=1.0+vertexOutputs.position.w;vertexOutputs.position.z=log2(max(0.000001,vertexOutputs.vFragmentDepth))*uniforms.logarithmicDepthConstant;\n#endif\n";
    oC.d.IncludesShadersStoreWGSL[aC] || (oC.d.IncludesShadersStoreWGSL[aC] = PC);
    const AC = {
      name: aC,
      shader: PC
    }
  },
  65128: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      skyVertexShaderWGSL: () => kC
    });
    var oC = lC(42376),
      aC = lC(55151),
      PC = lC(55125),
      AC = lC(55128),
      KC = lC(55225),
      LC = lC(55248),
      vC = lC(55234);
    const bC = "skyVertexShader",
      cC = "attribute position: vec3f;\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\nuniform world: mat4x4f;uniform view: mat4x4f;uniform viewProjection: mat4x4f;\n#ifdef POINTSIZE\nuniform pointSize: f32;\n#endif\nvarying vPositionW: vec3f;\n#ifdef VERTEXCOLOR\nvarying vColor: vec4f;\n#endif\n#include<logDepthDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.position=uniforms.viewProjection*uniforms.world* vec4f(vertexInputs.position,1.0);var worldPos: vec4f=uniforms.world* vec4f(vertexInputs.position,1.0);vertexOutputs.vPositionW= worldPos.xyz;\n#include<clipPlaneVertex>\n#include<logDepthVertex>\n#include<fogVertex>\n#ifdef VERTEXCOLOR\nvertexOutputs.vColor=vertexInputs.color;\n#endif\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    oC.d.ShadersStoreWGSL[bC] || (oC.d.ShadersStoreWGSL[bC] = cC);
    const hC = [aC.c, PC.e, AC.e, KC.d, LC.c, vC.b];
    for (const QC of hC) oC.d.IncludesShadersStoreWGSL[QC.name] || (oC.d.IncludesShadersStoreWGSL[QC.name] = QC.shader);
    const kC = {
      name: bC,
      shader: cC
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);