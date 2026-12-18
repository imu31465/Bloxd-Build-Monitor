export const id = 413;
export const ids = [413];
export const modules = {
  66636: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      postprocessVertexShaderWGSL: () => Ye
    });
    var Me = Ne(42965);
    const qe = "postprocessVertexShader",
      ye = "attribute position: vec2<f32>;uniform scale: vec2<f32>;varying vUV: vec2<f32>;const madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vUV=(vertexInputs.position*madd+madd)*uniforms.scale;vertexOutputs.position=vec4(vertexInputs.position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    Me.e.ShadersStoreWGSL[qe] || (Me.e.ShadersStoreWGSL[qe] = ye);
    const Ye = {
      name: qe,
      shader: ye
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);