export const id = 394;
export const ids = [394];
export const modules = {
  65913: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      postprocessVertexShaderWGSL: () => nO
    });
    var kO = EO(42085);
    const LO = "postprocessVertexShader",
      zO = "attribute position: vec2<f32>;uniform scale: vec2<f32>;varying vUV: vec2<f32>;const madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vUV=(vertexInputs.position*madd+madd)*uniforms.scale;vertexOutputs.position=vec4(vertexInputs.position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    kO.e.ShadersStoreWGSL[LO] || (kO.e.ShadersStoreWGSL[LO] = zO);
    const nO = {
      name: LO,
      shader: zO
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);