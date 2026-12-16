export const id = 396;
export const ids = [396];
export const modules = {
  56865: (II, JI, iI) => {
    iI.d(JI, {
      b: () => EI
    });
    var pI = iI(43466);
    const rI = "clipPlaneVertex",
      mI = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\n#endif\n#ifdef CLIPPLANE5\nfClipDistance5=dot(worldPos,vClipPlane5);\n#endif\n#ifdef CLIPPLANE6\nfClipDistance6=dot(worldPos,vClipPlane6);\n#endif\n";
    pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
    const EI = {
      name: rI,
      shader: mI
    }
  },
  56822: (II, JI, iI) => {
    iI.d(JI, {
      d: () => EI
    });
    var pI = iI(43466);
    const rI = "clipPlaneVertexDeclaration",
      mI = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuniform vec4 vClipPlane4;varying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nuniform vec4 vClipPlane5;varying float fClipDistance5;\n#endif\n#ifdef CLIPPLANE6\nuniform vec4 vClipPlane6;varying float fClipDistance6;\n#endif\n";
    pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
    const EI = {
      name: rI,
      shader: mI
    }
  },
  56874: (II, JI, iI) => {
    iI.d(JI, {
      e: () => EI
    });
    var pI = iI(43466);
    const rI = "fogVertex",
      mI = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
    pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
    const EI = {
      name: rI,
      shader: mI
    }
  },
  56831: (II, JI, iI) => {
    iI.d(JI, {
      d: () => EI
    });
    var pI = iI(43466);
    const rI = "fogVertexDeclaration",
      mI = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
    pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
    const EI = {
      name: rI,
      shader: mI
    }
  },
  56838: (II, JI, iI) => {
    iI.d(JI, {
      d: () => EI
    });
    var pI = iI(43466);
    const rI = "logDepthDeclaration",
      mI = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
    pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
    const EI = {
      name: rI,
      shader: mI
    }
  },
  56888: (II, JI, iI) => {
    iI.d(JI, {
      e: () => EI
    });
    var pI = iI(43466);
    const rI = "logDepthVertex",
      mI = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
    pI.b.IncludesShadersStore[rI] || (pI.b.IncludesShadersStore[rI] = mI);
    const EI = {
      name: rI,
      shader: mI
    }
  },
  69251: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      skyVertexShader: () => eI
    });
    var pI = iI(43466),
      rI = iI(56838),
      mI = iI(56822),
      EI = iI(56831),
      gI = iI(56865),
      wI = iI(56888),
      MI = iI(56874);
    const uI = "skyVertexShader",
      xI = "precision highp float;attribute vec3 position;\n#ifdef VERTEXCOLOR\nattribute vec4 color;\n#endif\nuniform mat4 world;uniform mat4 view;uniform mat4 viewProjection;\n#ifdef POINTSIZE\nuniform float pointSize;\n#endif\nvarying vec3 vPositionW;\n#ifdef VERTEXCOLOR\nvarying vec4 vColor;\n#endif\n#include<logDepthDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\ngl_Position=viewProjection*world*vec4(position,1.0);vec4 worldPos=world*vec4(position,1.0);vPositionW=vec3(worldPos);\n#include<clipPlaneVertex>\n#include<logDepthVertex>\n#include<fogVertex>\n#ifdef VERTEXCOLOR\nvColor=color;\n#endif\n#if defined(POINTSIZE) && !defined(WEBGPU)\ngl_PointSize=pointSize;\n#endif\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    pI.b.ShadersStore[uI] || (pI.b.ShadersStore[uI] = xI);
    const kI = [rI.d, mI.d, EI.d, gI.b, wI.e, MI.e];
    for (const PI of kI) pI.b.IncludesShadersStore[PI.name] || (pI.b.IncludesShadersStore[PI.name] = PI.shader);
    const eI = {
      name: uI,
      shader: xI
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);