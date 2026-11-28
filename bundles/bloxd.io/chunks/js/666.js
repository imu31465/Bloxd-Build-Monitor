export const id = 666;
export const ids = [666];
export const modules = {
  55010: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => WJ
    });
    var eJ = cJ(41811);
    const sJ = "clipPlaneVertex",
      nJ = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nvertexOutputs.fClipDistance4=dot(worldPos,uniforms.vClipPlane4);\n#endif\n#ifdef CLIPPLANE5\nvertexOutputs.fClipDistance5=dot(worldPos,uniforms.vClipPlane5);\n#endif\n#ifdef CLIPPLANE6\nvertexOutputs.fClipDistance6=dot(worldPos,uniforms.vClipPlane6);\n#endif\n";
    eJ.c.IncludesShadersStoreWGSL[sJ] || (eJ.c.IncludesShadersStoreWGSL[sJ] = nJ);
    const WJ = {
      name: sJ,
      shader: nJ
    }
  },
  54905: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => WJ
    });
    var eJ = cJ(41811);
    const sJ = "clipPlaneVertexDeclaration",
      nJ = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nuniform vClipPlane4: vec4<f32>;varying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nuniform vClipPlane5: vec4<f32>;varying fClipDistance5: f32;\n#endif\n#ifdef CLIPPLANE6\nuniform vClipPlane6: vec4<f32>;varying fClipDistance6: f32;\n#endif\n";
    eJ.c.IncludesShadersStoreWGSL[sJ] || (eJ.c.IncludesShadersStoreWGSL[sJ] = nJ);
    const WJ = {
      name: sJ,
      shader: nJ
    }
  },
  55018: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => WJ
    });
    var eJ = cJ(41811);
    const sJ = "fogVertex",
      nJ = "#ifdef FOG\n#ifdef SCENE_UBO\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#else\nvertexOutputs.vFogDistance=(uniforms.view*worldPos).xyz;\n#endif\n#endif\n";
    eJ.c.IncludesShadersStoreWGSL[sJ] || (eJ.c.IncludesShadersStoreWGSL[sJ] = nJ);
    const WJ = {
      name: sJ,
      shader: nJ
    }
  },
  54913: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => WJ
    });
    var eJ = cJ(41811);
    const sJ = "fogVertexDeclaration",
      nJ = "#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n";
    eJ.c.IncludesShadersStoreWGSL[sJ] || (eJ.c.IncludesShadersStoreWGSL[sJ] = nJ);
    const WJ = {
      name: sJ,
      shader: nJ
    }
  },
  54941: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => WJ
    });
    var eJ = cJ(41811);
    const sJ = "logDepthDeclaration",
      nJ = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
    eJ.c.IncludesShadersStoreWGSL[sJ] || (eJ.c.IncludesShadersStoreWGSL[sJ] = nJ);
    const WJ = {
      name: sJ,
      shader: nJ
    }
  },
  55042: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => WJ
    });
    var eJ = cJ(41811);
    const sJ = "logDepthVertex",
      nJ = "#ifdef LOGARITHMICDEPTH\nvertexOutputs.vFragmentDepth=1.0+vertexOutputs.position.w;vertexOutputs.position.z=log2(max(0.000001,vertexOutputs.vFragmentDepth))*uniforms.logarithmicDepthConstant;\n#endif\n";
    eJ.c.IncludesShadersStoreWGSL[sJ] || (eJ.c.IncludesShadersStoreWGSL[sJ] = nJ);
    const WJ = {
      name: sJ,
      shader: nJ
    }
  },
  64949: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      skyVertexShaderWGSL: () => RJ
    });
    var eJ = cJ(41811),
      sJ = cJ(54941),
      nJ = cJ(54905),
      WJ = cJ(54913),
      PJ = cJ(55010),
      xJ = cJ(55042),
      FJ = cJ(55018);
    const iJ = "skyVertexShader",
      hJ = "attribute position: vec3f;\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\nuniform world: mat4x4f;uniform view: mat4x4f;uniform viewProjection: mat4x4f;\n#ifdef POINTSIZE\nuniform pointSize: f32;\n#endif\nvarying vPositionW: vec3f;\n#ifdef VERTEXCOLOR\nvarying vColor: vec4f;\n#endif\n#include<logDepthDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.position=uniforms.viewProjection*uniforms.world* vec4f(vertexInputs.position,1.0);var worldPos: vec4f=uniforms.world* vec4f(vertexInputs.position,1.0);vertexOutputs.vPositionW= worldPos.xyz;\n#include<clipPlaneVertex>\n#include<logDepthVertex>\n#include<fogVertex>\n#ifdef VERTEXCOLOR\nvertexOutputs.vColor=vertexInputs.color;\n#endif\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    eJ.c.ShadersStoreWGSL[iJ] || (eJ.c.ShadersStoreWGSL[iJ] = hJ);
    const SJ = [sJ.c, nJ.b, WJ.c, PJ.b, xJ.d, FJ.d];
    for (const CJ of SJ) eJ.c.IncludesShadersStoreWGSL[CJ.name] || (eJ.c.IncludesShadersStoreWGSL[CJ.name] = CJ.shader);
    const RJ = {
      name: iJ,
      shader: hJ
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);