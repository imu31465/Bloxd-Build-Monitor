export const id = 697;
export const ids = [697];
export const modules = {
  66140: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      postprocessVertexShaderWGSL: () => Ne
    });
    var Be = Pe(42872);
    const fe = "postprocessVertexShader",
      Ee = "attribute position: vec2<f32>;uniform scale: vec2<f32>;varying vUV: vec2<f32>;const madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vUV=(vertexInputs.position*madd+madd)*uniforms.scale;vertexOutputs.position=vec4(vertexInputs.position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    Be.d.ShadersStoreWGSL[fe] || (Be.d.ShadersStoreWGSL[fe] = Ee);
    const Ne = {
      name: fe,
      shader: Ee
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);