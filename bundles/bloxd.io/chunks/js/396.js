export const id = 396;
export const ids = [396];
export const modules = {
  56013: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => wk
    });
    var rk = jk(43187);
    const Yk = "clipPlaneVertex",
      Qk = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\n#endif\n#ifdef CLIPPLANE5\nfClipDistance5=dot(worldPos,vClipPlane5);\n#endif\n#ifdef CLIPPLANE6\nfClipDistance6=dot(worldPos,vClipPlane6);\n#endif\n";
    rk.e.IncludesShadersStore[Yk] || (rk.e.IncludesShadersStore[Yk] = Qk);
    const wk = {
      name: Yk,
      shader: Qk
    }
  },
  55983: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => wk
    });
    var rk = jk(43187);
    const Yk = "clipPlaneVertexDeclaration",
      Qk = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuniform vec4 vClipPlane4;varying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nuniform vec4 vClipPlane5;varying float fClipDistance5;\n#endif\n#ifdef CLIPPLANE6\nuniform vec4 vClipPlane6;varying float fClipDistance6;\n#endif\n";
    rk.e.IncludesShadersStore[Yk] || (rk.e.IncludesShadersStore[Yk] = Qk);
    const wk = {
      name: Yk,
      shader: Qk
    }
  },
  56015: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => wk
    });
    var rk = jk(43187);
    const Yk = "fogVertex",
      Qk = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
    rk.e.IncludesShadersStore[Yk] || (rk.e.IncludesShadersStore[Yk] = Qk);
    const wk = {
      name: Yk,
      shader: Qk
    }
  },
  55988: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => wk
    });
    var rk = jk(43187);
    const Yk = "fogVertexDeclaration",
      Qk = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
    rk.e.IncludesShadersStore[Yk] || (rk.e.IncludesShadersStore[Yk] = Qk);
    const wk = {
      name: Yk,
      shader: Qk
    }
  },
  55990: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => wk
    });
    var rk = jk(43187);
    const Yk = "logDepthDeclaration",
      Qk = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
    rk.e.IncludesShadersStore[Yk] || (rk.e.IncludesShadersStore[Yk] = Qk);
    const wk = {
      name: Yk,
      shader: Qk
    }
  },
  56026: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => wk
    });
    var rk = jk(43187);
    const Yk = "logDepthVertex",
      Qk = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
    rk.e.IncludesShadersStore[Yk] || (rk.e.IncludesShadersStore[Yk] = Qk);
    const wk = {
      name: Yk,
      shader: Qk
    }
  },
  68680: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      skyVertexShader: () => Ek
    });
    var rk = jk(43187),
      Yk = jk(55990),
      Qk = jk(55983),
      wk = jk(55988),
      Tk = jk(56013),
      ck = jk(56026),
      yk = jk(56015);
    const Uk = "skyVertexShader",
      Ak = "precision highp float;attribute vec3 position;\n#ifdef VERTEXCOLOR\nattribute vec4 color;\n#endif\nuniform mat4 world;uniform mat4 view;uniform mat4 viewProjection;\n#ifdef POINTSIZE\nuniform float pointSize;\n#endif\nvarying vec3 vPositionW;\n#ifdef VERTEXCOLOR\nvarying vec4 vColor;\n#endif\n#include<logDepthDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\ngl_Position=viewProjection*world*vec4(position,1.0);vec4 worldPos=world*vec4(position,1.0);vPositionW=vec3(worldPos);\n#include<clipPlaneVertex>\n#include<logDepthVertex>\n#include<fogVertex>\n#ifdef VERTEXCOLOR\nvColor=color;\n#endif\n#if defined(POINTSIZE) && !defined(WEBGPU)\ngl_PointSize=pointSize;\n#endif\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    rk.e.ShadersStore[Uk] || (rk.e.ShadersStore[Uk] = Ak);
    const Ck = [Yk.b, Qk.e, wk.e, Tk.d, ck.d, yk.c];
    for (const Gk of Ck) rk.e.IncludesShadersStore[Gk.name] || (rk.e.IncludesShadersStore[Gk.name] = Gk.shader);
    const Ek = {
      name: Uk,
      shader: Ak
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);