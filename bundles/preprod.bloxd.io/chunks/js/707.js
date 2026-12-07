export const id = 707;
export const ids = [707];
export const modules = {
  57975: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Sb
    });
    var Yb = Qb(44028);
    const Vb = "clipPlaneVertex",
      Hb = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nvertexOutputs.fClipDistance4=dot(worldPos,uniforms.vClipPlane4);\n#endif\n#ifdef CLIPPLANE5\nvertexOutputs.fClipDistance5=dot(worldPos,uniforms.vClipPlane5);\n#endif\n#ifdef CLIPPLANE6\nvertexOutputs.fClipDistance6=dot(worldPos,uniforms.vClipPlane6);\n#endif\n";
    Yb.e.IncludesShadersStoreWGSL[Vb] || (Yb.e.IncludesShadersStoreWGSL[Vb] = Hb);
    const Sb = {
      name: Vb,
      shader: Hb
    }
  },
  57888: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Sb
    });
    var Yb = Qb(44028);
    const Vb = "clipPlaneVertexDeclaration",
      Hb = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nuniform vClipPlane4: vec4<f32>;varying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nuniform vClipPlane5: vec4<f32>;varying fClipDistance5: f32;\n#endif\n#ifdef CLIPPLANE6\nuniform vClipPlane6: vec4<f32>;varying fClipDistance6: f32;\n#endif\n";
    Yb.e.IncludesShadersStoreWGSL[Vb] || (Yb.e.IncludesShadersStoreWGSL[Vb] = Hb);
    const Sb = {
      name: Vb,
      shader: Hb
    }
  },
  57982: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Sb
    });
    var Yb = Qb(44028);
    const Vb = "fogVertex",
      Hb = "#ifdef FOG\n#ifdef SCENE_UBO\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#else\nvertexOutputs.vFogDistance=(uniforms.view*worldPos).xyz;\n#endif\n#endif\n";
    Yb.e.IncludesShadersStoreWGSL[Vb] || (Yb.e.IncludesShadersStoreWGSL[Vb] = Hb);
    const Sb = {
      name: Vb,
      shader: Hb
    }
  },
  57896: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Sb
    });
    var Yb = Qb(44028);
    const Vb = "fogVertexDeclaration",
      Hb = "#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n";
    Yb.e.IncludesShadersStoreWGSL[Vb] || (Yb.e.IncludesShadersStoreWGSL[Vb] = Hb);
    const Sb = {
      name: Vb,
      shader: Hb
    }
  },
  57911: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Sb
    });
    var Yb = Qb(44028);
    const Vb = "logDepthDeclaration",
      Hb = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
    Yb.e.IncludesShadersStoreWGSL[Vb] || (Yb.e.IncludesShadersStoreWGSL[Vb] = Hb);
    const Sb = {
      name: Vb,
      shader: Hb
    }
  },
  57998: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Sb
    });
    var Yb = Qb(44028);
    const Vb = "logDepthVertex",
      Hb = "#ifdef LOGARITHMICDEPTH\nvertexOutputs.vFragmentDepth=1.0+vertexOutputs.position.w;vertexOutputs.position.z=log2(max(0.000001,vertexOutputs.vFragmentDepth))*uniforms.logarithmicDepthConstant;\n#endif\n";
    Yb.e.IncludesShadersStoreWGSL[Vb] || (Yb.e.IncludesShadersStoreWGSL[Vb] = Hb);
    const Sb = {
      name: Vb,
      shader: Hb
    }
  },
  68128: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      skyVertexShaderWGSL: () => Xb
    });
    var Yb = Qb(44028),
      Vb = Qb(57911),
      Hb = Qb(57888),
      Sb = Qb(57896),
      rb = Qb(57975),
      fb = Qb(57998),
      mb = Qb(57982);
    const Ab = "skyVertexShader",
      Fb = "attribute position: vec3f;\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\nuniform world: mat4x4f;uniform view: mat4x4f;uniform viewProjection: mat4x4f;\n#ifdef POINTSIZE\nuniform pointSize: f32;\n#endif\nvarying vPositionW: vec3f;\n#ifdef VERTEXCOLOR\nvarying vColor: vec4f;\n#endif\n#include<logDepthDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.position=uniforms.viewProjection*uniforms.world* vec4f(vertexInputs.position,1.0);var worldPos: vec4f=uniforms.world* vec4f(vertexInputs.position,1.0);vertexOutputs.vPositionW= worldPos.xyz;\n#include<clipPlaneVertex>\n#include<logDepthVertex>\n#include<fogVertex>\n#ifdef VERTEXCOLOR\nvertexOutputs.vColor=vertexInputs.color;\n#endif\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    Yb.e.ShadersStoreWGSL[Ab] || (Yb.e.ShadersStoreWGSL[Ab] = Fb);
    const wb = [Vb.d, Hb.c, Sb.b, rb.b, fb.c, mb.d];
    for (const Gb of wb) Yb.e.IncludesShadersStoreWGSL[Gb.name] || (Yb.e.IncludesShadersStoreWGSL[Gb.name] = Gb.shader);
    const Xb = {
      name: Ab,
      shader: Fb
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);