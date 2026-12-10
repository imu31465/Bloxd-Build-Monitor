export const id = 366;
export const ids = [366];
export const modules = {
  64884: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      postprocessVertexShaderWGSL: () => nf
    });
    var bf = If(41197);
    const ef = "postprocessVertexShader",
      Lf = "attribute position: vec2<f32>;uniform scale: vec2<f32>;varying vUV: vec2<f32>;const madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vUV=(vertexInputs.position*madd+madd)*uniforms.scale;vertexOutputs.position=vec4(vertexInputs.position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    bf.b.ShadersStoreWGSL[ef] || (bf.b.ShadersStoreWGSL[ef] = Lf);
    const nf = {
      name: ef,
      shader: Lf
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);