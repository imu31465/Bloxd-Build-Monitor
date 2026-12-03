export const id = 683;
export const ids = [683];
export const modules = {
  56923: (II, RI, sI) => {
    sI.d(RI, {
      d: () => eI
    });
    var WI = sI(43483);
    const QI = "clipPlaneVertex",
      TI = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\n#endif\n#ifdef CLIPPLANE5\nfClipDistance5=dot(worldPos,vClipPlane5);\n#endif\n#ifdef CLIPPLANE6\nfClipDistance6=dot(worldPos,vClipPlane6);\n#endif\n";
    WI.d.IncludesShadersStore[QI] || (WI.d.IncludesShadersStore[QI] = TI);
    const eI = {
      name: QI,
      shader: TI
    }
  },
  56828: (II, RI, sI) => {
    sI.d(RI, {
      b: () => eI
    });
    var WI = sI(43483);
    const QI = "clipPlaneVertexDeclaration",
      TI = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuniform vec4 vClipPlane4;varying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nuniform vec4 vClipPlane5;varying float fClipDistance5;\n#endif\n#ifdef CLIPPLANE6\nuniform vec4 vClipPlane6;varying float fClipDistance6;\n#endif\n";
    WI.d.IncludesShadersStore[QI] || (WI.d.IncludesShadersStore[QI] = TI);
    const eI = {
      name: QI,
      shader: TI
    }
  },
  56931: (II, RI, sI) => {
    sI.d(RI, {
      e: () => eI
    });
    var WI = sI(43483);
    const QI = "fogVertex",
      TI = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
    WI.d.IncludesShadersStore[QI] || (WI.d.IncludesShadersStore[QI] = TI);
    const eI = {
      name: QI,
      shader: TI
    }
  },
  56835: (II, RI, sI) => {
    sI.d(RI, {
      c: () => eI
    });
    var WI = sI(43483);
    const QI = "fogVertexDeclaration",
      TI = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
    WI.d.IncludesShadersStore[QI] || (WI.d.IncludesShadersStore[QI] = TI);
    const eI = {
      name: QI,
      shader: TI
    }
  },
  56868: (II, RI, sI) => {
    sI.d(RI, {
      c: () => eI
    });
    var WI = sI(43483);
    const QI = "logDepthDeclaration",
      TI = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
    WI.d.IncludesShadersStore[QI] || (WI.d.IncludesShadersStore[QI] = TI);
    const eI = {
      name: QI,
      shader: TI
    }
  },
  56948: (II, RI, sI) => {
    sI.d(RI, {
      c: () => eI
    });
    var WI = sI(43483);
    const QI = "logDepthVertex",
      TI = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
    WI.d.IncludesShadersStore[QI] || (WI.d.IncludesShadersStore[QI] = TI);
    const eI = {
      name: QI,
      shader: TI
    }
  },
  67146: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      skyVertexShader: () => zI
    });
    var WI = sI(43483),
      QI = sI(56868),
      TI = sI(56828),
      eI = sI(56835),
      gI = sI(56923),
      MI = sI(56948),
      OI = sI(56931);
    const lI = "skyVertexShader",
      AI = "precision highp float;attribute vec3 position;\n#ifdef VERTEXCOLOR\nattribute vec4 color;\n#endif\nuniform mat4 world;uniform mat4 view;uniform mat4 viewProjection;\n#ifdef POINTSIZE\nuniform float pointSize;\n#endif\nvarying vec3 vPositionW;\n#ifdef VERTEXCOLOR\nvarying vec4 vColor;\n#endif\n#include<logDepthDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\ngl_Position=viewProjection*world*vec4(position,1.0);vec4 worldPos=world*vec4(position,1.0);vPositionW=vec3(worldPos);\n#include<clipPlaneVertex>\n#include<logDepthVertex>\n#include<fogVertex>\n#ifdef VERTEXCOLOR\nvColor=color;\n#endif\n#if defined(POINTSIZE) && !defined(WEBGPU)\ngl_PointSize=pointSize;\n#endif\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    WI.d.ShadersStore[lI] || (WI.d.ShadersStore[lI] = AI);
    const cI = [QI.c, TI.b, eI.c, gI.d, MI.c, OI.e];
    for (const JI of cI) WI.d.IncludesShadersStore[JI.name] || (WI.d.IncludesShadersStore[JI.name] = JI.shader);
    const zI = {
      name: lI,
      shader: AI
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);