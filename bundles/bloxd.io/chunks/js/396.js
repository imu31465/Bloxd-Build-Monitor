export const id = 396;
export const ids = [396];
export const modules = {
  55732: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Ye
    });
    var Me = Ne(42965);
    const qe = "clipPlaneVertex",
      ye = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\n#endif\n#ifdef CLIPPLANE5\nfClipDistance5=dot(worldPos,vClipPlane5);\n#endif\n#ifdef CLIPPLANE6\nfClipDistance6=dot(worldPos,vClipPlane6);\n#endif\n";
    Me.e.IncludesShadersStore[qe] || (Me.e.IncludesShadersStore[qe] = ye);
    const Ye = {
      name: qe,
      shader: ye
    }
  },
  55696: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Ye
    });
    var Me = Ne(42965);
    const qe = "clipPlaneVertexDeclaration",
      ye = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuniform vec4 vClipPlane4;varying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nuniform vec4 vClipPlane5;varying float fClipDistance5;\n#endif\n#ifdef CLIPPLANE6\nuniform vec4 vClipPlane6;varying float fClipDistance6;\n#endif\n";
    Me.e.IncludesShadersStore[qe] || (Me.e.IncludesShadersStore[qe] = ye);
    const Ye = {
      name: qe,
      shader: ye
    }
  },
  55736: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Ye
    });
    var Me = Ne(42965);
    const qe = "fogVertex",
      ye = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
    Me.e.IncludesShadersStore[qe] || (Me.e.IncludesShadersStore[qe] = ye);
    const Ye = {
      name: qe,
      shader: ye
    }
  },
  55704: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Ye
    });
    var Me = Ne(42965);
    const qe = "fogVertexDeclaration",
      ye = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
    Me.e.IncludesShadersStore[qe] || (Me.e.IncludesShadersStore[qe] = ye);
    const Ye = {
      name: qe,
      shader: ye
    }
  },
  55711: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Ye
    });
    var Me = Ne(42965);
    const qe = "logDepthDeclaration",
      ye = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
    Me.e.IncludesShadersStore[qe] || (Me.e.IncludesShadersStore[qe] = ye);
    const Ye = {
      name: qe,
      shader: ye
    }
  },
  55745: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Ye
    });
    var Me = Ne(42965);
    const qe = "logDepthVertex",
      ye = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
    Me.e.IncludesShadersStore[qe] || (Me.e.IncludesShadersStore[qe] = ye);
    const Ye = {
      name: qe,
      shader: ye
    }
  },
  68491: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      skyVertexShader: () => Le
    });
    var Me = Ne(42965),
      qe = Ne(55711),
      ye = Ne(55696),
      Ye = Ne(55704),
      te = Ne(55732),
      le = Ne(55745),
      se = Ne(55736);
    const Qe = "skyVertexShader",
      xe = "precision highp float;attribute vec3 position;\n#ifdef VERTEXCOLOR\nattribute vec4 color;\n#endif\nuniform mat4 world;uniform mat4 view;uniform mat4 viewProjection;\n#ifdef POINTSIZE\nuniform float pointSize;\n#endif\nvarying vec3 vPositionW;\n#ifdef VERTEXCOLOR\nvarying vec4 vColor;\n#endif\n#include<logDepthDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\ngl_Position=viewProjection*world*vec4(position,1.0);vec4 worldPos=world*vec4(position,1.0);vPositionW=vec3(worldPos);\n#include<clipPlaneVertex>\n#include<logDepthVertex>\n#include<fogVertex>\n#ifdef VERTEXCOLOR\nvColor=color;\n#endif\n#if defined(POINTSIZE) && !defined(WEBGPU)\ngl_PointSize=pointSize;\n#endif\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    Me.e.ShadersStore[Qe] || (Me.e.ShadersStore[Qe] = xe);
    const Re = [qe.d, ye.d, Ye.d, te.e, le.e, se.e];
    for (const me of Re) Me.e.IncludesShadersStore[me.name] || (Me.e.IncludesShadersStore[me.name] = me.shader);
    const Le = {
      name: Qe,
      shader: xe
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);