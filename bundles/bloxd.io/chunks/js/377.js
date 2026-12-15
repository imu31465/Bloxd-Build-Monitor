export const id = 377;
export const ids = [377];
export const modules = {
  55152: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => nO
    });
    var kO = EO(42085);
    const LO = "clipPlaneVertex",
      zO = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\n#endif\n#ifdef CLIPPLANE5\nfClipDistance5=dot(worldPos,vClipPlane5);\n#endif\n#ifdef CLIPPLANE6\nfClipDistance6=dot(worldPos,vClipPlane6);\n#endif\n";
    kO.e.IncludesShadersStore[LO] || (kO.e.IncludesShadersStore[LO] = zO);
    const nO = {
      name: LO,
      shader: zO
    }
  },
  55109: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => nO
    });
    var kO = EO(42085);
    const LO = "clipPlaneVertexDeclaration",
      zO = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuniform vec4 vClipPlane4;varying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nuniform vec4 vClipPlane5;varying float fClipDistance5;\n#endif\n#ifdef CLIPPLANE6\nuniform vec4 vClipPlane6;varying float fClipDistance6;\n#endif\n";
    kO.e.IncludesShadersStore[LO] || (kO.e.IncludesShadersStore[LO] = zO);
    const nO = {
      name: LO,
      shader: zO
    }
  },
  55154: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => nO
    });
    var kO = EO(42085);
    const LO = "fogVertex",
      zO = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
    kO.e.IncludesShadersStore[LO] || (kO.e.IncludesShadersStore[LO] = zO);
    const nO = {
      name: LO,
      shader: zO
    }
  },
  55118: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => nO
    });
    var kO = EO(42085);
    const LO = "fogVertexDeclaration",
      zO = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
    kO.e.IncludesShadersStore[LO] || (kO.e.IncludesShadersStore[LO] = zO);
    const nO = {
      name: LO,
      shader: zO
    }
  },
  55122: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => nO
    });
    var kO = EO(42085);
    const LO = "logDepthDeclaration",
      zO = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
    kO.e.IncludesShadersStore[LO] || (kO.e.IncludesShadersStore[LO] = zO);
    const nO = {
      name: LO,
      shader: zO
    }
  },
  55160: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => nO
    });
    var kO = EO(42085);
    const LO = "logDepthVertex",
      zO = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
    kO.e.IncludesShadersStore[LO] || (kO.e.IncludesShadersStore[LO] = zO);
    const nO = {
      name: LO,
      shader: zO
    }
  },
  67667: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      skyVertexShader: () => tO
    });
    var kO = EO(42085),
      LO = EO(55122),
      zO = EO(55109),
      nO = EO(55118),
      dO = EO(55152),
      BO = EO(55160),
      HO = EO(55154);
    const QO = "skyVertexShader",
      hO = "precision highp float;attribute vec3 position;\n#ifdef VERTEXCOLOR\nattribute vec4 color;\n#endif\nuniform mat4 world;uniform mat4 view;uniform mat4 viewProjection;\n#ifdef POINTSIZE\nuniform float pointSize;\n#endif\nvarying vec3 vPositionW;\n#ifdef VERTEXCOLOR\nvarying vec4 vColor;\n#endif\n#include<logDepthDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\ngl_Position=viewProjection*world*vec4(position,1.0);vec4 worldPos=world*vec4(position,1.0);vPositionW=vec3(worldPos);\n#include<clipPlaneVertex>\n#include<logDepthVertex>\n#include<fogVertex>\n#ifdef VERTEXCOLOR\nvColor=color;\n#endif\n#if defined(POINTSIZE) && !defined(WEBGPU)\ngl_PointSize=pointSize;\n#endif\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    kO.e.ShadersStore[QO] || (kO.e.ShadersStore[QO] = hO);
    const VO = [LO.d, zO.b, nO.c, dO.c, BO.e, HO.c];
    for (const gO of VO) kO.e.IncludesShadersStore[gO.name] || (kO.e.IncludesShadersStore[gO.name] = gO.shader);
    const tO = {
      name: QO,
      shader: hO
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);