export const id = 349;
export const ids = [349];
export const modules = {
  53936: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Zr
    });
    var mr = or(41233);
    const xr = "clipPlaneVertex",
      Vr = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\n#endif\n#ifdef CLIPPLANE5\nfClipDistance5=dot(worldPos,vClipPlane5);\n#endif\n#ifdef CLIPPLANE6\nfClipDistance6=dot(worldPos,vClipPlane6);\n#endif\n";
    mr.b.IncludesShadersStore[xr] || (mr.b.IncludesShadersStore[xr] = Vr);
    const Zr = {
      name: xr,
      shader: Vr
    }
  },
  53895: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Zr
    });
    var mr = or(41233);
    const xr = "clipPlaneVertexDeclaration",
      Vr = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuniform vec4 vClipPlane4;varying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nuniform vec4 vClipPlane5;varying float fClipDistance5;\n#endif\n#ifdef CLIPPLANE6\nuniform vec4 vClipPlane6;varying float fClipDistance6;\n#endif\n";
    mr.b.IncludesShadersStore[xr] || (mr.b.IncludesShadersStore[xr] = Vr);
    const Zr = {
      name: xr,
      shader: Vr
    }
  },
  53941: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Zr
    });
    var mr = or(41233);
    const xr = "fogVertex",
      Vr = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
    mr.b.IncludesShadersStore[xr] || (mr.b.IncludesShadersStore[xr] = Vr);
    const Zr = {
      name: xr,
      shader: Vr
    }
  },
  53902: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Zr
    });
    var mr = or(41233);
    const xr = "fogVertexDeclaration",
      Vr = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
    mr.b.IncludesShadersStore[xr] || (mr.b.IncludesShadersStore[xr] = Vr);
    const Zr = {
      name: xr,
      shader: Vr
    }
  },
  53911: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Zr
    });
    var mr = or(41233);
    const xr = "logDepthDeclaration",
      Vr = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
    mr.b.IncludesShadersStore[xr] || (mr.b.IncludesShadersStore[xr] = Vr);
    const Zr = {
      name: xr,
      shader: Vr
    }
  },
  53956: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Zr
    });
    var mr = or(41233);
    const xr = "logDepthVertex",
      Vr = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
    mr.b.IncludesShadersStore[xr] || (mr.b.IncludesShadersStore[xr] = Vr);
    const Zr = {
      name: xr,
      shader: Vr
    }
  },
  66445: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      skyVertexShader: () => Er
    });
    var mr = or(41233),
      xr = or(53911),
      Vr = or(53895),
      Zr = or(53902),
      dr = or(53936),
      Rr = or(53956),
      gr = or(53941);
    const Xr = "skyVertexShader",
      nr = "precision highp float;attribute vec3 position;\n#ifdef VERTEXCOLOR\nattribute vec4 color;\n#endif\nuniform mat4 world;uniform mat4 view;uniform mat4 viewProjection;\n#ifdef POINTSIZE\nuniform float pointSize;\n#endif\nvarying vec3 vPositionW;\n#ifdef VERTEXCOLOR\nvarying vec4 vColor;\n#endif\n#include<logDepthDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\ngl_Position=viewProjection*world*vec4(position,1.0);vec4 worldPos=world*vec4(position,1.0);vPositionW=vec3(worldPos);\n#include<clipPlaneVertex>\n#include<logDepthVertex>\n#include<fogVertex>\n#ifdef VERTEXCOLOR\nvColor=color;\n#endif\n#if defined(POINTSIZE) && !defined(WEBGPU)\ngl_PointSize=pointSize;\n#endif\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    mr.b.ShadersStore[Xr] || (mr.b.ShadersStore[Xr] = nr);
    const Sr = [xr.b, Vr.e, Zr.b, dr.c, Rr.b, gr.b];
    for (const Br of Sr) mr.b.IncludesShadersStore[Br.name] || (mr.b.IncludesShadersStore[Br.name] = Br.shader);
    const Er = {
      name: Xr,
      shader: nr
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);