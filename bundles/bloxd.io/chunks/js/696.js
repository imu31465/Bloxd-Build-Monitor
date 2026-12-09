export const id = 696;
export const ids = [696];
export const modules = {
  58203: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => bt
    });
    var Lt = ht(44701);
    const Rt = "clipPlaneVertex",
      At = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\n#endif\n#ifdef CLIPPLANE5\nfClipDistance5=dot(worldPos,vClipPlane5);\n#endif\n#ifdef CLIPPLANE6\nfClipDistance6=dot(worldPos,vClipPlane6);\n#endif\n";
    Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
    const bt = {
      name: Rt,
      shader: At
    }
  },
  58119: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => bt
    });
    var Lt = ht(44701);
    const Rt = "clipPlaneVertexDeclaration",
      At = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuniform vec4 vClipPlane4;varying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nuniform vec4 vClipPlane5;varying float fClipDistance5;\n#endif\n#ifdef CLIPPLANE6\nuniform vec4 vClipPlane6;varying float fClipDistance6;\n#endif\n";
    Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
    const bt = {
      name: Rt,
      shader: At
    }
  },
  58205: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => bt
    });
    var Lt = ht(44701);
    const Rt = "fogVertex",
      At = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
    Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
    const bt = {
      name: Rt,
      shader: At
    }
  },
  58121: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => bt
    });
    var Lt = ht(44701);
    const Rt = "fogVertexDeclaration",
      At = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
    Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
    const bt = {
      name: Rt,
      shader: At
    }
  },
  58135: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => bt
    });
    var Lt = ht(44701);
    const Rt = "logDepthDeclaration",
      At = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
    Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
    const bt = {
      name: Rt,
      shader: At
    }
  },
  58215: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => bt
    });
    var Lt = ht(44701);
    const Rt = "logDepthVertex",
      At = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
    Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
    const bt = {
      name: Rt,
      shader: At
    }
  },
  68499: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      skyVertexShader: () => Ot
    });
    var Lt = ht(44701),
      Rt = ht(58135),
      At = ht(58119),
      bt = ht(58121),
      Ut = ht(58203),
      Gt = ht(58215),
      et = ht(58205);
    const kt = "skyVertexShader",
      mt = "precision highp float;attribute vec3 position;\n#ifdef VERTEXCOLOR\nattribute vec4 color;\n#endif\nuniform mat4 world;uniform mat4 view;uniform mat4 viewProjection;\n#ifdef POINTSIZE\nuniform float pointSize;\n#endif\nvarying vec3 vPositionW;\n#ifdef VERTEXCOLOR\nvarying vec4 vColor;\n#endif\n#include<logDepthDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\ngl_Position=viewProjection*world*vec4(position,1.0);vec4 worldPos=world*vec4(position,1.0);vPositionW=vec3(worldPos);\n#include<clipPlaneVertex>\n#include<logDepthVertex>\n#include<fogVertex>\n#ifdef VERTEXCOLOR\nvColor=color;\n#endif\n#if defined(POINTSIZE) && !defined(WEBGPU)\ngl_PointSize=pointSize;\n#endif\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    Lt.d.ShadersStore[kt] || (Lt.d.ShadersStore[kt] = mt);
    const Tt = [Rt.e, At.e, bt.b, Ut.b, Gt.c, et.d];
    for (const rt of Tt) Lt.d.IncludesShadersStore[rt.name] || (Lt.d.IncludesShadersStore[rt.name] = rt.shader);
    const Ot = {
      name: kt,
      shader: mt
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);