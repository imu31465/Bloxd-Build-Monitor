export const id = 690;
export const ids = [690];
export const modules = {
  57650: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Sb
    });
    var Yb = Qb(44028);
    const Vb = "clipPlaneVertex",
      Hb = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\n#endif\n#ifdef CLIPPLANE5\nfClipDistance5=dot(worldPos,vClipPlane5);\n#endif\n#ifdef CLIPPLANE6\nfClipDistance6=dot(worldPos,vClipPlane6);\n#endif\n";
    Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
    const Sb = {
      name: Vb,
      shader: Hb
    }
  },
  57573: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Sb
    });
    var Yb = Qb(44028);
    const Vb = "clipPlaneVertexDeclaration",
      Hb = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuniform vec4 vClipPlane4;varying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nuniform vec4 vClipPlane5;varying float fClipDistance5;\n#endif\n#ifdef CLIPPLANE6\nuniform vec4 vClipPlane6;varying float fClipDistance6;\n#endif\n";
    Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
    const Sb = {
      name: Vb,
      shader: Hb
    }
  },
  57658: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Sb
    });
    var Yb = Qb(44028);
    const Vb = "fogVertex",
      Hb = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
    Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
    const Sb = {
      name: Vb,
      shader: Hb
    }
  },
  57576: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Sb
    });
    var Yb = Qb(44028);
    const Vb = "fogVertexDeclaration",
      Hb = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
    Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
    const Sb = {
      name: Vb,
      shader: Hb
    }
  },
  57596: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Sb
    });
    var Yb = Qb(44028);
    const Vb = "logDepthDeclaration",
      Hb = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
    Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
    const Sb = {
      name: Vb,
      shader: Hb
    }
  },
  57676: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Sb
    });
    var Yb = Qb(44028);
    const Vb = "logDepthVertex",
      Hb = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
    Yb.e.IncludesShadersStore[Vb] || (Yb.e.IncludesShadersStore[Vb] = Hb);
    const Sb = {
      name: Vb,
      shader: Hb
    }
  },
  68117: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      skyVertexShader: () => Xb
    });
    var Yb = Qb(44028),
      Vb = Qb(57596),
      Hb = Qb(57573),
      Sb = Qb(57576),
      rb = Qb(57650),
      fb = Qb(57676),
      mb = Qb(57658);
    const Ab = "skyVertexShader",
      Fb = "precision highp float;attribute vec3 position;\n#ifdef VERTEXCOLOR\nattribute vec4 color;\n#endif\nuniform mat4 world;uniform mat4 view;uniform mat4 viewProjection;\n#ifdef POINTSIZE\nuniform float pointSize;\n#endif\nvarying vec3 vPositionW;\n#ifdef VERTEXCOLOR\nvarying vec4 vColor;\n#endif\n#include<logDepthDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\ngl_Position=viewProjection*world*vec4(position,1.0);vec4 worldPos=world*vec4(position,1.0);vPositionW=vec3(worldPos);\n#include<clipPlaneVertex>\n#include<logDepthVertex>\n#include<fogVertex>\n#ifdef VERTEXCOLOR\nvColor=color;\n#endif\n#if defined(POINTSIZE) && !defined(WEBGPU)\ngl_PointSize=pointSize;\n#endif\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    Yb.e.ShadersStore[Ab] || (Yb.e.ShadersStore[Ab] = Fb);
    const wb = [Vb.c, Hb.d, Sb.e, rb.c, fb.d, mb.c];
    for (const Gb of wb) Yb.e.IncludesShadersStore[Gb.name] || (Yb.e.IncludesShadersStore[Gb.name] = Gb.shader);
    const Xb = {
      name: Ab,
      shader: Fb
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);