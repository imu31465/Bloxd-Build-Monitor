export const id = 393;
export const ids = [393];
export const modules = {
  56435: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => pU
    });
    var nU = eU(43404);
    const FU = "clipPlaneVertex",
      OU = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\n#endif\n#ifdef CLIPPLANE5\nfClipDistance5=dot(worldPos,vClipPlane5);\n#endif\n#ifdef CLIPPLANE6\nfClipDistance6=dot(worldPos,vClipPlane6);\n#endif\n";
    nU.e.IncludesShadersStore[FU] || (nU.e.IncludesShadersStore[FU] = OU);
    const pU = {
      name: FU,
      shader: OU
    }
  },
  56404: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => pU
    });
    var nU = eU(43404);
    const FU = "clipPlaneVertexDeclaration",
      OU = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuniform vec4 vClipPlane4;varying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nuniform vec4 vClipPlane5;varying float fClipDistance5;\n#endif\n#ifdef CLIPPLANE6\nuniform vec4 vClipPlane6;varying float fClipDistance6;\n#endif\n";
    nU.e.IncludesShadersStore[FU] || (nU.e.IncludesShadersStore[FU] = OU);
    const pU = {
      name: FU,
      shader: OU
    }
  },
  56438: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => pU
    });
    var nU = eU(43404);
    const FU = "fogVertex",
      OU = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
    nU.e.IncludesShadersStore[FU] || (nU.e.IncludesShadersStore[FU] = OU);
    const pU = {
      name: FU,
      shader: OU
    }
  },
  56408: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => pU
    });
    var nU = eU(43404);
    const FU = "fogVertexDeclaration",
      OU = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
    nU.e.IncludesShadersStore[FU] || (nU.e.IncludesShadersStore[FU] = OU);
    const pU = {
      name: FU,
      shader: OU
    }
  },
  56414: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => pU
    });
    var nU = eU(43404);
    const FU = "logDepthDeclaration",
      OU = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
    nU.e.IncludesShadersStore[FU] || (nU.e.IncludesShadersStore[FU] = OU);
    const pU = {
      name: FU,
      shader: OU
    }
  },
  56446: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => pU
    });
    var nU = eU(43404);
    const FU = "logDepthVertex",
      OU = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
    nU.e.IncludesShadersStore[FU] || (nU.e.IncludesShadersStore[FU] = OU);
    const pU = {
      name: FU,
      shader: OU
    }
  },
  69068: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      skyVertexShader: () => lU
    });
    var nU = eU(43404),
      FU = eU(56414),
      OU = eU(56404),
      pU = eU(56408),
      KU = eU(56435),
      TU = eU(56446),
      wU = eU(56438);
    const qU = "skyVertexShader",
      uU = "precision highp float;attribute vec3 position;\n#ifdef VERTEXCOLOR\nattribute vec4 color;\n#endif\nuniform mat4 world;uniform mat4 view;uniform mat4 viewProjection;\n#ifdef POINTSIZE\nuniform float pointSize;\n#endif\nvarying vec3 vPositionW;\n#ifdef VERTEXCOLOR\nvarying vec4 vColor;\n#endif\n#include<logDepthDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\ngl_Position=viewProjection*world*vec4(position,1.0);vec4 worldPos=world*vec4(position,1.0);vPositionW=vec3(worldPos);\n#include<clipPlaneVertex>\n#include<logDepthVertex>\n#include<fogVertex>\n#ifdef VERTEXCOLOR\nvColor=color;\n#endif\n#if defined(POINTSIZE) && !defined(WEBGPU)\ngl_PointSize=pointSize;\n#endif\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    nU.e.ShadersStore[qU] || (nU.e.ShadersStore[qU] = uU);
    const AU = [FU.b, OU.b, pU.e, KU.d, TU.b, wU.d];
    for (const JU of AU) nU.e.IncludesShadersStore[JU.name] || (nU.e.IncludesShadersStore[JU.name] = JU.shader);
    const lU = {
      name: qU,
      shader: uU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);