export const id = 649;
export const ids = [649];
export const modules = {
  54422: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Wt
    });
    var dt = bt(41674);
    const qt = "clipPlaneVertex",
      Kt = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\n#endif\n#ifdef CLIPPLANE5\nfClipDistance5=dot(worldPos,vClipPlane5);\n#endif\n#ifdef CLIPPLANE6\nfClipDistance6=dot(worldPos,vClipPlane6);\n#endif\n";
    dt.b.IncludesShadersStore[qt] || (dt.b.IncludesShadersStore[qt] = Kt);
    const Wt = {
      name: qt,
      shader: Kt
    }
  },
  54330: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Wt
    });
    var dt = bt(41674);
    const qt = "clipPlaneVertexDeclaration",
      Kt = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuniform vec4 vClipPlane4;varying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nuniform vec4 vClipPlane5;varying float fClipDistance5;\n#endif\n#ifdef CLIPPLANE6\nuniform vec4 vClipPlane6;varying float fClipDistance6;\n#endif\n";
    dt.b.IncludesShadersStore[qt] || (dt.b.IncludesShadersStore[qt] = Kt);
    const Wt = {
      name: qt,
      shader: Kt
    }
  },
  54426: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Wt
    });
    var dt = bt(41674);
    const qt = "fogVertex",
      Kt = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
    dt.b.IncludesShadersStore[qt] || (dt.b.IncludesShadersStore[qt] = Kt);
    const Wt = {
      name: qt,
      shader: Kt
    }
  },
  54338: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Wt
    });
    var dt = bt(41674);
    const qt = "fogVertexDeclaration",
      Kt = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
    dt.b.IncludesShadersStore[qt] || (dt.b.IncludesShadersStore[qt] = Kt);
    const Wt = {
      name: qt,
      shader: Kt
    }
  },
  54365: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Wt
    });
    var dt = bt(41674);
    const qt = "logDepthDeclaration",
      Kt = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
    dt.b.IncludesShadersStore[qt] || (dt.b.IncludesShadersStore[qt] = Kt);
    const Wt = {
      name: qt,
      shader: Kt
    }
  },
  54450: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Wt
    });
    var dt = bt(41674);
    const qt = "logDepthVertex",
      Kt = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
    dt.b.IncludesShadersStore[qt] || (dt.b.IncludesShadersStore[qt] = Kt);
    const Wt = {
      name: qt,
      shader: Kt
    }
  },
  64707: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      skyVertexShader: () => It
    });
    var dt = bt(41674),
      qt = bt(54365),
      Kt = bt(54330),
      Wt = bt(54338),
      Dt = bt(54422),
      Qt = bt(54450),
      Ct = bt(54426);
    const Jt = "skyVertexShader",
      Vt = "precision highp float;attribute vec3 position;\n#ifdef VERTEXCOLOR\nattribute vec4 color;\n#endif\nuniform mat4 world;uniform mat4 view;uniform mat4 viewProjection;\n#ifdef POINTSIZE\nuniform float pointSize;\n#endif\nvarying vec3 vPositionW;\n#ifdef VERTEXCOLOR\nvarying vec4 vColor;\n#endif\n#include<logDepthDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\ngl_Position=viewProjection*world*vec4(position,1.0);vec4 worldPos=world*vec4(position,1.0);vPositionW=vec3(worldPos);\n#include<clipPlaneVertex>\n#include<logDepthVertex>\n#include<fogVertex>\n#ifdef VERTEXCOLOR\nvColor=color;\n#endif\n#if defined(POINTSIZE) && !defined(WEBGPU)\ngl_PointSize=pointSize;\n#endif\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    dt.b.ShadersStore[Jt] || (dt.b.ShadersStore[Jt] = Vt);
    const pt = [qt.e, Kt.c, Wt.b, Dt.d, Qt.b, Ct.c];
    for (const Tt of pt) dt.b.IncludesShadersStore[Tt.name] || (dt.b.IncludesShadersStore[Tt.name] = Tt.shader);
    const It = {
      name: Jt,
      shader: Vt
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);