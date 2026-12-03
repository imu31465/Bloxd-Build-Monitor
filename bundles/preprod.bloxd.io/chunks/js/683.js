export const id = 683;
export const ids = [683];
export const modules = {
  57094: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => pU
    });
    var tU = FU(43635);
    const aU = "clipPlaneVertex",
      gU = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\n#endif\n#ifdef CLIPPLANE5\nfClipDistance5=dot(worldPos,vClipPlane5);\n#endif\n#ifdef CLIPPLANE6\nfClipDistance6=dot(worldPos,vClipPlane6);\n#endif\n";
    tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
    const pU = {
      name: aU,
      shader: gU
    }
  },
  57005: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => pU
    });
    var tU = FU(43635);
    const aU = "clipPlaneVertexDeclaration",
      gU = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuniform vec4 vClipPlane4;varying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nuniform vec4 vClipPlane5;varying float fClipDistance5;\n#endif\n#ifdef CLIPPLANE6\nuniform vec4 vClipPlane6;varying float fClipDistance6;\n#endif\n";
    tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
    const pU = {
      name: aU,
      shader: gU
    }
  },
  57103: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => pU
    });
    var tU = FU(43635);
    const aU = "fogVertex",
      gU = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
    tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
    const pU = {
      name: aU,
      shader: gU
    }
  },
  57007: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => pU
    });
    var tU = FU(43635);
    const aU = "fogVertexDeclaration",
      gU = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
    tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
    const pU = {
      name: aU,
      shader: gU
    }
  },
  57032: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => pU
    });
    var tU = FU(43635);
    const aU = "logDepthDeclaration",
      gU = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
    tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
    const pU = {
      name: aU,
      shader: gU
    }
  },
  57120: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => pU
    });
    var tU = FU(43635);
    const aU = "logDepthVertex",
      gU = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
    tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
    const pU = {
      name: aU,
      shader: gU
    }
  },
  67383: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      skyVertexShader: () => KU
    });
    var tU = FU(43635),
      aU = FU(57032),
      gU = FU(57005),
      pU = FU(57007),
      nU = FU(57094),
      NU = FU(57120),
      dU = FU(57103);
    const AU = "skyVertexShader",
      oU = "precision highp float;attribute vec3 position;\n#ifdef VERTEXCOLOR\nattribute vec4 color;\n#endif\nuniform mat4 world;uniform mat4 view;uniform mat4 viewProjection;\n#ifdef POINTSIZE\nuniform float pointSize;\n#endif\nvarying vec3 vPositionW;\n#ifdef VERTEXCOLOR\nvarying vec4 vColor;\n#endif\n#include<logDepthDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\ngl_Position=viewProjection*world*vec4(position,1.0);vec4 worldPos=world*vec4(position,1.0);vPositionW=vec3(worldPos);\n#include<clipPlaneVertex>\n#include<logDepthVertex>\n#include<fogVertex>\n#ifdef VERTEXCOLOR\nvColor=color;\n#endif\n#if defined(POINTSIZE) && !defined(WEBGPU)\ngl_PointSize=pointSize;\n#endif\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    tU.b.ShadersStore[AU] || (tU.b.ShadersStore[AU] = oU);
    const WU = [aU.e, gU.b, pU.e, nU.d, NU.d, dU.c];
    for (const xU of WU) tU.b.IncludesShadersStore[xU.name] || (tU.b.IncludesShadersStore[xU.name] = xU.shader);
    const KU = {
      name: AU,
      shader: oU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);