export const id = 377;
export const ids = [377];
export const modules = {
  55301: (pp, op, gp) => {
    gp.d(op, {
      d: () => Op
    });
    var Zp = gp(42170);
    const Tp = "clipPlaneVertex",
      zp = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\n#endif\n#ifdef CLIPPLANE5\nfClipDistance5=dot(worldPos,vClipPlane5);\n#endif\n#ifdef CLIPPLANE6\nfClipDistance6=dot(worldPos,vClipPlane6);\n#endif\n";
    Zp.d.IncludesShadersStore[Tp] || (Zp.d.IncludesShadersStore[Tp] = zp);
    const Op = {
      name: Tp,
      shader: zp
    }
  },
  55260: (pp, op, gp) => {
    gp.d(op, {
      b: () => Op
    });
    var Zp = gp(42170);
    const Tp = "clipPlaneVertexDeclaration",
      zp = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuniform vec4 vClipPlane4;varying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nuniform vec4 vClipPlane5;varying float fClipDistance5;\n#endif\n#ifdef CLIPPLANE6\nuniform vec4 vClipPlane6;varying float fClipDistance6;\n#endif\n";
    Zp.d.IncludesShadersStore[Tp] || (Zp.d.IncludesShadersStore[Tp] = zp);
    const Op = {
      name: Tp,
      shader: zp
    }
  },
  55304: (pp, op, gp) => {
    gp.d(op, {
      b: () => Op
    });
    var Zp = gp(42170);
    const Tp = "fogVertex",
      zp = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
    Zp.d.IncludesShadersStore[Tp] || (Zp.d.IncludesShadersStore[Tp] = zp);
    const Op = {
      name: Tp,
      shader: zp
    }
  },
  55263: (pp, op, gp) => {
    gp.d(op, {
      e: () => Op
    });
    var Zp = gp(42170);
    const Tp = "fogVertexDeclaration",
      zp = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
    Zp.d.IncludesShadersStore[Tp] || (Zp.d.IncludesShadersStore[Tp] = zp);
    const Op = {
      name: Tp,
      shader: zp
    }
  },
  55272: (pp, op, gp) => {
    gp.d(op, {
      b: () => Op
    });
    var Zp = gp(42170);
    const Tp = "logDepthDeclaration",
      zp = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
    Zp.d.IncludesShadersStore[Tp] || (Zp.d.IncludesShadersStore[Tp] = zp);
    const Op = {
      name: Tp,
      shader: zp
    }
  },
  55317: (pp, op, gp) => {
    gp.d(op, {
      b: () => Op
    });
    var Zp = gp(42170);
    const Tp = "logDepthVertex",
      zp = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
    Zp.d.IncludesShadersStore[Tp] || (Zp.d.IncludesShadersStore[Tp] = zp);
    const Op = {
      name: Tp,
      shader: zp
    }
  },
  67808: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      skyVertexShader: () => jp
    });
    var Zp = gp(42170),
      Tp = gp(55272),
      zp = gp(55260),
      Op = gp(55263),
      Dp = gp(55301),
      ap = gp(55317),
      Bp = gp(55304);
    const Ip = "skyVertexShader",
      lp = "precision highp float;attribute vec3 position;\n#ifdef VERTEXCOLOR\nattribute vec4 color;\n#endif\nuniform mat4 world;uniform mat4 view;uniform mat4 viewProjection;\n#ifdef POINTSIZE\nuniform float pointSize;\n#endif\nvarying vec3 vPositionW;\n#ifdef VERTEXCOLOR\nvarying vec4 vColor;\n#endif\n#include<logDepthDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\ngl_Position=viewProjection*world*vec4(position,1.0);vec4 worldPos=world*vec4(position,1.0);vPositionW=vec3(worldPos);\n#include<clipPlaneVertex>\n#include<logDepthVertex>\n#include<fogVertex>\n#ifdef VERTEXCOLOR\nvColor=color;\n#endif\n#if defined(POINTSIZE) && !defined(WEBGPU)\ngl_PointSize=pointSize;\n#endif\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    Zp.d.ShadersStore[Ip] || (Zp.d.ShadersStore[Ip] = lp);
    const bp = [Tp.b, zp.b, Op.e, Dp.d, ap.b, Bp.b];
    for (const qp of bp) Zp.d.IncludesShadersStore[qp.name] || (Zp.d.IncludesShadersStore[qp.name] = qp.shader);
    const jp = {
      name: Ip,
      shader: lp
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);