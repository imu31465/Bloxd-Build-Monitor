export const id = 380;
export const ids = [380];
export const modules = {
  64894: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      postprocessVertexShaderWGSL: () => xT
    });
    var dT = NT(41167);
    const yT = "postprocessVertexShader",
      rT = "attribute position: vec2<f32>;uniform scale: vec2<f32>;varying vUV: vec2<f32>;const madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vUV=(vertexInputs.position*madd+madd)*uniforms.scale;vertexOutputs.position=vec4(vertexInputs.position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    dT.e.ShadersStoreWGSL[yT] || (dT.e.ShadersStoreWGSL[yT] = rT);
    const xT = {
      name: yT,
      shader: rT
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);