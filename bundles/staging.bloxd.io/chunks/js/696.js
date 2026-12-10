export const id = 696;
export const ids = [696];
export const modules = {
  58260: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => uN
    });
    var tN = eN(44633);
    const ON = "clipPlaneVertex",
      VN = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\n#endif\n#ifdef CLIPPLANE5\nfClipDistance5=dot(worldPos,vClipPlane5);\n#endif\n#ifdef CLIPPLANE6\nfClipDistance6=dot(worldPos,vClipPlane6);\n#endif\n";
    tN.d.IncludesShadersStore[ON] || (tN.d.IncludesShadersStore[ON] = VN);
    const uN = {
      name: ON,
      shader: VN
    }
  },
  58172: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => uN
    });
    var tN = eN(44633);
    const ON = "clipPlaneVertexDeclaration",
      VN = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuniform vec4 vClipPlane4;varying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nuniform vec4 vClipPlane5;varying float fClipDistance5;\n#endif\n#ifdef CLIPPLANE6\nuniform vec4 vClipPlane6;varying float fClipDistance6;\n#endif\n";
    tN.d.IncludesShadersStore[ON] || (tN.d.IncludesShadersStore[ON] = VN);
    const uN = {
      name: ON,
      shader: VN
    }
  },
  58265: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => uN
    });
    var tN = eN(44633);
    const ON = "fogVertex",
      VN = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
    tN.d.IncludesShadersStore[ON] || (tN.d.IncludesShadersStore[ON] = VN);
    const uN = {
      name: ON,
      shader: VN
    }
  },
  58176: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => uN
    });
    var tN = eN(44633);
    const ON = "fogVertexDeclaration",
      VN = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
    tN.d.IncludesShadersStore[ON] || (tN.d.IncludesShadersStore[ON] = VN);
    const uN = {
      name: ON,
      shader: VN
    }
  },
  58201: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => uN
    });
    var tN = eN(44633);
    const ON = "logDepthDeclaration",
      VN = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
    tN.d.IncludesShadersStore[ON] || (tN.d.IncludesShadersStore[ON] = VN);
    const uN = {
      name: ON,
      shader: VN
    }
  },
  58281: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => uN
    });
    var tN = eN(44633);
    const ON = "logDepthVertex",
      VN = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
    tN.d.IncludesShadersStore[ON] || (tN.d.IncludesShadersStore[ON] = VN);
    const uN = {
      name: ON,
      shader: VN
    }
  },
  68612: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      skyVertexShader: () => LN
    });
    var tN = eN(44633),
      ON = eN(58201),
      VN = eN(58172),
      uN = eN(58176),
      KN = eN(58260),
      HN = eN(58281),
      FN = eN(58265);
    const fN = "skyVertexShader",
      rN = "precision highp float;attribute vec3 position;\n#ifdef VERTEXCOLOR\nattribute vec4 color;\n#endif\nuniform mat4 world;uniform mat4 view;uniform mat4 viewProjection;\n#ifdef POINTSIZE\nuniform float pointSize;\n#endif\nvarying vec3 vPositionW;\n#ifdef VERTEXCOLOR\nvarying vec4 vColor;\n#endif\n#include<logDepthDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\ngl_Position=viewProjection*world*vec4(position,1.0);vec4 worldPos=world*vec4(position,1.0);vPositionW=vec3(worldPos);\n#include<clipPlaneVertex>\n#include<logDepthVertex>\n#include<fogVertex>\n#ifdef VERTEXCOLOR\nvColor=color;\n#endif\n#if defined(POINTSIZE) && !defined(WEBGPU)\ngl_PointSize=pointSize;\n#endif\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    tN.d.ShadersStore[fN] || (tN.d.ShadersStore[fN] = rN);
    const dN = [ON.b, VN.e, uN.c, KN.e, HN.b, FN.c];
    for (const BN of dN) tN.d.IncludesShadersStore[BN.name] || (tN.d.IncludesShadersStore[BN.name] = BN.shader);
    const LN = {
      name: fN,
      shader: rN
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);