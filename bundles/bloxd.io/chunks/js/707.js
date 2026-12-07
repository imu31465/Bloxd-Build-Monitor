export const id = 707;
export const ids = [707];
export const modules = {
  57797: (xx, px, gx) => {
    gx.d(px, {
      b: () => bx
    });
    var Zx = gx(43975);
    const Px = "clipPlaneVertex",
      Ux = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nvertexOutputs.fClipDistance4=dot(worldPos,uniforms.vClipPlane4);\n#endif\n#ifdef CLIPPLANE5\nvertexOutputs.fClipDistance5=dot(worldPos,uniforms.vClipPlane5);\n#endif\n#ifdef CLIPPLANE6\nvertexOutputs.fClipDistance6=dot(worldPos,uniforms.vClipPlane6);\n#endif\n";
    Zx.e.IncludesShadersStoreWGSL[Px] || (Zx.e.IncludesShadersStoreWGSL[Px] = Ux);
    const bx = {
      name: Px,
      shader: Ux
    }
  },
  57700: (xx, px, gx) => {
    gx.d(px, {
      c: () => bx
    });
    var Zx = gx(43975);
    const Px = "clipPlaneVertexDeclaration",
      Ux = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nuniform vClipPlane4: vec4<f32>;varying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nuniform vClipPlane5: vec4<f32>;varying fClipDistance5: f32;\n#endif\n#ifdef CLIPPLANE6\nuniform vClipPlane6: vec4<f32>;varying fClipDistance6: f32;\n#endif\n";
    Zx.e.IncludesShadersStoreWGSL[Px] || (Zx.e.IncludesShadersStoreWGSL[Px] = Ux);
    const bx = {
      name: Px,
      shader: Ux
    }
  },
  57802: (xx, px, gx) => {
    gx.d(px, {
      e: () => bx
    });
    var Zx = gx(43975);
    const Px = "fogVertex",
      Ux = "#ifdef FOG\n#ifdef SCENE_UBO\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#else\nvertexOutputs.vFogDistance=(uniforms.view*worldPos).xyz;\n#endif\n#endif\n";
    Zx.e.IncludesShadersStoreWGSL[Px] || (Zx.e.IncludesShadersStoreWGSL[Px] = Ux);
    const bx = {
      name: Px,
      shader: Ux
    }
  },
  57709: (xx, px, gx) => {
    gx.d(px, {
      b: () => bx
    });
    var Zx = gx(43975);
    const Px = "fogVertexDeclaration",
      Ux = "#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n";
    Zx.e.IncludesShadersStoreWGSL[Px] || (Zx.e.IncludesShadersStoreWGSL[Px] = Ux);
    const bx = {
      name: Px,
      shader: Ux
    }
  },
  57729: (xx, px, gx) => {
    gx.d(px, {
      c: () => bx
    });
    var Zx = gx(43975);
    const Px = "logDepthDeclaration",
      Ux = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
    Zx.e.IncludesShadersStoreWGSL[Px] || (Zx.e.IncludesShadersStoreWGSL[Px] = Ux);
    const bx = {
      name: Px,
      shader: Ux
    }
  },
  57819: (xx, px, gx) => {
    gx.d(px, {
      b: () => bx
    });
    var Zx = gx(43975);
    const Px = "logDepthVertex",
      Ux = "#ifdef LOGARITHMICDEPTH\nvertexOutputs.vFragmentDepth=1.0+vertexOutputs.position.w;vertexOutputs.position.z=log2(max(0.000001,vertexOutputs.vFragmentDepth))*uniforms.logarithmicDepthConstant;\n#endif\n";
    Zx.e.IncludesShadersStoreWGSL[Px] || (Zx.e.IncludesShadersStoreWGSL[Px] = Ux);
    const bx = {
      name: Px,
      shader: Ux
    }
  },
  67689: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      skyVertexShaderWGSL: () => wx
    });
    var Zx = gx(43975),
      Px = gx(57729),
      Ux = gx(57700),
      bx = gx(57709),
      Fx = gx(57797),
      fx = gx(57819),
      zx = gx(57802);
    const kx = "skyVertexShader",
      sx = "attribute position: vec3f;\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\nuniform world: mat4x4f;uniform view: mat4x4f;uniform viewProjection: mat4x4f;\n#ifdef POINTSIZE\nuniform pointSize: f32;\n#endif\nvarying vPositionW: vec3f;\n#ifdef VERTEXCOLOR\nvarying vColor: vec4f;\n#endif\n#include<logDepthDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.position=uniforms.viewProjection*uniforms.world* vec4f(vertexInputs.position,1.0);var worldPos: vec4f=uniforms.world* vec4f(vertexInputs.position,1.0);vertexOutputs.vPositionW= worldPos.xyz;\n#include<clipPlaneVertex>\n#include<logDepthVertex>\n#include<fogVertex>\n#ifdef VERTEXCOLOR\nvertexOutputs.vColor=vertexInputs.color;\n#endif\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    Zx.e.ShadersStoreWGSL[kx] || (Zx.e.ShadersStoreWGSL[kx] = sx);
    const ax = [Px.c, Ux.c, bx.b, Fx.b, fx.b, zx.e];
    for (const Nx of ax) Zx.e.IncludesShadersStoreWGSL[Nx.name] || (Zx.e.IncludesShadersStoreWGSL[Nx.name] = Nx.shader);
    const wx = {
      name: kx,
      shader: sx
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);