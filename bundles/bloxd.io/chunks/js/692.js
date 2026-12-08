export const id = 692;
export const ids = [692];
export const modules = {
  58103: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => SP
    });
    var AP = RP(44399);
    const fP = "clipPlaneVertex",
      sP = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\n#endif\n#ifdef CLIPPLANE5\nfClipDistance5=dot(worldPos,vClipPlane5);\n#endif\n#ifdef CLIPPLANE6\nfClipDistance6=dot(worldPos,vClipPlane6);\n#endif\n";
    AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
    const SP = {
      name: fP,
      shader: sP
    }
  },
  58e3: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => SP
    });
    var AP = RP(44399);
    const fP = "clipPlaneVertexDeclaration",
      sP = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuniform vec4 vClipPlane4;varying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nuniform vec4 vClipPlane5;varying float fClipDistance5;\n#endif\n#ifdef CLIPPLANE6\nuniform vec4 vClipPlane6;varying float fClipDistance6;\n#endif\n";
    AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
    const SP = {
      name: fP,
      shader: sP
    }
  },
  58111: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => SP
    });
    var AP = RP(44399);
    const fP = "fogVertex",
      sP = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
    AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
    const SP = {
      name: fP,
      shader: sP
    }
  },
  58009: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => SP
    });
    var AP = RP(44399);
    const fP = "fogVertexDeclaration",
      sP = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
    AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
    const SP = {
      name: fP,
      shader: sP
    }
  },
  58038: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => SP
    });
    var AP = RP(44399);
    const fP = "logDepthDeclaration",
      sP = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
    AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
    const SP = {
      name: fP,
      shader: sP
    }
  },
  58132: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => SP
    });
    var AP = RP(44399);
    const fP = "logDepthVertex",
      sP = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
    AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
    const SP = {
      name: fP,
      shader: sP
    }
  },
  68312: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      skyVertexShader: () => vP
    });
    var AP = RP(44399),
      fP = RP(58038),
      sP = RP(58e3),
      SP = RP(58009),
      GP = RP(58103),
      lP = RP(58132),
      wP = RP(58111);
    const IP = "skyVertexShader",
      gP = "precision highp float;attribute vec3 position;\n#ifdef VERTEXCOLOR\nattribute vec4 color;\n#endif\nuniform mat4 world;uniform mat4 view;uniform mat4 viewProjection;\n#ifdef POINTSIZE\nuniform float pointSize;\n#endif\nvarying vec3 vPositionW;\n#ifdef VERTEXCOLOR\nvarying vec4 vColor;\n#endif\n#include<logDepthDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\ngl_Position=viewProjection*world*vec4(position,1.0);vec4 worldPos=world*vec4(position,1.0);vPositionW=vec3(worldPos);\n#include<clipPlaneVertex>\n#include<logDepthVertex>\n#include<fogVertex>\n#ifdef VERTEXCOLOR\nvColor=color;\n#endif\n#if defined(POINTSIZE) && !defined(WEBGPU)\ngl_PointSize=pointSize;\n#endif\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    AP.c.ShadersStore[IP] || (AP.c.ShadersStore[IP] = gP);
    const jP = [fP.b, sP.d, SP.c, GP.d, lP.e, wP.c];
    for (const yP of jP) AP.c.IncludesShadersStore[yP.name] || (AP.c.IncludesShadersStore[yP.name] = yP.shader);
    const vP = {
      name: IP,
      shader: gP
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);