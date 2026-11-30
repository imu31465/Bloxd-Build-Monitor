export const id = 654;
export const ids = [654];
export const modules = {
  54879: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => AC
    });
    var oC = lC(42376);
    const aC = "clipPlaneVertex",
      PC = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\n#endif\n#ifdef CLIPPLANE5\nfClipDistance5=dot(worldPos,vClipPlane5);\n#endif\n#ifdef CLIPPLANE6\nfClipDistance6=dot(worldPos,vClipPlane6);\n#endif\n";
    oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
    const AC = {
      name: aC,
      shader: PC
    }
  },
  54801: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => AC
    });
    var oC = lC(42376);
    const aC = "clipPlaneVertexDeclaration",
      PC = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuniform vec4 vClipPlane4;varying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nuniform vec4 vClipPlane5;varying float fClipDistance5;\n#endif\n#ifdef CLIPPLANE6\nuniform vec4 vClipPlane6;varying float fClipDistance6;\n#endif\n";
    oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
    const AC = {
      name: aC,
      shader: PC
    }
  },
  54884: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => AC
    });
    var oC = lC(42376);
    const aC = "fogVertex",
      PC = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
    oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
    const AC = {
      name: aC,
      shader: PC
    }
  },
  54805: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => AC
    });
    var oC = lC(42376);
    const aC = "fogVertexDeclaration",
      PC = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
    oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
    const AC = {
      name: aC,
      shader: PC
    }
  },
  54832: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => AC
    });
    var oC = lC(42376);
    const aC = "logDepthDeclaration",
      PC = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
    oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
    const AC = {
      name: aC,
      shader: PC
    }
  },
  54899: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => AC
    });
    var oC = lC(42376);
    const aC = "logDepthVertex",
      PC = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
    oC.d.IncludesShadersStore[aC] || (oC.d.IncludesShadersStore[aC] = PC);
    const AC = {
      name: aC,
      shader: PC
    }
  },
  65117: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      skyVertexShader: () => kC
    });
    var oC = lC(42376),
      aC = lC(54832),
      PC = lC(54801),
      AC = lC(54805),
      KC = lC(54879),
      LC = lC(54899),
      vC = lC(54884);
    const bC = "skyVertexShader",
      cC = "precision highp float;attribute vec3 position;\n#ifdef VERTEXCOLOR\nattribute vec4 color;\n#endif\nuniform mat4 world;uniform mat4 view;uniform mat4 viewProjection;\n#ifdef POINTSIZE\nuniform float pointSize;\n#endif\nvarying vec3 vPositionW;\n#ifdef VERTEXCOLOR\nvarying vec4 vColor;\n#endif\n#include<logDepthDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\ngl_Position=viewProjection*world*vec4(position,1.0);vec4 worldPos=world*vec4(position,1.0);vPositionW=vec3(worldPos);\n#include<clipPlaneVertex>\n#include<logDepthVertex>\n#include<fogVertex>\n#ifdef VERTEXCOLOR\nvColor=color;\n#endif\n#if defined(POINTSIZE) && !defined(WEBGPU)\ngl_PointSize=pointSize;\n#endif\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    oC.d.ShadersStore[bC] || (oC.d.ShadersStore[bC] = cC);
    const hC = [aC.d, PC.d, AC.d, KC.c, LC.d, vC.d];
    for (const QC of hC) oC.d.IncludesShadersStore[QC.name] || (oC.d.IncludesShadersStore[QC.name] = QC.shader);
    const kC = {
      name: bC,
      shader: cC
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);