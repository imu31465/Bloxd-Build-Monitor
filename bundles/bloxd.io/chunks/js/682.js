export const id = 682;
export const ids = [682];
export const modules = {
  56880: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => uF
    });
    var KF = IF(43316);
    const sF = "clipPlaneVertex",
      AF = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\n#endif\n#ifdef CLIPPLANE5\nfClipDistance5=dot(worldPos,vClipPlane5);\n#endif\n#ifdef CLIPPLANE6\nfClipDistance6=dot(worldPos,vClipPlane6);\n#endif\n";
    KF.e.IncludesShadersStore[sF] || (KF.e.IncludesShadersStore[sF] = AF);
    const uF = {
      name: sF,
      shader: AF
    }
  },
  56780: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => uF
    });
    var KF = IF(43316);
    const sF = "clipPlaneVertexDeclaration",
      AF = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuniform vec4 vClipPlane4;varying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nuniform vec4 vClipPlane5;varying float fClipDistance5;\n#endif\n#ifdef CLIPPLANE6\nuniform vec4 vClipPlane6;varying float fClipDistance6;\n#endif\n";
    KF.e.IncludesShadersStore[sF] || (KF.e.IncludesShadersStore[sF] = AF);
    const uF = {
      name: sF,
      shader: AF
    }
  },
  56889: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => uF
    });
    var KF = IF(43316);
    const sF = "fogVertex",
      AF = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
    KF.e.IncludesShadersStore[sF] || (KF.e.IncludesShadersStore[sF] = AF);
    const uF = {
      name: sF,
      shader: AF
    }
  },
  56783: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => uF
    });
    var KF = IF(43316);
    const sF = "fogVertexDeclaration",
      AF = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
    KF.e.IncludesShadersStore[sF] || (KF.e.IncludesShadersStore[sF] = AF);
    const uF = {
      name: sF,
      shader: AF
    }
  },
  56812: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => uF
    });
    var KF = IF(43316);
    const sF = "logDepthDeclaration",
      AF = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
    KF.e.IncludesShadersStore[sF] || (KF.e.IncludesShadersStore[sF] = AF);
    const uF = {
      name: sF,
      shader: AF
    }
  },
  56902: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => uF
    });
    var KF = IF(43316);
    const sF = "logDepthVertex",
      AF = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
    KF.e.IncludesShadersStore[sF] || (KF.e.IncludesShadersStore[sF] = AF);
    const uF = {
      name: sF,
      shader: AF
    }
  },
  67112: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      skyVertexShader: () => QF
    });
    var KF = IF(43316),
      sF = IF(56812),
      AF = IF(56780),
      uF = IF(56783),
      iF = IF(56880),
      bF = IF(56902),
      oF = IF(56889);
    const rF = "skyVertexShader",
      GF = "precision highp float;attribute vec3 position;\n#ifdef VERTEXCOLOR\nattribute vec4 color;\n#endif\nuniform mat4 world;uniform mat4 view;uniform mat4 viewProjection;\n#ifdef POINTSIZE\nuniform float pointSize;\n#endif\nvarying vec3 vPositionW;\n#ifdef VERTEXCOLOR\nvarying vec4 vColor;\n#endif\n#include<logDepthDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\ngl_Position=viewProjection*world*vec4(position,1.0);vec4 worldPos=world*vec4(position,1.0);vPositionW=vec3(worldPos);\n#include<clipPlaneVertex>\n#include<logDepthVertex>\n#include<fogVertex>\n#ifdef VERTEXCOLOR\nvColor=color;\n#endif\n#if defined(POINTSIZE) && !defined(WEBGPU)\ngl_PointSize=pointSize;\n#endif\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    KF.e.ShadersStore[rF] || (KF.e.ShadersStore[rF] = GF);
    const kF = [sF.c, AF.c, uF.d, iF.e, bF.d, oF.e];
    for (const YF of kF) KF.e.IncludesShadersStore[YF.name] || (KF.e.IncludesShadersStore[YF.name] = YF.shader);
    const QF = {
      name: rF,
      shader: GF
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);