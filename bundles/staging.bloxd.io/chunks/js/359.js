export const id = 359;
export const ids = [359];
export const modules = {
  54080: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Zr
    });
    var mr = or(41233);
    const xr = "clipPlaneVertex",
      Vr = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nvertexOutputs.fClipDistance4=dot(worldPos,uniforms.vClipPlane4);\n#endif\n#ifdef CLIPPLANE5\nvertexOutputs.fClipDistance5=dot(worldPos,uniforms.vClipPlane5);\n#endif\n#ifdef CLIPPLANE6\nvertexOutputs.fClipDistance6=dot(worldPos,uniforms.vClipPlane6);\n#endif\n";
    mr.b.IncludesShadersStoreWGSL[xr] || (mr.b.IncludesShadersStoreWGSL[xr] = Vr);
    const Zr = {
      name: xr,
      shader: Vr
    }
  },
  54059: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Zr
    });
    var mr = or(41233);
    const xr = "clipPlaneVertexDeclaration",
      Vr = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nuniform vClipPlane4: vec4<f32>;varying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nuniform vClipPlane5: vec4<f32>;varying fClipDistance5: f32;\n#endif\n#ifdef CLIPPLANE6\nuniform vClipPlane6: vec4<f32>;varying fClipDistance6: f32;\n#endif\n";
    mr.b.IncludesShadersStoreWGSL[xr] || (mr.b.IncludesShadersStoreWGSL[xr] = Vr);
    const Zr = {
      name: xr,
      shader: Vr
    }
  },
  54087: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Zr
    });
    var mr = or(41233);
    const xr = "fogVertex",
      Vr = "#ifdef FOG\n#ifdef SCENE_UBO\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#else\nvertexOutputs.vFogDistance=(uniforms.view*worldPos).xyz;\n#endif\n#endif\n";
    mr.b.IncludesShadersStoreWGSL[xr] || (mr.b.IncludesShadersStoreWGSL[xr] = Vr);
    const Zr = {
      name: xr,
      shader: Vr
    }
  },
  54061: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Zr
    });
    var mr = or(41233);
    const xr = "fogVertexDeclaration",
      Vr = "#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n";
    mr.b.IncludesShadersStoreWGSL[xr] || (mr.b.IncludesShadersStoreWGSL[xr] = Vr);
    const Zr = {
      name: xr,
      shader: Vr
    }
  },
  54063: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Zr
    });
    var mr = or(41233);
    const xr = "logDepthDeclaration",
      Vr = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
    mr.b.IncludesShadersStoreWGSL[xr] || (mr.b.IncludesShadersStoreWGSL[xr] = Vr);
    const Zr = {
      name: xr,
      shader: Vr
    }
  },
  54098: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Zr
    });
    var mr = or(41233);
    const xr = "logDepthVertex",
      Vr = "#ifdef LOGARITHMICDEPTH\nvertexOutputs.vFragmentDepth=1.0+vertexOutputs.position.w;vertexOutputs.position.z=log2(max(0.000001,vertexOutputs.vFragmentDepth))*uniforms.logarithmicDepthConstant;\n#endif\n";
    mr.b.IncludesShadersStoreWGSL[xr] || (mr.b.IncludesShadersStoreWGSL[xr] = Vr);
    const Zr = {
      name: xr,
      shader: Vr
    }
  },
  66459: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      skyVertexShaderWGSL: () => Er
    });
    var mr = or(41233),
      xr = or(54063),
      Vr = or(54059),
      Zr = or(54061),
      dr = or(54080),
      Rr = or(54098),
      gr = or(54087);
    const Xr = "skyVertexShader",
      nr = "attribute position: vec3f;\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\nuniform world: mat4x4f;uniform view: mat4x4f;uniform viewProjection: mat4x4f;\n#ifdef POINTSIZE\nuniform pointSize: f32;\n#endif\nvarying vPositionW: vec3f;\n#ifdef VERTEXCOLOR\nvarying vColor: vec4f;\n#endif\n#include<logDepthDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.position=uniforms.viewProjection*uniforms.world* vec4f(vertexInputs.position,1.0);var worldPos: vec4f=uniforms.world* vec4f(vertexInputs.position,1.0);vertexOutputs.vPositionW= worldPos.xyz;\n#include<clipPlaneVertex>\n#include<logDepthVertex>\n#include<fogVertex>\n#ifdef VERTEXCOLOR\nvertexOutputs.vColor=vertexInputs.color;\n#endif\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    mr.b.ShadersStoreWGSL[Xr] || (mr.b.ShadersStoreWGSL[Xr] = nr);
    const Sr = [xr.e, Vr.e, Zr.e, dr.d, Rr.b, gr.b];
    for (const Br of Sr) mr.b.IncludesShadersStoreWGSL[Br.name] || (mr.b.IncludesShadersStoreWGSL[Br.name] = Br.shader);
    const Er = {
      name: Xr,
      shader: nr
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);