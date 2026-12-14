export const id = 373;
export const ids = [373];
export const modules = {
  54222: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => xT
    });
    var dT = NT(41167);
    const yT = "clipPlaneVertex",
      rT = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nvertexOutputs.fClipDistance4=dot(worldPos,uniforms.vClipPlane4);\n#endif\n#ifdef CLIPPLANE5\nvertexOutputs.fClipDistance5=dot(worldPos,uniforms.vClipPlane5);\n#endif\n#ifdef CLIPPLANE6\nvertexOutputs.fClipDistance6=dot(worldPos,uniforms.vClipPlane6);\n#endif\n";
    dT.e.IncludesShadersStoreWGSL[yT] || (dT.e.IncludesShadersStoreWGSL[yT] = rT);
    const xT = {
      name: yT,
      shader: rT
    }
  },
  54180: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => xT
    });
    var dT = NT(41167);
    const yT = "clipPlaneVertexDeclaration",
      rT = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nuniform vClipPlane4: vec4<f32>;varying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nuniform vClipPlane5: vec4<f32>;varying fClipDistance5: f32;\n#endif\n#ifdef CLIPPLANE6\nuniform vClipPlane6: vec4<f32>;varying fClipDistance6: f32;\n#endif\n";
    dT.e.IncludesShadersStoreWGSL[yT] || (dT.e.IncludesShadersStoreWGSL[yT] = rT);
    const xT = {
      name: yT,
      shader: rT
    }
  },
  54229: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => xT
    });
    var dT = NT(41167);
    const yT = "fogVertex",
      rT = "#ifdef FOG\n#ifdef SCENE_UBO\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#else\nvertexOutputs.vFogDistance=(uniforms.view*worldPos).xyz;\n#endif\n#endif\n";
    dT.e.IncludesShadersStoreWGSL[yT] || (dT.e.IncludesShadersStoreWGSL[yT] = rT);
    const xT = {
      name: yT,
      shader: rT
    }
  },
  54187: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => xT
    });
    var dT = NT(41167);
    const yT = "fogVertexDeclaration",
      rT = "#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n";
    dT.e.IncludesShadersStoreWGSL[yT] || (dT.e.IncludesShadersStoreWGSL[yT] = rT);
    const xT = {
      name: yT,
      shader: rT
    }
  },
  54196: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => xT
    });
    var dT = NT(41167);
    const yT = "logDepthDeclaration",
      rT = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
    dT.e.IncludesShadersStoreWGSL[yT] || (dT.e.IncludesShadersStoreWGSL[yT] = rT);
    const xT = {
      name: yT,
      shader: rT
    }
  },
  54245: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => xT
    });
    var dT = NT(41167);
    const yT = "logDepthVertex",
      rT = "#ifdef LOGARITHMICDEPTH\nvertexOutputs.vFragmentDepth=1.0+vertexOutputs.position.w;vertexOutputs.position.z=log2(max(0.000001,vertexOutputs.vFragmentDepth))*uniforms.logarithmicDepthConstant;\n#endif\n";
    dT.e.IncludesShadersStoreWGSL[yT] || (dT.e.IncludesShadersStoreWGSL[yT] = rT);
    const xT = {
      name: yT,
      shader: rT
    }
  },
  66655: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      skyVertexShaderWGSL: () => WT
    });
    var dT = NT(41167),
      yT = NT(54196),
      rT = NT(54180),
      xT = NT(54187),
      YT = NT(54222),
      GT = NT(54245),
      oT = NT(54229);
    const VT = "skyVertexShader",
      hT = "attribute position: vec3f;\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\nuniform world: mat4x4f;uniform view: mat4x4f;uniform viewProjection: mat4x4f;\n#ifdef POINTSIZE\nuniform pointSize: f32;\n#endif\nvarying vPositionW: vec3f;\n#ifdef VERTEXCOLOR\nvarying vColor: vec4f;\n#endif\n#include<logDepthDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.position=uniforms.viewProjection*uniforms.world* vec4f(vertexInputs.position,1.0);var worldPos: vec4f=uniforms.world* vec4f(vertexInputs.position,1.0);vertexOutputs.vPositionW= worldPos.xyz;\n#include<clipPlaneVertex>\n#include<logDepthVertex>\n#include<fogVertex>\n#ifdef VERTEXCOLOR\nvertexOutputs.vColor=vertexInputs.color;\n#endif\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    dT.e.ShadersStoreWGSL[VT] || (dT.e.ShadersStoreWGSL[VT] = hT);
    const mT = [yT.c, rT.b, xT.e, YT.d, GT.e, oT.e];
    for (const BT of mT) dT.e.IncludesShadersStoreWGSL[BT.name] || (dT.e.IncludesShadersStoreWGSL[BT.name] = BT.shader);
    const WT = {
      name: VT,
      shader: hT
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);