export const id = 681;
export const ids = [681];
export const modules = {
  56077: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ne
    });
    var Be = Pe(42872);
    const fe = "clipPlaneVertex",
      Ee = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nvertexOutputs.fClipDistance4=dot(worldPos,uniforms.vClipPlane4);\n#endif\n#ifdef CLIPPLANE5\nvertexOutputs.fClipDistance5=dot(worldPos,uniforms.vClipPlane5);\n#endif\n#ifdef CLIPPLANE6\nvertexOutputs.fClipDistance6=dot(worldPos,uniforms.vClipPlane6);\n#endif\n";
    Be.d.IncludesShadersStoreWGSL[fe] || (Be.d.IncludesShadersStoreWGSL[fe] = Ee);
    const Ne = {
      name: fe,
      shader: Ee
    }
  },
  55980: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ne
    });
    var Be = Pe(42872);
    const fe = "clipPlaneVertexDeclaration",
      Ee = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nuniform vClipPlane4: vec4<f32>;varying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nuniform vClipPlane5: vec4<f32>;varying fClipDistance5: f32;\n#endif\n#ifdef CLIPPLANE6\nuniform vClipPlane6: vec4<f32>;varying fClipDistance6: f32;\n#endif\n";
    Be.d.IncludesShadersStoreWGSL[fe] || (Be.d.IncludesShadersStoreWGSL[fe] = Ee);
    const Ne = {
      name: fe,
      shader: Ee
    }
  },
  56083: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ne
    });
    var Be = Pe(42872);
    const fe = "fogVertex",
      Ee = "#ifdef FOG\n#ifdef SCENE_UBO\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#else\nvertexOutputs.vFogDistance=(uniforms.view*worldPos).xyz;\n#endif\n#endif\n";
    Be.d.IncludesShadersStoreWGSL[fe] || (Be.d.IncludesShadersStoreWGSL[fe] = Ee);
    const Ne = {
      name: fe,
      shader: Ee
    }
  },
  55989: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ne
    });
    var Be = Pe(42872);
    const fe = "fogVertexDeclaration",
      Ee = "#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n";
    Be.d.IncludesShadersStoreWGSL[fe] || (Be.d.IncludesShadersStoreWGSL[fe] = Ee);
    const Ne = {
      name: fe,
      shader: Ee
    }
  },
  56006: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ne
    });
    var Be = Pe(42872);
    const fe = "logDepthDeclaration",
      Ee = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
    Be.d.IncludesShadersStoreWGSL[fe] || (Be.d.IncludesShadersStoreWGSL[fe] = Ee);
    const Ne = {
      name: fe,
      shader: Ee
    }
  },
  56101: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ne
    });
    var Be = Pe(42872);
    const fe = "logDepthVertex",
      Ee = "#ifdef LOGARITHMICDEPTH\nvertexOutputs.vFragmentDepth=1.0+vertexOutputs.position.w;vertexOutputs.position.z=log2(max(0.000001,vertexOutputs.vFragmentDepth))*uniforms.logarithmicDepthConstant;\n#endif\n";
    Be.d.IncludesShadersStoreWGSL[fe] || (Be.d.IncludesShadersStoreWGSL[fe] = Ee);
    const Ne = {
      name: fe,
      shader: Ee
    }
  },
  66077: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      skyVertexShaderWGSL: () => ie
    });
    var Be = Pe(42872),
      fe = Pe(56006),
      Ee = Pe(55980),
      Ne = Pe(55989),
      Qe = Pe(56077),
      Fe = Pe(56101),
      ge = Pe(56083);
    const Ue = "skyVertexShader",
      Ke = "attribute position: vec3f;\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\nuniform world: mat4x4f;uniform view: mat4x4f;uniform viewProjection: mat4x4f;\n#ifdef POINTSIZE\nuniform pointSize: f32;\n#endif\nvarying vPositionW: vec3f;\n#ifdef VERTEXCOLOR\nvarying vColor: vec4f;\n#endif\n#include<logDepthDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.position=uniforms.viewProjection*uniforms.world* vec4f(vertexInputs.position,1.0);var worldPos: vec4f=uniforms.world* vec4f(vertexInputs.position,1.0);vertexOutputs.vPositionW= worldPos.xyz;\n#include<clipPlaneVertex>\n#include<logDepthVertex>\n#include<fogVertex>\n#ifdef VERTEXCOLOR\nvertexOutputs.vColor=vertexInputs.color;\n#endif\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    Be.d.ShadersStoreWGSL[Ue] || (Be.d.ShadersStoreWGSL[Ue] = Ke);
    const ke = [fe.e, Ee.e, Ne.e, Qe.d, Fe.c, ge.b];
    for (const de of ke) Be.d.IncludesShadersStoreWGSL[de.name] || (Be.d.IncludesShadersStoreWGSL[de.name] = de.shader);
    const ie = {
      name: Ue,
      shader: Ke
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);