export const id = 354;
export const ids = [354];
export const modules = {
  54118: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => Bx
    });
    var Kx = Hx(41401);
    const rx = "clipPlaneVertex",
      vx = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\n#endif\n#ifdef CLIPPLANE5\nfClipDistance5=dot(worldPos,vClipPlane5);\n#endif\n#ifdef CLIPPLANE6\nfClipDistance6=dot(worldPos,vClipPlane6);\n#endif\n";
    Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
    const Bx = {
      name: rx,
      shader: vx
    }
  },
  54083: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Bx
    });
    var Kx = Hx(41401);
    const rx = "clipPlaneVertexDeclaration",
      vx = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuniform vec4 vClipPlane4;varying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nuniform vec4 vClipPlane5;varying float fClipDistance5;\n#endif\n#ifdef CLIPPLANE6\nuniform vec4 vClipPlane6;varying float fClipDistance6;\n#endif\n";
    Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
    const Bx = {
      name: rx,
      shader: vx
    }
  },
  54124: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Bx
    });
    var Kx = Hx(41401);
    const rx = "fogVertex",
      vx = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
    Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
    const Bx = {
      name: rx,
      shader: vx
    }
  },
  54092: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Bx
    });
    var Kx = Hx(41401);
    const rx = "fogVertexDeclaration",
      vx = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
    Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
    const Bx = {
      name: rx,
      shader: vx
    }
  },
  54094: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => Bx
    });
    var Kx = Hx(41401);
    const rx = "logDepthDeclaration",
      vx = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
    Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
    const Bx = {
      name: rx,
      shader: vx
    }
  },
  54131: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Bx
    });
    var Kx = Hx(41401);
    const rx = "logDepthVertex",
      vx = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
    Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
    const Bx = {
      name: rx,
      shader: vx
    }
  },
  66699: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      skyVertexShader: () => Px
    });
    var Kx = Hx(41401),
      rx = Hx(54094),
      vx = Hx(54083),
      Bx = Hx(54092),
      ox = Hx(54118),
      fx = Hx(54131),
      cx = Hx(54124);
    const Tx = "skyVertexShader",
      px = "precision highp float;attribute vec3 position;\n#ifdef VERTEXCOLOR\nattribute vec4 color;\n#endif\nuniform mat4 world;uniform mat4 view;uniform mat4 viewProjection;\n#ifdef POINTSIZE\nuniform float pointSize;\n#endif\nvarying vec3 vPositionW;\n#ifdef VERTEXCOLOR\nvarying vec4 vColor;\n#endif\n#include<logDepthDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\ngl_Position=viewProjection*world*vec4(position,1.0);vec4 worldPos=world*vec4(position,1.0);vPositionW=vec3(worldPos);\n#include<clipPlaneVertex>\n#include<logDepthVertex>\n#include<fogVertex>\n#ifdef VERTEXCOLOR\nvColor=color;\n#endif\n#if defined(POINTSIZE) && !defined(WEBGPU)\ngl_PointSize=pointSize;\n#endif\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    Kx.d.ShadersStore[Tx] || (Kx.d.ShadersStore[Tx] = px);
    const hx = [rx.e, vx.b, Bx.c, ox.e, fx.d, cx.d];
    for (const Zx of hx) Kx.d.IncludesShadersStore[Zx.name] || (Kx.d.IncludesShadersStore[Zx.name] = Zx.shader);
    const Px = {
      name: Tx,
      shader: px
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);