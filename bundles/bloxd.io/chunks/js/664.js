export const id = 664;
export const ids = [664];
export const modules = {
  55712: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ne
    });
    var Be = Pe(42872);
    const fe = "clipPlaneVertex",
      Ee = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\n#endif\n#ifdef CLIPPLANE5\nfClipDistance5=dot(worldPos,vClipPlane5);\n#endif\n#ifdef CLIPPLANE6\nfClipDistance6=dot(worldPos,vClipPlane6);\n#endif\n";
    Be.d.IncludesShadersStore[fe] || (Be.d.IncludesShadersStore[fe] = Ee);
    const Ne = {
      name: fe,
      shader: Ee
    }
  },
  55624: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ne
    });
    var Be = Pe(42872);
    const fe = "clipPlaneVertexDeclaration",
      Ee = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuniform vec4 vClipPlane4;varying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nuniform vec4 vClipPlane5;varying float fClipDistance5;\n#endif\n#ifdef CLIPPLANE6\nuniform vec4 vClipPlane6;varying float fClipDistance6;\n#endif\n";
    Be.d.IncludesShadersStore[fe] || (Be.d.IncludesShadersStore[fe] = Ee);
    const Ne = {
      name: fe,
      shader: Ee
    }
  },
  55718: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ne
    });
    var Be = Pe(42872);
    const fe = "fogVertex",
      Ee = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
    Be.d.IncludesShadersStore[fe] || (Be.d.IncludesShadersStore[fe] = Ee);
    const Ne = {
      name: fe,
      shader: Ee
    }
  },
  55632: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ne
    });
    var Be = Pe(42872);
    const fe = "fogVertexDeclaration",
      Ee = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
    Be.d.IncludesShadersStore[fe] || (Be.d.IncludesShadersStore[fe] = Ee);
    const Ne = {
      name: fe,
      shader: Ee
    }
  },
  55659: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ne
    });
    var Be = Pe(42872);
    const fe = "logDepthDeclaration",
      Ee = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
    Be.d.IncludesShadersStore[fe] || (Be.d.IncludesShadersStore[fe] = Ee);
    const Ne = {
      name: fe,
      shader: Ee
    }
  },
  55731: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ne
    });
    var Be = Pe(42872);
    const fe = "logDepthVertex",
      Ee = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
    Be.d.IncludesShadersStore[fe] || (Be.d.IncludesShadersStore[fe] = Ee);
    const Ne = {
      name: fe,
      shader: Ee
    }
  },
  66069: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      skyVertexShader: () => ie
    });
    var Be = Pe(42872),
      fe = Pe(55659),
      Ee = Pe(55624),
      Ne = Pe(55632),
      Qe = Pe(55712),
      Fe = Pe(55731),
      ge = Pe(55718);
    const Ue = "skyVertexShader",
      Ke = "precision highp float;attribute vec3 position;\n#ifdef VERTEXCOLOR\nattribute vec4 color;\n#endif\nuniform mat4 world;uniform mat4 view;uniform mat4 viewProjection;\n#ifdef POINTSIZE\nuniform float pointSize;\n#endif\nvarying vec3 vPositionW;\n#ifdef VERTEXCOLOR\nvarying vec4 vColor;\n#endif\n#include<logDepthDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\ngl_Position=viewProjection*world*vec4(position,1.0);vec4 worldPos=world*vec4(position,1.0);vPositionW=vec3(worldPos);\n#include<clipPlaneVertex>\n#include<logDepthVertex>\n#include<fogVertex>\n#ifdef VERTEXCOLOR\nvColor=color;\n#endif\n#if defined(POINTSIZE) && !defined(WEBGPU)\ngl_PointSize=pointSize;\n#endif\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    Be.d.ShadersStore[Ue] || (Be.d.ShadersStore[Ue] = Ke);
    const ke = [fe.c, Ee.c, Ne.d, Qe.b, Fe.d, ge.d];
    for (const de of ke) Be.d.IncludesShadersStore[de.name] || (Be.d.IncludesShadersStore[de.name] = de.shader);
    const ie = {
      name: Ue,
      shader: Ke
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);