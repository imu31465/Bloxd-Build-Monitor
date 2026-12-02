export const id = 666;
export const ids = [666];
export const modules = {
  55789: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => IV
    });
    var tV = PV(43189);
    const pV = "clipPlaneVertex",
      fV = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\n#endif\n#ifdef CLIPPLANE5\nfClipDistance5=dot(worldPos,vClipPlane5);\n#endif\n#ifdef CLIPPLANE6\nfClipDistance6=dot(worldPos,vClipPlane6);\n#endif\n";
    tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
    const IV = {
      name: pV,
      shader: fV
    }
  },
  55704: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => IV
    });
    var tV = PV(43189);
    const pV = "clipPlaneVertexDeclaration",
      fV = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuniform vec4 vClipPlane4;varying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nuniform vec4 vClipPlane5;varying float fClipDistance5;\n#endif\n#ifdef CLIPPLANE6\nuniform vec4 vClipPlane6;varying float fClipDistance6;\n#endif\n";
    tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
    const IV = {
      name: pV,
      shader: fV
    }
  },
  55797: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => IV
    });
    var tV = PV(43189);
    const pV = "fogVertex",
      fV = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
    tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
    const IV = {
      name: pV,
      shader: fV
    }
  },
  55706: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => IV
    });
    var tV = PV(43189);
    const pV = "fogVertexDeclaration",
      fV = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
    tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
    const IV = {
      name: pV,
      shader: fV
    }
  },
  55734: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => IV
    });
    var tV = PV(43189);
    const pV = "logDepthDeclaration",
      fV = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
    tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
    const IV = {
      name: pV,
      shader: fV
    }
  },
  55812: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => IV
    });
    var tV = PV(43189);
    const pV = "logDepthVertex",
      fV = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
    tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
    const IV = {
      name: pV,
      shader: fV
    }
  },
  65940: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      skyVertexShader: () => kV
    });
    var tV = PV(43189),
      pV = PV(55734),
      fV = PV(55704),
      IV = PV(55706),
      SV = PV(55789),
      gV = PV(55812),
      jV = PV(55797);
    const ZV = "skyVertexShader",
      cV = "precision highp float;attribute vec3 position;\n#ifdef VERTEXCOLOR\nattribute vec4 color;\n#endif\nuniform mat4 world;uniform mat4 view;uniform mat4 viewProjection;\n#ifdef POINTSIZE\nuniform float pointSize;\n#endif\nvarying vec3 vPositionW;\n#ifdef VERTEXCOLOR\nvarying vec4 vColor;\n#endif\n#include<logDepthDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\ngl_Position=viewProjection*world*vec4(position,1.0);vec4 worldPos=world*vec4(position,1.0);vPositionW=vec3(worldPos);\n#include<clipPlaneVertex>\n#include<logDepthVertex>\n#include<fogVertex>\n#ifdef VERTEXCOLOR\nvColor=color;\n#endif\n#if defined(POINTSIZE) && !defined(WEBGPU)\ngl_PointSize=pointSize;\n#endif\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    tV.d.ShadersStore[ZV] || (tV.d.ShadersStore[ZV] = cV);
    const bV = [pV.d, fV.b, IV.b, SV.c, gV.b, jV.b];
    for (const LV of bV) tV.d.IncludesShadersStore[LV.name] || (tV.d.IncludesShadersStore[LV.name] = LV.shader);
    const kV = {
      name: ZV,
      shader: cV
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);