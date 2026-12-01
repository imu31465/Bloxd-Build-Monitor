export const id = 671;
export const ids = [671];
export const modules = {
  55764: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => cx
    });
    var rx = Ox(42569);
    const Kx = "clipPlaneVertex",
      hx = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nvertexOutputs.fClipDistance4=dot(worldPos,uniforms.vClipPlane4);\n#endif\n#ifdef CLIPPLANE5\nvertexOutputs.fClipDistance5=dot(worldPos,uniforms.vClipPlane5);\n#endif\n#ifdef CLIPPLANE6\nvertexOutputs.fClipDistance6=dot(worldPos,uniforms.vClipPlane6);\n#endif\n";
    rx.d.IncludesShadersStoreWGSL[Kx] || (rx.d.IncludesShadersStoreWGSL[Kx] = hx);
    const cx = {
      name: Kx,
      shader: hx
    }
  },
  55671: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => cx
    });
    var rx = Ox(42569);
    const Kx = "clipPlaneVertexDeclaration",
      hx = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nuniform vClipPlane4: vec4<f32>;varying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nuniform vClipPlane5: vec4<f32>;varying fClipDistance5: f32;\n#endif\n#ifdef CLIPPLANE6\nuniform vClipPlane6: vec4<f32>;varying fClipDistance6: f32;\n#endif\n";
    rx.d.IncludesShadersStoreWGSL[Kx] || (rx.d.IncludesShadersStoreWGSL[Kx] = hx);
    const cx = {
      name: Kx,
      shader: hx
    }
  },
  55772: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => cx
    });
    var rx = Ox(42569);
    const Kx = "fogVertex",
      hx = "#ifdef FOG\n#ifdef SCENE_UBO\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#else\nvertexOutputs.vFogDistance=(uniforms.view*worldPos).xyz;\n#endif\n#endif\n";
    rx.d.IncludesShadersStoreWGSL[Kx] || (rx.d.IncludesShadersStoreWGSL[Kx] = hx);
    const cx = {
      name: Kx,
      shader: hx
    }
  },
  55679: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => cx
    });
    var rx = Ox(42569);
    const Kx = "fogVertexDeclaration",
      hx = "#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n";
    rx.d.IncludesShadersStoreWGSL[Kx] || (rx.d.IncludesShadersStoreWGSL[Kx] = hx);
    const cx = {
      name: Kx,
      shader: hx
    }
  },
  55710: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => cx
    });
    var rx = Ox(42569);
    const Kx = "logDepthDeclaration",
      hx = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
    rx.d.IncludesShadersStoreWGSL[Kx] || (rx.d.IncludesShadersStoreWGSL[Kx] = hx);
    const cx = {
      name: Kx,
      shader: hx
    }
  },
  55791: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => cx
    });
    var rx = Ox(42569);
    const Kx = "logDepthVertex",
      hx = "#ifdef LOGARITHMICDEPTH\nvertexOutputs.vFragmentDepth=1.0+vertexOutputs.position.w;vertexOutputs.position.z=log2(max(0.000001,vertexOutputs.vFragmentDepth))*uniforms.logarithmicDepthConstant;\n#endif\n";
    rx.d.IncludesShadersStoreWGSL[Kx] || (rx.d.IncludesShadersStoreWGSL[Kx] = hx);
    const cx = {
      name: Kx,
      shader: hx
    }
  },
  65551: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      skyVertexShaderWGSL: () => Xx
    });
    var rx = Ox(42569),
      Kx = Ox(55710),
      hx = Ox(55671),
      cx = Ox(55679),
      Jx = Ox(55764),
      tx = Ox(55791),
      Sx = Ox(55772);
    const Dx = "skyVertexShader",
      ox = "attribute position: vec3f;\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\nuniform world: mat4x4f;uniform view: mat4x4f;uniform viewProjection: mat4x4f;\n#ifdef POINTSIZE\nuniform pointSize: f32;\n#endif\nvarying vPositionW: vec3f;\n#ifdef VERTEXCOLOR\nvarying vColor: vec4f;\n#endif\n#include<logDepthDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.position=uniforms.viewProjection*uniforms.world* vec4f(vertexInputs.position,1.0);var worldPos: vec4f=uniforms.world* vec4f(vertexInputs.position,1.0);vertexOutputs.vPositionW= worldPos.xyz;\n#include<clipPlaneVertex>\n#include<logDepthVertex>\n#include<fogVertex>\n#ifdef VERTEXCOLOR\nvertexOutputs.vColor=vertexInputs.color;\n#endif\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    rx.d.ShadersStoreWGSL[Dx] || (rx.d.ShadersStoreWGSL[Dx] = ox);
    const ix = [Kx.e, hx.e, cx.d, Jx.b, tx.c, Sx.b];
    for (const Ix of ix) rx.d.IncludesShadersStoreWGSL[Ix.name] || (rx.d.IncludesShadersStoreWGSL[Ix.name] = Ix.shader);
    const Xx = {
      name: Dx,
      shader: ox
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);