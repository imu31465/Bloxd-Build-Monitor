export const id = 681;
export const ids = [681];
export const modules = {
  55643: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Cr
    });
    var pr = tr(42634);
    const sr = "clipPlaneVertex",
      Kr = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nvertexOutputs.fClipDistance4=dot(worldPos,uniforms.vClipPlane4);\n#endif\n#ifdef CLIPPLANE5\nvertexOutputs.fClipDistance5=dot(worldPos,uniforms.vClipPlane5);\n#endif\n#ifdef CLIPPLANE6\nvertexOutputs.fClipDistance6=dot(worldPos,uniforms.vClipPlane6);\n#endif\n";
    pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
    const Cr = {
      name: sr,
      shader: Kr
    }
  },
  55549: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Cr
    });
    var pr = tr(42634);
    const sr = "clipPlaneVertexDeclaration",
      Kr = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nuniform vClipPlane4: vec4<f32>;varying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nuniform vClipPlane5: vec4<f32>;varying fClipDistance5: f32;\n#endif\n#ifdef CLIPPLANE6\nuniform vClipPlane6: vec4<f32>;varying fClipDistance6: f32;\n#endif\n";
    pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
    const Cr = {
      name: sr,
      shader: Kr
    }
  },
  55651: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Cr
    });
    var pr = tr(42634);
    const sr = "fogVertex",
      Kr = "#ifdef FOG\n#ifdef SCENE_UBO\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#else\nvertexOutputs.vFogDistance=(uniforms.view*worldPos).xyz;\n#endif\n#endif\n";
    pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
    const Cr = {
      name: sr,
      shader: Kr
    }
  },
  55558: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Cr
    });
    var pr = tr(42634);
    const sr = "fogVertexDeclaration",
      Kr = "#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n";
    pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
    const Cr = {
      name: sr,
      shader: Kr
    }
  },
  55575: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Cr
    });
    var pr = tr(42634);
    const sr = "logDepthDeclaration",
      Kr = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
    pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
    const Cr = {
      name: sr,
      shader: Kr
    }
  },
  55663: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Cr
    });
    var pr = tr(42634);
    const sr = "logDepthVertex",
      Kr = "#ifdef LOGARITHMICDEPTH\nvertexOutputs.vFragmentDepth=1.0+vertexOutputs.position.w;vertexOutputs.position.z=log2(max(0.000001,vertexOutputs.vFragmentDepth))*uniforms.logarithmicDepthConstant;\n#endif\n";
    pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
    const Cr = {
      name: sr,
      shader: Kr
    }
  },
  65579: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      skyVertexShaderWGSL: () => qr
    });
    var pr = tr(42634),
      sr = tr(55575),
      Kr = tr(55549),
      Cr = tr(55558),
      br = tr(55643),
      kr = tr(55663),
      Sr = tr(55651);
    const Rr = "skyVertexShader",
      Nr = "attribute position: vec3f;\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\nuniform world: mat4x4f;uniform view: mat4x4f;uniform viewProjection: mat4x4f;\n#ifdef POINTSIZE\nuniform pointSize: f32;\n#endif\nvarying vPositionW: vec3f;\n#ifdef VERTEXCOLOR\nvarying vColor: vec4f;\n#endif\n#include<logDepthDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.position=uniforms.viewProjection*uniforms.world* vec4f(vertexInputs.position,1.0);var worldPos: vec4f=uniforms.world* vec4f(vertexInputs.position,1.0);vertexOutputs.vPositionW= worldPos.xyz;\n#include<clipPlaneVertex>\n#include<logDepthVertex>\n#include<fogVertex>\n#ifdef VERTEXCOLOR\nvertexOutputs.vColor=vertexInputs.color;\n#endif\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    pr.b.ShadersStoreWGSL[Rr] || (pr.b.ShadersStoreWGSL[Rr] = Nr);
    const yr = [sr.b, Kr.b, Cr.b, br.c, kr.c, Sr.e];
    for (const Br of yr) pr.b.IncludesShadersStoreWGSL[Br.name] || (pr.b.IncludesShadersStoreWGSL[Br.name] = Br.shader);
    const qr = {
      name: Rr,
      shader: Nr
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);