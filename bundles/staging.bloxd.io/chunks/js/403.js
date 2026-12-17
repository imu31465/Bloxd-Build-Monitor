export const id = 403;
export const ids = [403];
export const modules = {
  56575: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => pU
    });
    var nU = eU(43404);
    const FU = "clipPlaneVertex",
      OU = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nvertexOutputs.fClipDistance4=dot(worldPos,uniforms.vClipPlane4);\n#endif\n#ifdef CLIPPLANE5\nvertexOutputs.fClipDistance5=dot(worldPos,uniforms.vClipPlane5);\n#endif\n#ifdef CLIPPLANE6\nvertexOutputs.fClipDistance6=dot(worldPos,uniforms.vClipPlane6);\n#endif\n";
    nU.e.IncludesShadersStoreWGSL[FU] || (nU.e.IncludesShadersStoreWGSL[FU] = OU);
    const pU = {
      name: FU,
      shader: OU
    }
  },
  56539: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => pU
    });
    var nU = eU(43404);
    const FU = "clipPlaneVertexDeclaration",
      OU = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nuniform vClipPlane4: vec4<f32>;varying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nuniform vClipPlane5: vec4<f32>;varying fClipDistance5: f32;\n#endif\n#ifdef CLIPPLANE6\nuniform vClipPlane6: vec4<f32>;varying fClipDistance6: f32;\n#endif\n";
    nU.e.IncludesShadersStoreWGSL[FU] || (nU.e.IncludesShadersStoreWGSL[FU] = OU);
    const pU = {
      name: FU,
      shader: OU
    }
  },
  56581: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => pU
    });
    var nU = eU(43404);
    const FU = "fogVertex",
      OU = "#ifdef FOG\n#ifdef SCENE_UBO\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#else\nvertexOutputs.vFogDistance=(uniforms.view*worldPos).xyz;\n#endif\n#endif\n";
    nU.e.IncludesShadersStoreWGSL[FU] || (nU.e.IncludesShadersStoreWGSL[FU] = OU);
    const pU = {
      name: FU,
      shader: OU
    }
  },
  56541: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => pU
    });
    var nU = eU(43404);
    const FU = "fogVertexDeclaration",
      OU = "#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n";
    nU.e.IncludesShadersStoreWGSL[FU] || (nU.e.IncludesShadersStoreWGSL[FU] = OU);
    const pU = {
      name: FU,
      shader: OU
    }
  },
  56550: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => pU
    });
    var nU = eU(43404);
    const FU = "logDepthDeclaration",
      OU = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
    nU.e.IncludesShadersStoreWGSL[FU] || (nU.e.IncludesShadersStoreWGSL[FU] = OU);
    const pU = {
      name: FU,
      shader: OU
    }
  },
  56587: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => pU
    });
    var nU = eU(43404);
    const FU = "logDepthVertex",
      OU = "#ifdef LOGARITHMICDEPTH\nvertexOutputs.vFragmentDepth=1.0+vertexOutputs.position.w;vertexOutputs.position.z=log2(max(0.000001,vertexOutputs.vFragmentDepth))*uniforms.logarithmicDepthConstant;\n#endif\n";
    nU.e.IncludesShadersStoreWGSL[FU] || (nU.e.IncludesShadersStoreWGSL[FU] = OU);
    const pU = {
      name: FU,
      shader: OU
    }
  },
  69079: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      skyVertexShaderWGSL: () => lU
    });
    var nU = eU(43404),
      FU = eU(56550),
      OU = eU(56539),
      pU = eU(56541),
      KU = eU(56575),
      TU = eU(56587),
      wU = eU(56581);
    const qU = "skyVertexShader",
      uU = "attribute position: vec3f;\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\nuniform world: mat4x4f;uniform view: mat4x4f;uniform viewProjection: mat4x4f;\n#ifdef POINTSIZE\nuniform pointSize: f32;\n#endif\nvarying vPositionW: vec3f;\n#ifdef VERTEXCOLOR\nvarying vColor: vec4f;\n#endif\n#include<logDepthDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.position=uniforms.viewProjection*uniforms.world* vec4f(vertexInputs.position,1.0);var worldPos: vec4f=uniforms.world* vec4f(vertexInputs.position,1.0);vertexOutputs.vPositionW= worldPos.xyz;\n#include<clipPlaneVertex>\n#include<logDepthVertex>\n#include<fogVertex>\n#ifdef VERTEXCOLOR\nvertexOutputs.vColor=vertexInputs.color;\n#endif\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    nU.e.ShadersStoreWGSL[qU] || (nU.e.ShadersStoreWGSL[qU] = uU);
    const AU = [FU.c, OU.b, pU.d, KU.e, TU.b, wU.c];
    for (const JU of AU) nU.e.IncludesShadersStoreWGSL[JU.name] || (nU.e.IncludesShadersStoreWGSL[JU.name] = JU.shader);
    const lU = {
      name: qU,
      shader: uU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);