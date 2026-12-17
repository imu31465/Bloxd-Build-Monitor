export const id = 403;
export const ids = [403];
export const modules = {
  56374: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => IO
    });
    var TO = MO(43051);
    const SO = "clipPlaneVertex",
      HO = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nvertexOutputs.fClipDistance4=dot(worldPos,uniforms.vClipPlane4);\n#endif\n#ifdef CLIPPLANE5\nvertexOutputs.fClipDistance5=dot(worldPos,uniforms.vClipPlane5);\n#endif\n#ifdef CLIPPLANE6\nvertexOutputs.fClipDistance6=dot(worldPos,uniforms.vClipPlane6);\n#endif\n";
    TO.e.IncludesShadersStoreWGSL[SO] || (TO.e.IncludesShadersStoreWGSL[SO] = HO);
    const IO = {
      name: SO,
      shader: HO
    }
  },
  56350: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => IO
    });
    var TO = MO(43051);
    const SO = "clipPlaneVertexDeclaration",
      HO = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nuniform vClipPlane4: vec4<f32>;varying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nuniform vClipPlane5: vec4<f32>;varying fClipDistance5: f32;\n#endif\n#ifdef CLIPPLANE6\nuniform vClipPlane6: vec4<f32>;varying fClipDistance6: f32;\n#endif\n";
    TO.e.IncludesShadersStoreWGSL[SO] || (TO.e.IncludesShadersStoreWGSL[SO] = HO);
    const IO = {
      name: SO,
      shader: HO
    }
  },
  56381: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => IO
    });
    var TO = MO(43051);
    const SO = "fogVertex",
      HO = "#ifdef FOG\n#ifdef SCENE_UBO\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#else\nvertexOutputs.vFogDistance=(uniforms.view*worldPos).xyz;\n#endif\n#endif\n";
    TO.e.IncludesShadersStoreWGSL[SO] || (TO.e.IncludesShadersStoreWGSL[SO] = HO);
    const IO = {
      name: SO,
      shader: HO
    }
  },
  56353: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => IO
    });
    var TO = MO(43051);
    const SO = "fogVertexDeclaration",
      HO = "#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n";
    TO.e.IncludesShadersStoreWGSL[SO] || (TO.e.IncludesShadersStoreWGSL[SO] = HO);
    const IO = {
      name: SO,
      shader: HO
    }
  },
  56357: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => IO
    });
    var TO = MO(43051);
    const SO = "logDepthDeclaration",
      HO = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
    TO.e.IncludesShadersStoreWGSL[SO] || (TO.e.IncludesShadersStoreWGSL[SO] = HO);
    const IO = {
      name: SO,
      shader: HO
    }
  },
  56394: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => IO
    });
    var TO = MO(43051);
    const SO = "logDepthVertex",
      HO = "#ifdef LOGARITHMICDEPTH\nvertexOutputs.vFragmentDepth=1.0+vertexOutputs.position.w;vertexOutputs.position.z=log2(max(0.000001,vertexOutputs.vFragmentDepth))*uniforms.logarithmicDepthConstant;\n#endif\n";
    TO.e.IncludesShadersStoreWGSL[SO] || (TO.e.IncludesShadersStoreWGSL[SO] = HO);
    const IO = {
      name: SO,
      shader: HO
    }
  },
  68954: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      skyVertexShaderWGSL: () => zO
    });
    var TO = MO(43051),
      SO = MO(56357),
      HO = MO(56350),
      IO = MO(56353),
      uO = MO(56374),
      kO = MO(56394),
      aO = MO(56381);
    const QO = "skyVertexShader",
      LO = "attribute position: vec3f;\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\nuniform world: mat4x4f;uniform view: mat4x4f;uniform viewProjection: mat4x4f;\n#ifdef POINTSIZE\nuniform pointSize: f32;\n#endif\nvarying vPositionW: vec3f;\n#ifdef VERTEXCOLOR\nvarying vColor: vec4f;\n#endif\n#include<logDepthDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.position=uniforms.viewProjection*uniforms.world* vec4f(vertexInputs.position,1.0);var worldPos: vec4f=uniforms.world* vec4f(vertexInputs.position,1.0);vertexOutputs.vPositionW= worldPos.xyz;\n#include<clipPlaneVertex>\n#include<logDepthVertex>\n#include<fogVertex>\n#ifdef VERTEXCOLOR\nvertexOutputs.vColor=vertexInputs.color;\n#endif\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    TO.e.ShadersStoreWGSL[QO] || (TO.e.ShadersStoreWGSL[QO] = LO);
    const gO = [SO.c, HO.c, IO.b, uO.b, kO.e, aO.e];
    for (const EO of gO) TO.e.IncludesShadersStoreWGSL[EO.name] || (TO.e.IncludesShadersStoreWGSL[EO.name] = EO.shader);
    const zO = {
      name: QO,
      shader: LO
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);