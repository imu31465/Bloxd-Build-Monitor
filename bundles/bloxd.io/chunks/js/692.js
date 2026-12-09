export const id = 692;
export const ids = [692];
export const modules = {
  57840: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Re
    });
    var le = je(44284);
    const Me = "clipPlaneVertex",
      ae = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\n#endif\n#ifdef CLIPPLANE5\nfClipDistance5=dot(worldPos,vClipPlane5);\n#endif\n#ifdef CLIPPLANE6\nfClipDistance6=dot(worldPos,vClipPlane6);\n#endif\n";
    le.d.IncludesShadersStore[Me] || (le.d.IncludesShadersStore[Me] = ae);
    const Re = {
      name: Me,
      shader: ae
    }
  },
  57751: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Re
    });
    var le = je(44284);
    const Me = "clipPlaneVertexDeclaration",
      ae = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuniform vec4 vClipPlane4;varying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nuniform vec4 vClipPlane5;varying float fClipDistance5;\n#endif\n#ifdef CLIPPLANE6\nuniform vec4 vClipPlane6;varying float fClipDistance6;\n#endif\n";
    le.d.IncludesShadersStore[Me] || (le.d.IncludesShadersStore[Me] = ae);
    const Re = {
      name: Me,
      shader: ae
    }
  },
  57847: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Re
    });
    var le = je(44284);
    const Me = "fogVertex",
      ae = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
    le.d.IncludesShadersStore[Me] || (le.d.IncludesShadersStore[Me] = ae);
    const Re = {
      name: Me,
      shader: ae
    }
  },
  57759: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Re
    });
    var le = je(44284);
    const Me = "fogVertexDeclaration",
      ae = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
    le.d.IncludesShadersStore[Me] || (le.d.IncludesShadersStore[Me] = ae);
    const Re = {
      name: Me,
      shader: ae
    }
  },
  57785: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Re
    });
    var le = je(44284);
    const Me = "logDepthDeclaration",
      ae = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
    le.d.IncludesShadersStore[Me] || (le.d.IncludesShadersStore[Me] = ae);
    const Re = {
      name: Me,
      shader: ae
    }
  },
  57867: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Re
    });
    var le = je(44284);
    const Me = "logDepthVertex",
      ae = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
    le.d.IncludesShadersStore[Me] || (le.d.IncludesShadersStore[Me] = ae);
    const Re = {
      name: Me,
      shader: ae
    }
  },
  68243: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      skyVertexShader: () => Ae
    });
    var le = je(44284),
      Me = je(57785),
      ae = je(57751),
      Re = je(57759),
      ne = je(57840),
      Ye = je(57867),
      re = je(57847);
    const oe = "skyVertexShader",
      Ke = "precision highp float;attribute vec3 position;\n#ifdef VERTEXCOLOR\nattribute vec4 color;\n#endif\nuniform mat4 world;uniform mat4 view;uniform mat4 viewProjection;\n#ifdef POINTSIZE\nuniform float pointSize;\n#endif\nvarying vec3 vPositionW;\n#ifdef VERTEXCOLOR\nvarying vec4 vColor;\n#endif\n#include<logDepthDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\ngl_Position=viewProjection*world*vec4(position,1.0);vec4 worldPos=world*vec4(position,1.0);vPositionW=vec3(worldPos);\n#include<clipPlaneVertex>\n#include<logDepthVertex>\n#include<fogVertex>\n#ifdef VERTEXCOLOR\nvColor=color;\n#endif\n#if defined(POINTSIZE) && !defined(WEBGPU)\ngl_PointSize=pointSize;\n#endif\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    le.d.ShadersStore[oe] || (le.d.ShadersStore[oe] = Ke);
    const ie = [Me.e, ae.c, Re.d, ne.c, Ye.e, re.e];
    for (const we of ie) le.d.IncludesShadersStore[we.name] || (le.d.IncludesShadersStore[we.name] = we.shader);
    const Ae = {
      name: oe,
      shader: Ke
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);