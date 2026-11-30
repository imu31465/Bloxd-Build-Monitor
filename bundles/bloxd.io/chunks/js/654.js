export const id = 654;
export const ids = [654];
export const modules = {
  54901: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ks
    });
    var Ts = fs(42261);
    const ws = "clipPlaneVertex",
      Ds = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\n#endif\n#ifdef CLIPPLANE5\nfClipDistance5=dot(worldPos,vClipPlane5);\n#endif\n#ifdef CLIPPLANE6\nfClipDistance6=dot(worldPos,vClipPlane6);\n#endif\n";
    Ts.d.IncludesShadersStore[ws] || (Ts.d.IncludesShadersStore[ws] = Ds);
    const Ks = {
      name: ws,
      shader: Ds
    }
  },
  54806: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ks
    });
    var Ts = fs(42261);
    const ws = "clipPlaneVertexDeclaration",
      Ds = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuniform vec4 vClipPlane4;varying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nuniform vec4 vClipPlane5;varying float fClipDistance5;\n#endif\n#ifdef CLIPPLANE6\nuniform vec4 vClipPlane6;varying float fClipDistance6;\n#endif\n";
    Ts.d.IncludesShadersStore[ws] || (Ts.d.IncludesShadersStore[ws] = Ds);
    const Ks = {
      name: ws,
      shader: Ds
    }
  },
  54903: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ks
    });
    var Ts = fs(42261);
    const ws = "fogVertex",
      Ds = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
    Ts.d.IncludesShadersStore[ws] || (Ts.d.IncludesShadersStore[ws] = Ds);
    const Ks = {
      name: ws,
      shader: Ds
    }
  },
  54812: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ks
    });
    var Ts = fs(42261);
    const ws = "fogVertexDeclaration",
      Ds = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
    Ts.d.IncludesShadersStore[ws] || (Ts.d.IncludesShadersStore[ws] = Ds);
    const Ks = {
      name: ws,
      shader: Ds
    }
  },
  54846: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ks
    });
    var Ts = fs(42261);
    const ws = "logDepthDeclaration",
      Ds = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
    Ts.d.IncludesShadersStore[ws] || (Ts.d.IncludesShadersStore[ws] = Ds);
    const Ks = {
      name: ws,
      shader: Ds
    }
  },
  54917: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ks
    });
    var Ts = fs(42261);
    const ws = "logDepthVertex",
      Ds = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
    Ts.d.IncludesShadersStore[ws] || (Ts.d.IncludesShadersStore[ws] = Ds);
    const Ks = {
      name: ws,
      shader: Ds
    }
  },
  65204: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      skyVertexShader: () => Bs
    });
    var Ts = fs(42261),
      ws = fs(54846),
      Ds = fs(54806),
      Ks = fs(54812),
      ls = fs(54901),
      Fs = fs(54917),
      vs = fs(54903);
    const Us = "skyVertexShader",
      Hs = "precision highp float;attribute vec3 position;\n#ifdef VERTEXCOLOR\nattribute vec4 color;\n#endif\nuniform mat4 world;uniform mat4 view;uniform mat4 viewProjection;\n#ifdef POINTSIZE\nuniform float pointSize;\n#endif\nvarying vec3 vPositionW;\n#ifdef VERTEXCOLOR\nvarying vec4 vColor;\n#endif\n#include<logDepthDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\ngl_Position=viewProjection*world*vec4(position,1.0);vec4 worldPos=world*vec4(position,1.0);vPositionW=vec3(worldPos);\n#include<clipPlaneVertex>\n#include<logDepthVertex>\n#include<fogVertex>\n#ifdef VERTEXCOLOR\nvColor=color;\n#endif\n#if defined(POINTSIZE) && !defined(WEBGPU)\ngl_PointSize=pointSize;\n#endif\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    Ts.d.ShadersStore[Us] || (Ts.d.ShadersStore[Us] = Hs);
    const as = [ws.d, Ds.d, Ks.e, ls.c, Fs.c, vs.c];
    for (const Os of as) Ts.d.IncludesShadersStore[Os.name] || (Ts.d.IncludesShadersStore[Os.name] = Os.shader);
    const Bs = {
      name: Us,
      shader: Hs
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);