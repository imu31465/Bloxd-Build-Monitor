export const id = 396;
export const ids = [396];
export const modules = {
  56092: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => jw
    });
    var Fw = Uw(42936);
    const Dw = "clipPlaneVertex",
      uw = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\n#endif\n#ifdef CLIPPLANE5\nfClipDistance5=dot(worldPos,vClipPlane5);\n#endif\n#ifdef CLIPPLANE6\nfClipDistance6=dot(worldPos,vClipPlane6);\n#endif\n";
    Fw.d.IncludesShadersStore[Dw] || (Fw.d.IncludesShadersStore[Dw] = uw);
    const jw = {
      name: Dw,
      shader: uw
    }
  },
  56061: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => jw
    });
    var Fw = Uw(42936);
    const Dw = "clipPlaneVertexDeclaration",
      uw = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuniform vec4 vClipPlane4;varying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nuniform vec4 vClipPlane5;varying float fClipDistance5;\n#endif\n#ifdef CLIPPLANE6\nuniform vec4 vClipPlane6;varying float fClipDistance6;\n#endif\n";
    Fw.d.IncludesShadersStore[Dw] || (Fw.d.IncludesShadersStore[Dw] = uw);
    const jw = {
      name: Dw,
      shader: uw
    }
  },
  56098: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => jw
    });
    var Fw = Uw(42936);
    const Dw = "fogVertex",
      uw = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
    Fw.d.IncludesShadersStore[Dw] || (Fw.d.IncludesShadersStore[Dw] = uw);
    const jw = {
      name: Dw,
      shader: uw
    }
  },
  56064: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => jw
    });
    var Fw = Uw(42936);
    const Dw = "fogVertexDeclaration",
      uw = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
    Fw.d.IncludesShadersStore[Dw] || (Fw.d.IncludesShadersStore[Dw] = uw);
    const jw = {
      name: Dw,
      shader: uw
    }
  },
  56068: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => jw
    });
    var Fw = Uw(42936);
    const Dw = "logDepthDeclaration",
      uw = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
    Fw.d.IncludesShadersStore[Dw] || (Fw.d.IncludesShadersStore[Dw] = uw);
    const jw = {
      name: Dw,
      shader: uw
    }
  },
  56108: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => jw
    });
    var Fw = Uw(42936);
    const Dw = "logDepthVertex",
      uw = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
    Fw.d.IncludesShadersStore[Dw] || (Fw.d.IncludesShadersStore[Dw] = uw);
    const jw = {
      name: Dw,
      shader: uw
    }
  },
  68839: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      skyVertexShader: () => Qw
    });
    var Fw = Uw(42936),
      Dw = Uw(56068),
      uw = Uw(56061),
      jw = Uw(56064),
      pw = Uw(56092),
      ow = Uw(56108),
      Lw = Uw(56098);
    const Kw = "skyVertexShader",
      tw = "precision highp float;attribute vec3 position;\n#ifdef VERTEXCOLOR\nattribute vec4 color;\n#endif\nuniform mat4 world;uniform mat4 view;uniform mat4 viewProjection;\n#ifdef POINTSIZE\nuniform float pointSize;\n#endif\nvarying vec3 vPositionW;\n#ifdef VERTEXCOLOR\nvarying vec4 vColor;\n#endif\n#include<logDepthDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\ngl_Position=viewProjection*world*vec4(position,1.0);vec4 worldPos=world*vec4(position,1.0);vPositionW=vec3(worldPos);\n#include<clipPlaneVertex>\n#include<logDepthVertex>\n#include<fogVertex>\n#ifdef VERTEXCOLOR\nvColor=color;\n#endif\n#if defined(POINTSIZE) && !defined(WEBGPU)\ngl_PointSize=pointSize;\n#endif\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    Fw.d.ShadersStore[Kw] || (Fw.d.ShadersStore[Kw] = tw);
    const ew = [Dw.c, uw.b, jw.c, pw.b, ow.c, Lw.c];
    for (const hw of ew) Fw.d.IncludesShadersStore[hw.name] || (Fw.d.IncludesShadersStore[hw.name] = hw.shader);
    const Qw = {
      name: Kw,
      shader: tw
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);