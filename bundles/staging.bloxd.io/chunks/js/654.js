export const id = 654;
export const ids = [654];
export const modules = {
  55417: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => cx
    });
    var rx = Ox(42569);
    const Kx = "clipPlaneVertex",
      hx = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\n#endif\n#ifdef CLIPPLANE5\nfClipDistance5=dot(worldPos,vClipPlane5);\n#endif\n#ifdef CLIPPLANE6\nfClipDistance6=dot(worldPos,vClipPlane6);\n#endif\n";
    rx.d.IncludesShadersStore[Kx] || (rx.d.IncludesShadersStore[Kx] = hx);
    const cx = {
      name: Kx,
      shader: hx
    }
  },
  55327: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => cx
    });
    var rx = Ox(42569);
    const Kx = "clipPlaneVertexDeclaration",
      hx = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuniform vec4 vClipPlane4;varying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nuniform vec4 vClipPlane5;varying float fClipDistance5;\n#endif\n#ifdef CLIPPLANE6\nuniform vec4 vClipPlane6;varying float fClipDistance6;\n#endif\n";
    rx.d.IncludesShadersStore[Kx] || (rx.d.IncludesShadersStore[Kx] = hx);
    const cx = {
      name: Kx,
      shader: hx
    }
  },
  55420: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => cx
    });
    var rx = Ox(42569);
    const Kx = "fogVertex",
      hx = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
    rx.d.IncludesShadersStore[Kx] || (rx.d.IncludesShadersStore[Kx] = hx);
    const cx = {
      name: Kx,
      shader: hx
    }
  },
  55329: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => cx
    });
    var rx = Ox(42569);
    const Kx = "fogVertexDeclaration",
      hx = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
    rx.d.IncludesShadersStore[Kx] || (rx.d.IncludesShadersStore[Kx] = hx);
    const cx = {
      name: Kx,
      shader: hx
    }
  },
  55360: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => cx
    });
    var rx = Ox(42569);
    const Kx = "logDepthDeclaration",
      hx = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
    rx.d.IncludesShadersStore[Kx] || (rx.d.IncludesShadersStore[Kx] = hx);
    const cx = {
      name: Kx,
      shader: hx
    }
  },
  55446: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => cx
    });
    var rx = Ox(42569);
    const Kx = "logDepthVertex",
      hx = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
    rx.d.IncludesShadersStore[Kx] || (rx.d.IncludesShadersStore[Kx] = hx);
    const cx = {
      name: Kx,
      shader: hx
    }
  },
  65543: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      skyVertexShader: () => Xx
    });
    var rx = Ox(42569),
      Kx = Ox(55360),
      hx = Ox(55327),
      cx = Ox(55329),
      Jx = Ox(55417),
      tx = Ox(55446),
      Sx = Ox(55420);
    const Dx = "skyVertexShader",
      ox = "precision highp float;attribute vec3 position;\n#ifdef VERTEXCOLOR\nattribute vec4 color;\n#endif\nuniform mat4 world;uniform mat4 view;uniform mat4 viewProjection;\n#ifdef POINTSIZE\nuniform float pointSize;\n#endif\nvarying vec3 vPositionW;\n#ifdef VERTEXCOLOR\nvarying vec4 vColor;\n#endif\n#include<logDepthDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\ngl_Position=viewProjection*world*vec4(position,1.0);vec4 worldPos=world*vec4(position,1.0);vPositionW=vec3(worldPos);\n#include<clipPlaneVertex>\n#include<logDepthVertex>\n#include<fogVertex>\n#ifdef VERTEXCOLOR\nvColor=color;\n#endif\n#if defined(POINTSIZE) && !defined(WEBGPU)\ngl_PointSize=pointSize;\n#endif\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    rx.d.ShadersStore[Dx] || (rx.d.ShadersStore[Dx] = ox);
    const ix = [Kx.c, hx.e, cx.c, Jx.c, tx.d, Sx.c];
    for (const Ix of ix) rx.d.IncludesShadersStore[Ix.name] || (rx.d.IncludesShadersStore[Ix.name] = Ix.shader);
    const Xx = {
      name: Dx,
      shader: ox
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);