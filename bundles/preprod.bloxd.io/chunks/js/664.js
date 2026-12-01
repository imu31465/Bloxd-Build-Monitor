export const id = 664;
export const ids = [664];
export const modules = {
  55434: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => WF
    });
    var HF = pF(42669);
    const oF = "clipPlaneVertex",
      vF = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\n#endif\n#ifdef CLIPPLANE5\nfClipDistance5=dot(worldPos,vClipPlane5);\n#endif\n#ifdef CLIPPLANE6\nfClipDistance6=dot(worldPos,vClipPlane6);\n#endif\n";
    HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
    const WF = {
      name: oF,
      shader: vF
    }
  },
  55337: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => WF
    });
    var HF = pF(42669);
    const oF = "clipPlaneVertexDeclaration",
      vF = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuniform vec4 vClipPlane4;varying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nuniform vec4 vClipPlane5;varying float fClipDistance5;\n#endif\n#ifdef CLIPPLANE6\nuniform vec4 vClipPlane6;varying float fClipDistance6;\n#endif\n";
    HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
    const WF = {
      name: oF,
      shader: vF
    }
  },
  55436: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => WF
    });
    var HF = pF(42669);
    const oF = "fogVertex",
      vF = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
    HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
    const WF = {
      name: oF,
      shader: vF
    }
  },
  55340: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => WF
    });
    var HF = pF(42669);
    const oF = "fogVertexDeclaration",
      vF = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
    HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
    const WF = {
      name: oF,
      shader: vF
    }
  },
  55371: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => WF
    });
    var HF = pF(42669);
    const oF = "logDepthDeclaration",
      vF = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
    HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
    const WF = {
      name: oF,
      shader: vF
    }
  },
  55457: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => WF
    });
    var HF = pF(42669);
    const oF = "logDepthVertex",
      vF = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
    HF.c.IncludesShadersStore[oF] || (HF.c.IncludesShadersStore[oF] = vF);
    const WF = {
      name: oF,
      shader: vF
    }
  },
  65781: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      skyVertexShader: () => iF
    });
    var HF = pF(42669),
      oF = pF(55371),
      vF = pF(55337),
      WF = pF(55340),
      tF = pF(55434),
      KF = pF(55457),
      zF = pF(55436);
    const CF = "skyVertexShader",
      qF = "precision highp float;attribute vec3 position;\n#ifdef VERTEXCOLOR\nattribute vec4 color;\n#endif\nuniform mat4 world;uniform mat4 view;uniform mat4 viewProjection;\n#ifdef POINTSIZE\nuniform float pointSize;\n#endif\nvarying vec3 vPositionW;\n#ifdef VERTEXCOLOR\nvarying vec4 vColor;\n#endif\n#include<logDepthDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\ngl_Position=viewProjection*world*vec4(position,1.0);vec4 worldPos=world*vec4(position,1.0);vPositionW=vec3(worldPos);\n#include<clipPlaneVertex>\n#include<logDepthVertex>\n#include<fogVertex>\n#ifdef VERTEXCOLOR\nvColor=color;\n#endif\n#if defined(POINTSIZE) && !defined(WEBGPU)\ngl_PointSize=pointSize;\n#endif\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    HF.c.ShadersStore[CF] || (HF.c.ShadersStore[CF] = qF);
    const gF = [oF.c, vF.d, WF.c, tF.c, KF.e, zF.d];
    for (const lF of gF) HF.c.IncludesShadersStore[lF.name] || (HF.c.IncludesShadersStore[lF.name] = lF.shader);
    const iF = {
      name: CF,
      shader: qF
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);