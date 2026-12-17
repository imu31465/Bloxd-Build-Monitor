export const id = 393;
export const ids = [393];
export const modules = {
  56223: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => IO
    });
    var TO = MO(43051);
    const SO = "clipPlaneVertex",
      HO = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\n#endif\n#ifdef CLIPPLANE5\nfClipDistance5=dot(worldPos,vClipPlane5);\n#endif\n#ifdef CLIPPLANE6\nfClipDistance6=dot(worldPos,vClipPlane6);\n#endif\n";
    TO.e.IncludesShadersStore[SO] || (TO.e.IncludesShadersStore[SO] = HO);
    const IO = {
      name: SO,
      shader: HO
    }
  },
  56184: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => IO
    });
    var TO = MO(43051);
    const SO = "clipPlaneVertexDeclaration",
      HO = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuniform vec4 vClipPlane4;varying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nuniform vec4 vClipPlane5;varying float fClipDistance5;\n#endif\n#ifdef CLIPPLANE6\nuniform vec4 vClipPlane6;varying float fClipDistance6;\n#endif\n";
    TO.e.IncludesShadersStore[SO] || (TO.e.IncludesShadersStore[SO] = HO);
    const IO = {
      name: SO,
      shader: HO
    }
  },
  56231: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => IO
    });
    var TO = MO(43051);
    const SO = "fogVertex",
      HO = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
    TO.e.IncludesShadersStore[SO] || (TO.e.IncludesShadersStore[SO] = HO);
    const IO = {
      name: SO,
      shader: HO
    }
  },
  56190: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => IO
    });
    var TO = MO(43051);
    const SO = "fogVertexDeclaration",
      HO = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
    TO.e.IncludesShadersStore[SO] || (TO.e.IncludesShadersStore[SO] = HO);
    const IO = {
      name: SO,
      shader: HO
    }
  },
  56194: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => IO
    });
    var TO = MO(43051);
    const SO = "logDepthDeclaration",
      HO = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
    TO.e.IncludesShadersStore[SO] || (TO.e.IncludesShadersStore[SO] = HO);
    const IO = {
      name: SO,
      shader: HO
    }
  },
  56245: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => IO
    });
    var TO = MO(43051);
    const SO = "logDepthVertex",
      HO = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
    TO.e.IncludesShadersStore[SO] || (TO.e.IncludesShadersStore[SO] = HO);
    const IO = {
      name: SO,
      shader: HO
    }
  },
  68947: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      skyVertexShader: () => zO
    });
    var TO = MO(43051),
      SO = MO(56194),
      HO = MO(56184),
      IO = MO(56190),
      uO = MO(56223),
      kO = MO(56245),
      aO = MO(56231);
    const QO = "skyVertexShader",
      LO = "precision highp float;attribute vec3 position;\n#ifdef VERTEXCOLOR\nattribute vec4 color;\n#endif\nuniform mat4 world;uniform mat4 view;uniform mat4 viewProjection;\n#ifdef POINTSIZE\nuniform float pointSize;\n#endif\nvarying vec3 vPositionW;\n#ifdef VERTEXCOLOR\nvarying vec4 vColor;\n#endif\n#include<logDepthDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\ngl_Position=viewProjection*world*vec4(position,1.0);vec4 worldPos=world*vec4(position,1.0);vPositionW=vec3(worldPos);\n#include<clipPlaneVertex>\n#include<logDepthVertex>\n#include<fogVertex>\n#ifdef VERTEXCOLOR\nvColor=color;\n#endif\n#if defined(POINTSIZE) && !defined(WEBGPU)\ngl_PointSize=pointSize;\n#endif\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    TO.e.ShadersStore[QO] || (TO.e.ShadersStore[QO] = LO);
    const gO = [SO.b, HO.e, IO.c, uO.c, kO.d, aO.d];
    for (const EO of gO) TO.e.IncludesShadersStore[EO.name] || (TO.e.IncludesShadersStore[EO.name] = EO.shader);
    const zO = {
      name: QO,
      shader: LO
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);