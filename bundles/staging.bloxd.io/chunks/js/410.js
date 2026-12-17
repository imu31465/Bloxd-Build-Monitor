export const id = 410;
export const ids = [410];
export const modules = {
  67236: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      postprocessVertexShaderWGSL: () => pU
    });
    var nU = eU(43404);
    const FU = "postprocessVertexShader",
      OU = "attribute position: vec2<f32>;uniform scale: vec2<f32>;varying vUV: vec2<f32>;const madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vUV=(vertexInputs.position*madd+madd)*uniforms.scale;vertexOutputs.position=vec4(vertexInputs.position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    nU.e.ShadersStoreWGSL[FU] || (nU.e.ShadersStoreWGSL[FU] = OU);
    const pU = {
      name: FU,
      shader: OU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);