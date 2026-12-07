export const id = 690;
export const ids = [690];
export const modules = {
  57451: (xx, px, gx) => {
    gx.d(px, {
      d: () => bx
    });
    var Zx = gx(43975);
    const Px = "clipPlaneVertex",
      Ux = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\n#endif\n#ifdef CLIPPLANE5\nfClipDistance5=dot(worldPos,vClipPlane5);\n#endif\n#ifdef CLIPPLANE6\nfClipDistance6=dot(worldPos,vClipPlane6);\n#endif\n";
    Zx.e.IncludesShadersStore[Px] || (Zx.e.IncludesShadersStore[Px] = Ux);
    const bx = {
      name: Px,
      shader: Ux
    }
  },
  57373: (xx, px, gx) => {
    gx.d(px, {
      e: () => bx
    });
    var Zx = gx(43975);
    const Px = "clipPlaneVertexDeclaration",
      Ux = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuniform vec4 vClipPlane4;varying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nuniform vec4 vClipPlane5;varying float fClipDistance5;\n#endif\n#ifdef CLIPPLANE6\nuniform vec4 vClipPlane6;varying float fClipDistance6;\n#endif\n";
    Zx.e.IncludesShadersStore[Px] || (Zx.e.IncludesShadersStore[Px] = Ux);
    const bx = {
      name: Px,
      shader: Ux
    }
  },
  57458: (xx, px, gx) => {
    gx.d(px, {
      e: () => bx
    });
    var Zx = gx(43975);
    const Px = "fogVertex",
      Ux = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
    Zx.e.IncludesShadersStore[Px] || (Zx.e.IncludesShadersStore[Px] = Ux);
    const bx = {
      name: Px,
      shader: Ux
    }
  },
  57377: (xx, px, gx) => {
    gx.d(px, {
      c: () => bx
    });
    var Zx = gx(43975);
    const Px = "fogVertexDeclaration",
      Ux = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
    Zx.e.IncludesShadersStore[Px] || (Zx.e.IncludesShadersStore[Px] = Ux);
    const bx = {
      name: Px,
      shader: Ux
    }
  },
  57403: (xx, px, gx) => {
    gx.d(px, {
      e: () => bx
    });
    var Zx = gx(43975);
    const Px = "logDepthDeclaration",
      Ux = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
    Zx.e.IncludesShadersStore[Px] || (Zx.e.IncludesShadersStore[Px] = Ux);
    const bx = {
      name: Px,
      shader: Ux
    }
  },
  57476: (xx, px, gx) => {
    gx.d(px, {
      e: () => bx
    });
    var Zx = gx(43975);
    const Px = "logDepthVertex",
      Ux = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
    Zx.e.IncludesShadersStore[Px] || (Zx.e.IncludesShadersStore[Px] = Ux);
    const bx = {
      name: Px,
      shader: Ux
    }
  },
  67680: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      skyVertexShader: () => wx
    });
    var Zx = gx(43975),
      Px = gx(57403),
      Ux = gx(57373),
      bx = gx(57377),
      Fx = gx(57451),
      fx = gx(57476),
      zx = gx(57458);
    const kx = "skyVertexShader",
      sx = "precision highp float;attribute vec3 position;\n#ifdef VERTEXCOLOR\nattribute vec4 color;\n#endif\nuniform mat4 world;uniform mat4 view;uniform mat4 viewProjection;\n#ifdef POINTSIZE\nuniform float pointSize;\n#endif\nvarying vec3 vPositionW;\n#ifdef VERTEXCOLOR\nvarying vec4 vColor;\n#endif\n#include<logDepthDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\ngl_Position=viewProjection*world*vec4(position,1.0);vec4 worldPos=world*vec4(position,1.0);vPositionW=vec3(worldPos);\n#include<clipPlaneVertex>\n#include<logDepthVertex>\n#include<fogVertex>\n#ifdef VERTEXCOLOR\nvColor=color;\n#endif\n#if defined(POINTSIZE) && !defined(WEBGPU)\ngl_PointSize=pointSize;\n#endif\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    Zx.e.ShadersStore[kx] || (Zx.e.ShadersStore[kx] = sx);
    const ax = [Px.e, Ux.e, bx.c, Fx.d, fx.e, zx.e];
    for (const Nx of ax) Zx.e.IncludesShadersStore[Nx.name] || (Zx.e.IncludesShadersStore[Nx.name] = Nx.shader);
    const wx = {
      name: kx,
      shader: sx
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);