export const id = 387;
export const ids = [387];
export const modules = {
  55646: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => qY
    });
    var lY = bY(42448);
    const HY = "clipPlaneVertex",
      vY = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nvertexOutputs.fClipDistance4=dot(worldPos,uniforms.vClipPlane4);\n#endif\n#ifdef CLIPPLANE5\nvertexOutputs.fClipDistance5=dot(worldPos,uniforms.vClipPlane5);\n#endif\n#ifdef CLIPPLANE6\nvertexOutputs.fClipDistance6=dot(worldPos,uniforms.vClipPlane6);\n#endif\n";
    lY.c.IncludesShadersStoreWGSL[HY] || (lY.c.IncludesShadersStoreWGSL[HY] = vY);
    const qY = {
      name: HY,
      shader: vY
    }
  },
  55600: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => qY
    });
    var lY = bY(42448);
    const HY = "clipPlaneVertexDeclaration",
      vY = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nuniform vClipPlane4: vec4<f32>;varying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nuniform vClipPlane5: vec4<f32>;varying fClipDistance5: f32;\n#endif\n#ifdef CLIPPLANE6\nuniform vClipPlane6: vec4<f32>;varying fClipDistance6: f32;\n#endif\n";
    lY.c.IncludesShadersStoreWGSL[HY] || (lY.c.IncludesShadersStoreWGSL[HY] = vY);
    const qY = {
      name: HY,
      shader: vY
    }
  },
  55650: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => qY
    });
    var lY = bY(42448);
    const HY = "fogVertex",
      vY = "#ifdef FOG\n#ifdef SCENE_UBO\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#else\nvertexOutputs.vFogDistance=(uniforms.view*worldPos).xyz;\n#endif\n#endif\n";
    lY.c.IncludesShadersStoreWGSL[HY] || (lY.c.IncludesShadersStoreWGSL[HY] = vY);
    const qY = {
      name: HY,
      shader: vY
    }
  },
  55609: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => qY
    });
    var lY = bY(42448);
    const HY = "fogVertexDeclaration",
      vY = "#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n";
    lY.c.IncludesShadersStoreWGSL[HY] || (lY.c.IncludesShadersStoreWGSL[HY] = vY);
    const qY = {
      name: HY,
      shader: vY
    }
  },
  55616: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => qY
    });
    var lY = bY(42448);
    const HY = "logDepthDeclaration",
      vY = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
    lY.c.IncludesShadersStoreWGSL[HY] || (lY.c.IncludesShadersStoreWGSL[HY] = vY);
    const qY = {
      name: HY,
      shader: vY
    }
  },
  55661: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => qY
    });
    var lY = bY(42448);
    const HY = "logDepthVertex",
      vY = "#ifdef LOGARITHMICDEPTH\nvertexOutputs.vFragmentDepth=1.0+vertexOutputs.position.w;vertexOutputs.position.z=log2(max(0.000001,vertexOutputs.vFragmentDepth))*uniforms.logarithmicDepthConstant;\n#endif\n";
    lY.c.IncludesShadersStoreWGSL[HY] || (lY.c.IncludesShadersStoreWGSL[HY] = vY);
    const qY = {
      name: HY,
      shader: vY
    }
  },
  68255: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      skyVertexShaderWGSL: () => CY
    });
    var lY = bY(42448),
      HY = bY(55616),
      vY = bY(55600),
      qY = bY(55609),
      BY = bY(55646),
      VY = bY(55661),
      yY = bY(55650);
    const pY = "skyVertexShader",
      ZY = "attribute position: vec3f;\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\nuniform world: mat4x4f;uniform view: mat4x4f;uniform viewProjection: mat4x4f;\n#ifdef POINTSIZE\nuniform pointSize: f32;\n#endif\nvarying vPositionW: vec3f;\n#ifdef VERTEXCOLOR\nvarying vColor: vec4f;\n#endif\n#include<logDepthDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.position=uniforms.viewProjection*uniforms.world* vec4f(vertexInputs.position,1.0);var worldPos: vec4f=uniforms.world* vec4f(vertexInputs.position,1.0);vertexOutputs.vPositionW= worldPos.xyz;\n#include<clipPlaneVertex>\n#include<logDepthVertex>\n#include<fogVertex>\n#ifdef VERTEXCOLOR\nvertexOutputs.vColor=vertexInputs.color;\n#endif\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    lY.c.ShadersStoreWGSL[pY] || (lY.c.ShadersStoreWGSL[pY] = ZY);
    const fY = [HY.d, vY.c, qY.d, BY.c, VY.d, yY.c];
    for (const oY of fY) lY.c.IncludesShadersStoreWGSL[oY.name] || (lY.c.IncludesShadersStoreWGSL[oY.name] = oY.shader);
    const CY = {
      name: pY,
      shader: ZY
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);