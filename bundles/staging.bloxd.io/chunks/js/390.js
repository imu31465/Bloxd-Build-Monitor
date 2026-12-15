export const id = 390;
export const ids = [390];
export const modules = {
  56170: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => xD
    });
    var kD = FD(43135);
    const sD = "clipPlaneVertex",
      UD = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\n#endif\n#ifdef CLIPPLANE5\nfClipDistance5=dot(worldPos,vClipPlane5);\n#endif\n#ifdef CLIPPLANE6\nfClipDistance6=dot(worldPos,vClipPlane6);\n#endif\n";
    kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
    const xD = {
      name: sD,
      shader: UD
    }
  },
  56126: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => xD
    });
    var kD = FD(43135);
    const sD = "clipPlaneVertexDeclaration",
      UD = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuniform vec4 vClipPlane4;varying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nuniform vec4 vClipPlane5;varying float fClipDistance5;\n#endif\n#ifdef CLIPPLANE6\nuniform vec4 vClipPlane6;varying float fClipDistance6;\n#endif\n";
    kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
    const xD = {
      name: sD,
      shader: UD
    }
  },
  56175: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => xD
    });
    var kD = FD(43135);
    const sD = "fogVertex",
      UD = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
    kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
    const xD = {
      name: sD,
      shader: UD
    }
  },
  56131: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => xD
    });
    var kD = FD(43135);
    const sD = "fogVertexDeclaration",
      UD = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
    kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
    const xD = {
      name: sD,
      shader: UD
    }
  },
  56139: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => xD
    });
    var kD = FD(43135);
    const sD = "logDepthDeclaration",
      UD = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
    kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
    const xD = {
      name: sD,
      shader: UD
    }
  },
  56189: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => xD
    });
    var kD = FD(43135);
    const sD = "logDepthVertex",
      UD = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
    kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
    const xD = {
      name: sD,
      shader: UD
    }
  },
  68833: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      skyVertexShader: () => eD
    });
    var kD = FD(43135),
      sD = FD(56139),
      UD = FD(56126),
      xD = FD(56131),
      dD = FD(56170),
      uD = FD(56189),
      pD = FD(56175);
    const zD = "skyVertexShader",
      jD = "precision highp float;attribute vec3 position;\n#ifdef VERTEXCOLOR\nattribute vec4 color;\n#endif\nuniform mat4 world;uniform mat4 view;uniform mat4 viewProjection;\n#ifdef POINTSIZE\nuniform float pointSize;\n#endif\nvarying vec3 vPositionW;\n#ifdef VERTEXCOLOR\nvarying vec4 vColor;\n#endif\n#include<logDepthDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\ngl_Position=viewProjection*world*vec4(position,1.0);vec4 worldPos=world*vec4(position,1.0);vPositionW=vec3(worldPos);\n#include<clipPlaneVertex>\n#include<logDepthVertex>\n#include<fogVertex>\n#ifdef VERTEXCOLOR\nvColor=color;\n#endif\n#if defined(POINTSIZE) && !defined(WEBGPU)\ngl_PointSize=pointSize;\n#endif\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    kD.b.ShadersStore[zD] || (kD.b.ShadersStore[zD] = jD);
    const tD = [sD.c, UD.b, xD.e, dD.e, uD.d, pD.c];
    for (const yD of tD) kD.b.IncludesShadersStore[yD.name] || (kD.b.IncludesShadersStore[yD.name] = yD.shader);
    const eD = {
      name: zD,
      shader: jD
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);