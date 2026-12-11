export const id = 364;
export const ids = [364];
export const modules = {
  54274: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Bx
    });
    var Kx = Hx(41401);
    const rx = "clipPlaneVertex",
      vx = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nvertexOutputs.fClipDistance4=dot(worldPos,uniforms.vClipPlane4);\n#endif\n#ifdef CLIPPLANE5\nvertexOutputs.fClipDistance5=dot(worldPos,uniforms.vClipPlane5);\n#endif\n#ifdef CLIPPLANE6\nvertexOutputs.fClipDistance6=dot(worldPos,uniforms.vClipPlane6);\n#endif\n";
    Kx.d.IncludesShadersStoreWGSL[rx] || (Kx.d.IncludesShadersStoreWGSL[rx] = vx);
    const Bx = {
      name: rx,
      shader: vx
    }
  },
  54239: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => Bx
    });
    var Kx = Hx(41401);
    const rx = "clipPlaneVertexDeclaration",
      vx = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nuniform vClipPlane4: vec4<f32>;varying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nuniform vClipPlane5: vec4<f32>;varying fClipDistance5: f32;\n#endif\n#ifdef CLIPPLANE6\nuniform vClipPlane6: vec4<f32>;varying fClipDistance6: f32;\n#endif\n";
    Kx.d.IncludesShadersStoreWGSL[rx] || (Kx.d.IncludesShadersStoreWGSL[rx] = vx);
    const Bx = {
      name: rx,
      shader: vx
    }
  },
  54277: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Bx
    });
    var Kx = Hx(41401);
    const rx = "fogVertex",
      vx = "#ifdef FOG\n#ifdef SCENE_UBO\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#else\nvertexOutputs.vFogDistance=(uniforms.view*worldPos).xyz;\n#endif\n#endif\n";
    Kx.d.IncludesShadersStoreWGSL[rx] || (Kx.d.IncludesShadersStoreWGSL[rx] = vx);
    const Bx = {
      name: rx,
      shader: vx
    }
  },
  54244: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Bx
    });
    var Kx = Hx(41401);
    const rx = "fogVertexDeclaration",
      vx = "#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n";
    Kx.d.IncludesShadersStoreWGSL[rx] || (Kx.d.IncludesShadersStoreWGSL[rx] = vx);
    const Bx = {
      name: rx,
      shader: vx
    }
  },
  54252: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Bx
    });
    var Kx = Hx(41401);
    const rx = "logDepthDeclaration",
      vx = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
    Kx.d.IncludesShadersStoreWGSL[rx] || (Kx.d.IncludesShadersStoreWGSL[rx] = vx);
    const Bx = {
      name: rx,
      shader: vx
    }
  },
  54287: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Bx
    });
    var Kx = Hx(41401);
    const rx = "logDepthVertex",
      vx = "#ifdef LOGARITHMICDEPTH\nvertexOutputs.vFragmentDepth=1.0+vertexOutputs.position.w;vertexOutputs.position.z=log2(max(0.000001,vertexOutputs.vFragmentDepth))*uniforms.logarithmicDepthConstant;\n#endif\n";
    Kx.d.IncludesShadersStoreWGSL[rx] || (Kx.d.IncludesShadersStoreWGSL[rx] = vx);
    const Bx = {
      name: rx,
      shader: vx
    }
  },
  66713: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      skyVertexShaderWGSL: () => Px
    });
    var Kx = Hx(41401),
      rx = Hx(54252),
      vx = Hx(54239),
      Bx = Hx(54244),
      ox = Hx(54274),
      fx = Hx(54287),
      cx = Hx(54277);
    const Tx = "skyVertexShader",
      px = "attribute position: vec3f;\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\nuniform world: mat4x4f;uniform view: mat4x4f;uniform viewProjection: mat4x4f;\n#ifdef POINTSIZE\nuniform pointSize: f32;\n#endif\nvarying vPositionW: vec3f;\n#ifdef VERTEXCOLOR\nvarying vColor: vec4f;\n#endif\n#include<logDepthDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.position=uniforms.viewProjection*uniforms.world* vec4f(vertexInputs.position,1.0);var worldPos: vec4f=uniforms.world* vec4f(vertexInputs.position,1.0);vertexOutputs.vPositionW= worldPos.xyz;\n#include<clipPlaneVertex>\n#include<logDepthVertex>\n#include<fogVertex>\n#ifdef VERTEXCOLOR\nvertexOutputs.vColor=vertexInputs.color;\n#endif\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    Kx.d.ShadersStoreWGSL[Tx] || (Kx.d.ShadersStoreWGSL[Tx] = px);
    const hx = [rx.d, vx.e, Bx.b, ox.c, fx.d, cx.d];
    for (const Zx of hx) Kx.d.IncludesShadersStoreWGSL[Zx.name] || (Kx.d.IncludesShadersStoreWGSL[Zx.name] = Zx.shader);
    const Px = {
      name: Tx,
      shader: px
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);