export const id = 377;
export const ids = [377];
export const modules = {
  55469: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => qY
    });
    var lY = bY(42448);
    const HY = "clipPlaneVertex",
      vY = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\n#endif\n#ifdef CLIPPLANE5\nfClipDistance5=dot(worldPos,vClipPlane5);\n#endif\n#ifdef CLIPPLANE6\nfClipDistance6=dot(worldPos,vClipPlane6);\n#endif\n";
    lY.c.IncludesShadersStore[HY] || (lY.c.IncludesShadersStore[HY] = vY);
    const qY = {
      name: HY,
      shader: vY
    }
  },
  55426: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => qY
    });
    var lY = bY(42448);
    const HY = "clipPlaneVertexDeclaration",
      vY = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuniform vec4 vClipPlane4;varying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nuniform vec4 vClipPlane5;varying float fClipDistance5;\n#endif\n#ifdef CLIPPLANE6\nuniform vec4 vClipPlane6;varying float fClipDistance6;\n#endif\n";
    lY.c.IncludesShadersStore[HY] || (lY.c.IncludesShadersStore[HY] = vY);
    const qY = {
      name: HY,
      shader: vY
    }
  },
  55477: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => qY
    });
    var lY = bY(42448);
    const HY = "fogVertex",
      vY = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
    lY.c.IncludesShadersStore[HY] || (lY.c.IncludesShadersStore[HY] = vY);
    const qY = {
      name: HY,
      shader: vY
    }
  },
  55430: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => qY
    });
    var lY = bY(42448);
    const HY = "fogVertexDeclaration",
      vY = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
    lY.c.IncludesShadersStore[HY] || (lY.c.IncludesShadersStore[HY] = vY);
    const qY = {
      name: HY,
      shader: vY
    }
  },
  55437: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => qY
    });
    var lY = bY(42448);
    const HY = "logDepthDeclaration",
      vY = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
    lY.c.IncludesShadersStore[HY] || (lY.c.IncludesShadersStore[HY] = vY);
    const qY = {
      name: HY,
      shader: vY
    }
  },
  55491: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => qY
    });
    var lY = bY(42448);
    const HY = "logDepthVertex",
      vY = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
    lY.c.IncludesShadersStore[HY] || (lY.c.IncludesShadersStore[HY] = vY);
    const qY = {
      name: HY,
      shader: vY
    }
  },
  68239: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      skyVertexShader: () => CY
    });
    var lY = bY(42448),
      HY = bY(55437),
      vY = bY(55426),
      qY = bY(55430),
      BY = bY(55469),
      VY = bY(55491),
      yY = bY(55477);
    const pY = "skyVertexShader",
      ZY = "precision highp float;attribute vec3 position;\n#ifdef VERTEXCOLOR\nattribute vec4 color;\n#endif\nuniform mat4 world;uniform mat4 view;uniform mat4 viewProjection;\n#ifdef POINTSIZE\nuniform float pointSize;\n#endif\nvarying vec3 vPositionW;\n#ifdef VERTEXCOLOR\nvarying vec4 vColor;\n#endif\n#include<logDepthDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\ngl_Position=viewProjection*world*vec4(position,1.0);vec4 worldPos=world*vec4(position,1.0);vPositionW=vec3(worldPos);\n#include<clipPlaneVertex>\n#include<logDepthVertex>\n#include<fogVertex>\n#ifdef VERTEXCOLOR\nvColor=color;\n#endif\n#if defined(POINTSIZE) && !defined(WEBGPU)\ngl_PointSize=pointSize;\n#endif\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    lY.c.ShadersStore[pY] || (lY.c.ShadersStore[pY] = ZY);
    const fY = [HY.d, vY.b, qY.c, BY.d, VY.d, yY.e];
    for (const oY of fY) lY.c.IncludesShadersStore[oY.name] || (lY.c.IncludesShadersStore[oY.name] = oY.shader);
    const CY = {
      name: pY,
      shader: ZY
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);