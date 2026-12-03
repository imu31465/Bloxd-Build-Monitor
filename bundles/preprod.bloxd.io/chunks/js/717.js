export const id = 717;
export const ids = [717];
export const modules = {
  67464: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      postprocessVertexShaderWGSL: () => pU
    });
    var tU = FU(43635);
    const aU = "postprocessVertexShader",
      gU = "attribute position: vec2<f32>;uniform scale: vec2<f32>;varying vUV: vec2<f32>;const madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vUV=(vertexInputs.position*madd+madd)*uniforms.scale;vertexOutputs.position=vec4(vertexInputs.position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    tU.b.ShadersStoreWGSL[aU] || (tU.b.ShadersStoreWGSL[aU] = gU);
    const pU = {
      name: aU,
      shader: gU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);