export const id = 387;
export const ids = [387];
export const modules = {
  55451: (pp, op, gp) => {
    gp.d(op, {
      e: () => Op
    });
    var Zp = gp(42170);
    const Tp = "clipPlaneVertex",
      zp = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nvertexOutputs.fClipDistance4=dot(worldPos,uniforms.vClipPlane4);\n#endif\n#ifdef CLIPPLANE5\nvertexOutputs.fClipDistance5=dot(worldPos,uniforms.vClipPlane5);\n#endif\n#ifdef CLIPPLANE6\nvertexOutputs.fClipDistance6=dot(worldPos,uniforms.vClipPlane6);\n#endif\n";
    Zp.d.IncludesShadersStoreWGSL[Tp] || (Zp.d.IncludesShadersStoreWGSL[Tp] = zp);
    const Op = {
      name: Tp,
      shader: zp
    }
  },
  55426: (pp, op, gp) => {
    gp.d(op, {
      e: () => Op
    });
    var Zp = gp(42170);
    const Tp = "clipPlaneVertexDeclaration",
      zp = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nuniform vClipPlane4: vec4<f32>;varying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nuniform vClipPlane5: vec4<f32>;varying fClipDistance5: f32;\n#endif\n#ifdef CLIPPLANE6\nuniform vClipPlane6: vec4<f32>;varying fClipDistance6: f32;\n#endif\n";
    Zp.d.IncludesShadersStoreWGSL[Tp] || (Zp.d.IncludesShadersStoreWGSL[Tp] = zp);
    const Op = {
      name: Tp,
      shader: zp
    }
  },
  55456: (pp, op, gp) => {
    gp.d(op, {
      b: () => Op
    });
    var Zp = gp(42170);
    const Tp = "fogVertex",
      zp = "#ifdef FOG\n#ifdef SCENE_UBO\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#else\nvertexOutputs.vFogDistance=(uniforms.view*worldPos).xyz;\n#endif\n#endif\n";
    Zp.d.IncludesShadersStoreWGSL[Tp] || (Zp.d.IncludesShadersStoreWGSL[Tp] = zp);
    const Op = {
      name: Tp,
      shader: zp
    }
  },
  55434: (pp, op, gp) => {
    gp.d(op, {
      c: () => Op
    });
    var Zp = gp(42170);
    const Tp = "fogVertexDeclaration",
      zp = "#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n";
    Zp.d.IncludesShadersStoreWGSL[Tp] || (Zp.d.IncludesShadersStoreWGSL[Tp] = zp);
    const Op = {
      name: Tp,
      shader: zp
    }
  },
  55436: (pp, op, gp) => {
    gp.d(op, {
      d: () => Op
    });
    var Zp = gp(42170);
    const Tp = "logDepthDeclaration",
      zp = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
    Zp.d.IncludesShadersStoreWGSL[Tp] || (Zp.d.IncludesShadersStoreWGSL[Tp] = zp);
    const Op = {
      name: Tp,
      shader: zp
    }
  },
  55466: (pp, op, gp) => {
    gp.d(op, {
      c: () => Op
    });
    var Zp = gp(42170);
    const Tp = "logDepthVertex",
      zp = "#ifdef LOGARITHMICDEPTH\nvertexOutputs.vFragmentDepth=1.0+vertexOutputs.position.w;vertexOutputs.position.z=log2(max(0.000001,vertexOutputs.vFragmentDepth))*uniforms.logarithmicDepthConstant;\n#endif\n";
    Zp.d.IncludesShadersStoreWGSL[Tp] || (Zp.d.IncludesShadersStoreWGSL[Tp] = zp);
    const Op = {
      name: Tp,
      shader: zp
    }
  },
  67817: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      skyVertexShaderWGSL: () => jp
    });
    var Zp = gp(42170),
      Tp = gp(55436),
      zp = gp(55426),
      Op = gp(55434),
      Dp = gp(55451),
      ap = gp(55466),
      Bp = gp(55456);
    const Ip = "skyVertexShader",
      lp = "attribute position: vec3f;\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\nuniform world: mat4x4f;uniform view: mat4x4f;uniform viewProjection: mat4x4f;\n#ifdef POINTSIZE\nuniform pointSize: f32;\n#endif\nvarying vPositionW: vec3f;\n#ifdef VERTEXCOLOR\nvarying vColor: vec4f;\n#endif\n#include<logDepthDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.position=uniforms.viewProjection*uniforms.world* vec4f(vertexInputs.position,1.0);var worldPos: vec4f=uniforms.world* vec4f(vertexInputs.position,1.0);vertexOutputs.vPositionW= worldPos.xyz;\n#include<clipPlaneVertex>\n#include<logDepthVertex>\n#include<fogVertex>\n#ifdef VERTEXCOLOR\nvertexOutputs.vColor=vertexInputs.color;\n#endif\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    Zp.d.ShadersStoreWGSL[Ip] || (Zp.d.ShadersStoreWGSL[Ip] = lp);
    const bp = [Tp.d, zp.e, Op.c, Dp.e, ap.c, Bp.b];
    for (const qp of bp) Zp.d.IncludesShadersStoreWGSL[qp.name] || (Zp.d.IncludesShadersStoreWGSL[qp.name] = qp.shader);
    const jp = {
      name: Ip,
      shader: lp
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);