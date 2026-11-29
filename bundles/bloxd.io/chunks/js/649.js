export const id = 649;
export const ids = [649];
export const modules = {
  54451: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => AX
    });
    var fX = CX(41826);
    const aX = "clipPlaneVertex",
      nX = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\n#endif\n#ifdef CLIPPLANE5\nfClipDistance5=dot(worldPos,vClipPlane5);\n#endif\n#ifdef CLIPPLANE6\nfClipDistance6=dot(worldPos,vClipPlane6);\n#endif\n";
    fX.d.IncludesShadersStore[aX] || (fX.d.IncludesShadersStore[aX] = nX);
    const AX = {
      name: aX,
      shader: nX
    }
  },
  54358: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => AX
    });
    var fX = CX(41826);
    const aX = "clipPlaneVertexDeclaration",
      nX = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuniform vec4 vClipPlane4;varying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nuniform vec4 vClipPlane5;varying float fClipDistance5;\n#endif\n#ifdef CLIPPLANE6\nuniform vec4 vClipPlane6;varying float fClipDistance6;\n#endif\n";
    fX.d.IncludesShadersStore[aX] || (fX.d.IncludesShadersStore[aX] = nX);
    const AX = {
      name: aX,
      shader: nX
    }
  },
  54455: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => AX
    });
    var fX = CX(41826);
    const aX = "fogVertex",
      nX = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
    fX.d.IncludesShadersStore[aX] || (fX.d.IncludesShadersStore[aX] = nX);
    const AX = {
      name: aX,
      shader: nX
    }
  },
  54367: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => AX
    });
    var fX = CX(41826);
    const aX = "fogVertexDeclaration",
      nX = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
    fX.d.IncludesShadersStore[aX] || (fX.d.IncludesShadersStore[aX] = nX);
    const AX = {
      name: aX,
      shader: nX
    }
  },
  54398: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => AX
    });
    var fX = CX(41826);
    const aX = "logDepthDeclaration",
      nX = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
    fX.d.IncludesShadersStore[aX] || (fX.d.IncludesShadersStore[aX] = nX);
    const AX = {
      name: aX,
      shader: nX
    }
  },
  54475: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => AX
    });
    var fX = CX(41826);
    const aX = "logDepthVertex",
      nX = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
    fX.d.IncludesShadersStore[aX] || (fX.d.IncludesShadersStore[aX] = nX);
    const AX = {
      name: aX,
      shader: nX
    }
  },
  64831: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      skyVertexShader: () => PX
    });
    var fX = CX(41826),
      aX = CX(54398),
      nX = CX(54358),
      AX = CX(54367),
      oX = CX(54451),
      iX = CX(54475),
      LX = CX(54455);
    const cX = "skyVertexShader",
      dX = "precision highp float;attribute vec3 position;\n#ifdef VERTEXCOLOR\nattribute vec4 color;\n#endif\nuniform mat4 world;uniform mat4 view;uniform mat4 viewProjection;\n#ifdef POINTSIZE\nuniform float pointSize;\n#endif\nvarying vec3 vPositionW;\n#ifdef VERTEXCOLOR\nvarying vec4 vColor;\n#endif\n#include<logDepthDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\ngl_Position=viewProjection*world*vec4(position,1.0);vec4 worldPos=world*vec4(position,1.0);vPositionW=vec3(worldPos);\n#include<clipPlaneVertex>\n#include<logDepthVertex>\n#include<fogVertex>\n#ifdef VERTEXCOLOR\nvColor=color;\n#endif\n#if defined(POINTSIZE) && !defined(WEBGPU)\ngl_PointSize=pointSize;\n#endif\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    fX.d.ShadersStore[cX] || (fX.d.ShadersStore[cX] = dX);
    const hX = [aX.e, nX.d, AX.c, oX.b, iX.b, LX.d];
    for (const GX of hX) fX.d.IncludesShadersStore[GX.name] || (fX.d.IncludesShadersStore[GX.name] = GX.shader);
    const PX = {
      name: cX,
      shader: dX
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);