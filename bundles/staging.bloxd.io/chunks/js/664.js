export const id = 664;
export const ids = [664];
export const modules = {
  55299: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Cr
    });
    var pr = tr(42634);
    const sr = "clipPlaneVertex",
      Kr = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\n#endif\n#ifdef CLIPPLANE5\nfClipDistance5=dot(worldPos,vClipPlane5);\n#endif\n#ifdef CLIPPLANE6\nfClipDistance6=dot(worldPos,vClipPlane6);\n#endif\n";
    pr.b.IncludesShadersStore[sr] || (pr.b.IncludesShadersStore[sr] = Kr);
    const Cr = {
      name: sr,
      shader: Kr
    }
  },
  55213: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Cr
    });
    var pr = tr(42634);
    const sr = "clipPlaneVertexDeclaration",
      Kr = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuniform vec4 vClipPlane4;varying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nuniform vec4 vClipPlane5;varying float fClipDistance5;\n#endif\n#ifdef CLIPPLANE6\nuniform vec4 vClipPlane6;varying float fClipDistance6;\n#endif\n";
    pr.b.IncludesShadersStore[sr] || (pr.b.IncludesShadersStore[sr] = Kr);
    const Cr = {
      name: sr,
      shader: Kr
    }
  },
  55307: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Cr
    });
    var pr = tr(42634);
    const sr = "fogVertex",
      Kr = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
    pr.b.IncludesShadersStore[sr] || (pr.b.IncludesShadersStore[sr] = Kr);
    const Cr = {
      name: sr,
      shader: Kr
    }
  },
  55217: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Cr
    });
    var pr = tr(42634);
    const sr = "fogVertexDeclaration",
      Kr = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
    pr.b.IncludesShadersStore[sr] || (pr.b.IncludesShadersStore[sr] = Kr);
    const Cr = {
      name: sr,
      shader: Kr
    }
  },
  55242: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Cr
    });
    var pr = tr(42634);
    const sr = "logDepthDeclaration",
      Kr = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
    pr.b.IncludesShadersStore[sr] || (pr.b.IncludesShadersStore[sr] = Kr);
    const Cr = {
      name: sr,
      shader: Kr
    }
  },
  55329: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Cr
    });
    var pr = tr(42634);
    const sr = "logDepthVertex",
      Kr = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
    pr.b.IncludesShadersStore[sr] || (pr.b.IncludesShadersStore[sr] = Kr);
    const Cr = {
      name: sr,
      shader: Kr
    }
  },
  65569: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      skyVertexShader: () => qr
    });
    var pr = tr(42634),
      sr = tr(55242),
      Kr = tr(55213),
      Cr = tr(55217),
      br = tr(55299),
      kr = tr(55329),
      Sr = tr(55307);
    const Rr = "skyVertexShader",
      Nr = "precision highp float;attribute vec3 position;\n#ifdef VERTEXCOLOR\nattribute vec4 color;\n#endif\nuniform mat4 world;uniform mat4 view;uniform mat4 viewProjection;\n#ifdef POINTSIZE\nuniform float pointSize;\n#endif\nvarying vec3 vPositionW;\n#ifdef VERTEXCOLOR\nvarying vec4 vColor;\n#endif\n#include<logDepthDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\ngl_Position=viewProjection*world*vec4(position,1.0);vec4 worldPos=world*vec4(position,1.0);vPositionW=vec3(worldPos);\n#include<clipPlaneVertex>\n#include<logDepthVertex>\n#include<fogVertex>\n#ifdef VERTEXCOLOR\nvColor=color;\n#endif\n#if defined(POINTSIZE) && !defined(WEBGPU)\ngl_PointSize=pointSize;\n#endif\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    pr.b.ShadersStore[Rr] || (pr.b.ShadersStore[Rr] = Nr);
    const yr = [sr.e, Kr.c, Cr.d, br.e, kr.e, Sr.e];
    for (const Br of yr) pr.b.IncludesShadersStore[Br.name] || (pr.b.IncludesShadersStore[Br.name] = Br.shader);
    const qr = {
      name: Rr,
      shader: Nr
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);