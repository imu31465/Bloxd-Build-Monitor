export const id = 682;
export const ids = [682];
export const modules = {
  56954: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => bs
    });
    var Ps = qs(43379);
    const as = "clipPlaneVertex",
      Ys = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\n#endif\n#ifdef CLIPPLANE5\nfClipDistance5=dot(worldPos,vClipPlane5);\n#endif\n#ifdef CLIPPLANE6\nfClipDistance6=dot(worldPos,vClipPlane6);\n#endif\n";
    Ps.e.IncludesShadersStore[as] || (Ps.e.IncludesShadersStore[as] = Ys);
    const bs = {
      name: as,
      shader: Ys
    }
  },
  56872: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => bs
    });
    var Ps = qs(43379);
    const as = "clipPlaneVertexDeclaration",
      Ys = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuniform vec4 vClipPlane4;varying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nuniform vec4 vClipPlane5;varying float fClipDistance5;\n#endif\n#ifdef CLIPPLANE6\nuniform vec4 vClipPlane6;varying float fClipDistance6;\n#endif\n";
    Ps.e.IncludesShadersStore[as] || (Ps.e.IncludesShadersStore[as] = Ys);
    const bs = {
      name: as,
      shader: Ys
    }
  },
  56961: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => bs
    });
    var Ps = qs(43379);
    const as = "fogVertex",
      Ys = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
    Ps.e.IncludesShadersStore[as] || (Ps.e.IncludesShadersStore[as] = Ys);
    const bs = {
      name: as,
      shader: Ys
    }
  },
  56874: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => bs
    });
    var Ps = qs(43379);
    const as = "fogVertexDeclaration",
      Ys = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
    Ps.e.IncludesShadersStore[as] || (Ps.e.IncludesShadersStore[as] = Ys);
    const bs = {
      name: as,
      shader: Ys
    }
  },
  56903: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => bs
    });
    var Ps = qs(43379);
    const as = "logDepthDeclaration",
      Ys = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
    Ps.e.IncludesShadersStore[as] || (Ps.e.IncludesShadersStore[as] = Ys);
    const bs = {
      name: as,
      shader: Ys
    }
  },
  56976: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => bs
    });
    var Ps = qs(43379);
    const as = "logDepthVertex",
      Ys = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
    Ps.e.IncludesShadersStore[as] || (Ps.e.IncludesShadersStore[as] = Ys);
    const bs = {
      name: as,
      shader: Ys
    }
  },
  67361: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      skyVertexShader: () => os
    });
    var Ps = qs(43379),
      as = qs(56903),
      Ys = qs(56872),
      bs = qs(56874),
      gs = qs(56954),
      vs = qs(56976),
      Fs = qs(56961);
    const zs = "skyVertexShader",
      Xs = "precision highp float;attribute vec3 position;\n#ifdef VERTEXCOLOR\nattribute vec4 color;\n#endif\nuniform mat4 world;uniform mat4 view;uniform mat4 viewProjection;\n#ifdef POINTSIZE\nuniform float pointSize;\n#endif\nvarying vec3 vPositionW;\n#ifdef VERTEXCOLOR\nvarying vec4 vColor;\n#endif\n#include<logDepthDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\ngl_Position=viewProjection*world*vec4(position,1.0);vec4 worldPos=world*vec4(position,1.0);vPositionW=vec3(worldPos);\n#include<clipPlaneVertex>\n#include<logDepthVertex>\n#include<fogVertex>\n#ifdef VERTEXCOLOR\nvColor=color;\n#endif\n#if defined(POINTSIZE) && !defined(WEBGPU)\ngl_PointSize=pointSize;\n#endif\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    Ps.e.ShadersStore[zs] || (Ps.e.ShadersStore[zs] = Xs);
    const ds = [as.c, Ys.d, bs.e, gs.d, vs.b, Fs.b];
    for (const Bs of ds) Ps.e.IncludesShadersStore[Bs.name] || (Ps.e.IncludesShadersStore[Bs.name] = Bs.shader);
    const os = {
      name: zs,
      shader: Xs
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);