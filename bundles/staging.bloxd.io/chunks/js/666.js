export const id = 666;
export const ids = [666];
export const modules = {
  54775: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => AX
    });
    var fX = CX(41826);
    const aX = "clipPlaneVertex",
      nX = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nvertexOutputs.fClipDistance4=dot(worldPos,uniforms.vClipPlane4);\n#endif\n#ifdef CLIPPLANE5\nvertexOutputs.fClipDistance5=dot(worldPos,uniforms.vClipPlane5);\n#endif\n#ifdef CLIPPLANE6\nvertexOutputs.fClipDistance6=dot(worldPos,uniforms.vClipPlane6);\n#endif\n";
    fX.d.IncludesShadersStoreWGSL[aX] || (fX.d.IncludesShadersStoreWGSL[aX] = nX);
    const AX = {
      name: aX,
      shader: nX
    }
  },
  54690: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => AX
    });
    var fX = CX(41826);
    const aX = "clipPlaneVertexDeclaration",
      nX = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nuniform vClipPlane4: vec4<f32>;varying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nuniform vClipPlane5: vec4<f32>;varying fClipDistance5: f32;\n#endif\n#ifdef CLIPPLANE6\nuniform vClipPlane6: vec4<f32>;varying fClipDistance6: f32;\n#endif\n";
    fX.d.IncludesShadersStoreWGSL[aX] || (fX.d.IncludesShadersStoreWGSL[aX] = nX);
    const AX = {
      name: aX,
      shader: nX
    }
  },
  54779: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => AX
    });
    var fX = CX(41826);
    const aX = "fogVertex",
      nX = "#ifdef FOG\n#ifdef SCENE_UBO\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#else\nvertexOutputs.vFogDistance=(uniforms.view*worldPos).xyz;\n#endif\n#endif\n";
    fX.d.IncludesShadersStoreWGSL[aX] || (fX.d.IncludesShadersStoreWGSL[aX] = nX);
    const AX = {
      name: aX,
      shader: nX
    }
  },
  54694: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => AX
    });
    var fX = CX(41826);
    const aX = "fogVertexDeclaration",
      nX = "#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n";
    fX.d.IncludesShadersStoreWGSL[aX] || (fX.d.IncludesShadersStoreWGSL[aX] = nX);
    const AX = {
      name: aX,
      shader: nX
    }
  },
  54718: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => AX
    });
    var fX = CX(41826);
    const aX = "logDepthDeclaration",
      nX = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
    fX.d.IncludesShadersStoreWGSL[aX] || (fX.d.IncludesShadersStoreWGSL[aX] = nX);
    const AX = {
      name: aX,
      shader: nX
    }
  },
  54796: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => AX
    });
    var fX = CX(41826);
    const aX = "logDepthVertex",
      nX = "#ifdef LOGARITHMICDEPTH\nvertexOutputs.vFragmentDepth=1.0+vertexOutputs.position.w;vertexOutputs.position.z=log2(max(0.000001,vertexOutputs.vFragmentDepth))*uniforms.logarithmicDepthConstant;\n#endif\n";
    fX.d.IncludesShadersStoreWGSL[aX] || (fX.d.IncludesShadersStoreWGSL[aX] = nX);
    const AX = {
      name: aX,
      shader: nX
    }
  },
  64843: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      skyVertexShaderWGSL: () => PX
    });
    var fX = CX(41826),
      aX = CX(54718),
      nX = CX(54690),
      AX = CX(54694),
      oX = CX(54775),
      iX = CX(54796),
      LX = CX(54779);
    const cX = "skyVertexShader",
      dX = "attribute position: vec3f;\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\nuniform world: mat4x4f;uniform view: mat4x4f;uniform viewProjection: mat4x4f;\n#ifdef POINTSIZE\nuniform pointSize: f32;\n#endif\nvarying vPositionW: vec3f;\n#ifdef VERTEXCOLOR\nvarying vColor: vec4f;\n#endif\n#include<logDepthDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.position=uniforms.viewProjection*uniforms.world* vec4f(vertexInputs.position,1.0);var worldPos: vec4f=uniforms.world* vec4f(vertexInputs.position,1.0);vertexOutputs.vPositionW= worldPos.xyz;\n#include<clipPlaneVertex>\n#include<logDepthVertex>\n#include<fogVertex>\n#ifdef VERTEXCOLOR\nvertexOutputs.vColor=vertexInputs.color;\n#endif\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    fX.d.ShadersStoreWGSL[cX] || (fX.d.ShadersStoreWGSL[cX] = dX);
    const hX = [aX.d, nX.c, AX.c, oX.b, iX.b, LX.c];
    for (const GX of hX) fX.d.IncludesShadersStoreWGSL[GX.name] || (fX.d.IncludesShadersStoreWGSL[GX.name] = GX.shader);
    const PX = {
      name: cX,
      shader: dX
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);