export const id = 363;
export const ids = [363];
export const modules = {
  54051: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => xT
    });
    var dT = NT(41167);
    const yT = "clipPlaneVertex",
      rT = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\n#endif\n#ifdef CLIPPLANE5\nfClipDistance5=dot(worldPos,vClipPlane5);\n#endif\n#ifdef CLIPPLANE6\nfClipDistance6=dot(worldPos,vClipPlane6);\n#endif\n";
    dT.e.IncludesShadersStore[yT] || (dT.e.IncludesShadersStore[yT] = rT);
    const xT = {
      name: yT,
      shader: rT
    }
  },
  54024: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => xT
    });
    var dT = NT(41167);
    const yT = "clipPlaneVertexDeclaration",
      rT = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuniform vec4 vClipPlane4;varying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nuniform vec4 vClipPlane5;varying float fClipDistance5;\n#endif\n#ifdef CLIPPLANE6\nuniform vec4 vClipPlane6;varying float fClipDistance6;\n#endif\n";
    dT.e.IncludesShadersStore[yT] || (dT.e.IncludesShadersStore[yT] = rT);
    const xT = {
      name: yT,
      shader: rT
    }
  },
  54057: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => xT
    });
    var dT = NT(41167);
    const yT = "fogVertex",
      rT = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
    dT.e.IncludesShadersStore[yT] || (dT.e.IncludesShadersStore[yT] = rT);
    const xT = {
      name: yT,
      shader: rT
    }
  },
  54027: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => xT
    });
    var dT = NT(41167);
    const yT = "fogVertexDeclaration",
      rT = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
    dT.e.IncludesShadersStore[yT] || (dT.e.IncludesShadersStore[yT] = rT);
    const xT = {
      name: yT,
      shader: rT
    }
  },
  54031: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => xT
    });
    var dT = NT(41167);
    const yT = "logDepthDeclaration",
      rT = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
    dT.e.IncludesShadersStore[yT] || (dT.e.IncludesShadersStore[yT] = rT);
    const xT = {
      name: yT,
      shader: rT
    }
  },
  54067: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => xT
    });
    var dT = NT(41167);
    const yT = "logDepthVertex",
      rT = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
    dT.e.IncludesShadersStore[yT] || (dT.e.IncludesShadersStore[yT] = rT);
    const xT = {
      name: yT,
      shader: rT
    }
  },
  66643: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      skyVertexShader: () => WT
    });
    var dT = NT(41167),
      yT = NT(54031),
      rT = NT(54024),
      xT = NT(54027),
      YT = NT(54051),
      GT = NT(54067),
      oT = NT(54057);
    const VT = "skyVertexShader",
      hT = "precision highp float;attribute vec3 position;\n#ifdef VERTEXCOLOR\nattribute vec4 color;\n#endif\nuniform mat4 world;uniform mat4 view;uniform mat4 viewProjection;\n#ifdef POINTSIZE\nuniform float pointSize;\n#endif\nvarying vec3 vPositionW;\n#ifdef VERTEXCOLOR\nvarying vec4 vColor;\n#endif\n#include<logDepthDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\ngl_Position=viewProjection*world*vec4(position,1.0);vec4 worldPos=world*vec4(position,1.0);vPositionW=vec3(worldPos);\n#include<clipPlaneVertex>\n#include<logDepthVertex>\n#include<fogVertex>\n#ifdef VERTEXCOLOR\nvColor=color;\n#endif\n#if defined(POINTSIZE) && !defined(WEBGPU)\ngl_PointSize=pointSize;\n#endif\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    dT.e.ShadersStore[VT] || (dT.e.ShadersStore[VT] = hT);
    const mT = [yT.b, rT.b, xT.d, YT.c, GT.e, oT.b];
    for (const BT of mT) dT.e.IncludesShadersStore[BT.name] || (dT.e.IncludesShadersStore[BT.name] = BT.shader);
    const WT = {
      name: VT,
      shader: hT
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);