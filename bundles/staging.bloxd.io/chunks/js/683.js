export const id = 683;
export const ids = [683];
export const modules = {
  56918: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Ys
    });
    var fs = xs(43583);
    const Bs = "clipPlaneVertex",
      Gs = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\n#endif\n#ifdef CLIPPLANE5\nfClipDistance5=dot(worldPos,vClipPlane5);\n#endif\n#ifdef CLIPPLANE6\nfClipDistance6=dot(worldPos,vClipPlane6);\n#endif\n";
    fs.d.IncludesShadersStore[Bs] || (fs.d.IncludesShadersStore[Bs] = Gs);
    const Ys = {
      name: Bs,
      shader: Gs
    }
  },
  56836: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Ys
    });
    var fs = xs(43583);
    const Bs = "clipPlaneVertexDeclaration",
      Gs = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuniform vec4 vClipPlane4;varying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nuniform vec4 vClipPlane5;varying float fClipDistance5;\n#endif\n#ifdef CLIPPLANE6\nuniform vec4 vClipPlane6;varying float fClipDistance6;\n#endif\n";
    fs.d.IncludesShadersStore[Bs] || (fs.d.IncludesShadersStore[Bs] = Gs);
    const Ys = {
      name: Bs,
      shader: Gs
    }
  },
  56920: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Ys
    });
    var fs = xs(43583);
    const Bs = "fogVertex",
      Gs = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
    fs.d.IncludesShadersStore[Bs] || (fs.d.IncludesShadersStore[Bs] = Gs);
    const Ys = {
      name: Bs,
      shader: Gs
    }
  },
  56842: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Ys
    });
    var fs = xs(43583);
    const Bs = "fogVertexDeclaration",
      Gs = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
    fs.d.IncludesShadersStore[Bs] || (fs.d.IncludesShadersStore[Bs] = Gs);
    const Ys = {
      name: Bs,
      shader: Gs
    }
  },
  56856: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Ys
    });
    var fs = xs(43583);
    const Bs = "logDepthDeclaration",
      Gs = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
    fs.d.IncludesShadersStore[Bs] || (fs.d.IncludesShadersStore[Bs] = Gs);
    const Ys = {
      name: Bs,
      shader: Gs
    }
  },
  56933: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Ys
    });
    var fs = xs(43583);
    const Bs = "logDepthVertex",
      Gs = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
    fs.d.IncludesShadersStore[Bs] || (fs.d.IncludesShadersStore[Bs] = Gs);
    const Ys = {
      name: Bs,
      shader: Gs
    }
  },
  67244: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      skyVertexShader: () => ws
    });
    var fs = xs(43583),
      Bs = xs(56856),
      Gs = xs(56836),
      Ys = xs(56842),
      Xs = xs(56918),
      rs = xs(56933),
      Es = xs(56920);
    const qs = "skyVertexShader",
      Ns = "precision highp float;attribute vec3 position;\n#ifdef VERTEXCOLOR\nattribute vec4 color;\n#endif\nuniform mat4 world;uniform mat4 view;uniform mat4 viewProjection;\n#ifdef POINTSIZE\nuniform float pointSize;\n#endif\nvarying vec3 vPositionW;\n#ifdef VERTEXCOLOR\nvarying vec4 vColor;\n#endif\n#include<logDepthDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\ngl_Position=viewProjection*world*vec4(position,1.0);vec4 worldPos=world*vec4(position,1.0);vPositionW=vec3(worldPos);\n#include<clipPlaneVertex>\n#include<logDepthVertex>\n#include<fogVertex>\n#ifdef VERTEXCOLOR\nvColor=color;\n#endif\n#if defined(POINTSIZE) && !defined(WEBGPU)\ngl_PointSize=pointSize;\n#endif\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    fs.d.ShadersStore[qs] || (fs.d.ShadersStore[qs] = Ns);
    const Ks = [Bs.b, Gs.e, Ys.d, Xs.b, rs.b, Es.d];
    for (const Ls of Ks) fs.d.IncludesShadersStore[Ls.name] || (fs.d.IncludesShadersStore[Ls.name] = Ls.shader);
    const ws = {
      name: qs,
      shader: Ns
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);