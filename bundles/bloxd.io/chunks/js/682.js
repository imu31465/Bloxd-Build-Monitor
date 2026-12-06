export const id = 682;
export const ids = [682];
export const modules = {
  56922: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Ps
    });
    var ks = ts(43442);
    const os = "clipPlaneVertex",
      Es = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\n#endif\n#ifdef CLIPPLANE5\nfClipDistance5=dot(worldPos,vClipPlane5);\n#endif\n#ifdef CLIPPLANE6\nfClipDistance6=dot(worldPos,vClipPlane6);\n#endif\n";
    ks.e.IncludesShadersStore[os] || (ks.e.IncludesShadersStore[os] = Es);
    const Ps = {
      name: os,
      shader: Es
    }
  },
  56836: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Ps
    });
    var ks = ts(43442);
    const os = "clipPlaneVertexDeclaration",
      Es = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuniform vec4 vClipPlane4;varying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nuniform vec4 vClipPlane5;varying float fClipDistance5;\n#endif\n#ifdef CLIPPLANE6\nuniform vec4 vClipPlane6;varying float fClipDistance6;\n#endif\n";
    ks.e.IncludesShadersStore[os] || (ks.e.IncludesShadersStore[os] = Es);
    const Ps = {
      name: os,
      shader: Es
    }
  },
  56927: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Ps
    });
    var ks = ts(43442);
    const os = "fogVertex",
      Es = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
    ks.e.IncludesShadersStore[os] || (ks.e.IncludesShadersStore[os] = Es);
    const Ps = {
      name: os,
      shader: Es
    }
  },
  56844: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Ps
    });
    var ks = ts(43442);
    const os = "fogVertexDeclaration",
      Es = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
    ks.e.IncludesShadersStore[os] || (ks.e.IncludesShadersStore[os] = Es);
    const Ps = {
      name: os,
      shader: Es
    }
  },
  56868: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Ps
    });
    var ks = ts(43442);
    const os = "logDepthDeclaration",
      Es = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
    ks.e.IncludesShadersStore[os] || (ks.e.IncludesShadersStore[os] = Es);
    const Ps = {
      name: os,
      shader: Es
    }
  },
  56941: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Ps
    });
    var ks = ts(43442);
    const os = "logDepthVertex",
      Es = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
    ks.e.IncludesShadersStore[os] || (ks.e.IncludesShadersStore[os] = Es);
    const Ps = {
      name: os,
      shader: Es
    }
  },
  67227: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      skyVertexShader: () => qs
    });
    var ks = ts(43442),
      os = ts(56868),
      Es = ts(56836),
      Ps = ts(56844),
      Os = ts(56922),
      zs = ts(56941),
      hs = ts(56927);
    const ps = "skyVertexShader",
      xs = "precision highp float;attribute vec3 position;\n#ifdef VERTEXCOLOR\nattribute vec4 color;\n#endif\nuniform mat4 world;uniform mat4 view;uniform mat4 viewProjection;\n#ifdef POINTSIZE\nuniform float pointSize;\n#endif\nvarying vec3 vPositionW;\n#ifdef VERTEXCOLOR\nvarying vec4 vColor;\n#endif\n#include<logDepthDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\ngl_Position=viewProjection*world*vec4(position,1.0);vec4 worldPos=world*vec4(position,1.0);vPositionW=vec3(worldPos);\n#include<clipPlaneVertex>\n#include<logDepthVertex>\n#include<fogVertex>\n#ifdef VERTEXCOLOR\nvColor=color;\n#endif\n#if defined(POINTSIZE) && !defined(WEBGPU)\ngl_PointSize=pointSize;\n#endif\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    ks.e.ShadersStore[ps] || (ks.e.ShadersStore[ps] = xs);
    const Ds = [os.c, Es.d, Ps.b, Os.e, zs.c, hs.e];
    for (const fs of Ds) ks.e.IncludesShadersStore[fs.name] || (ks.e.IncludesShadersStore[fs.name] = fs.shader);
    const qs = {
      name: ps,
      shader: xs
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);