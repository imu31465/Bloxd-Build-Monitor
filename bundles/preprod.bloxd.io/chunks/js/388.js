export const id = 388;
export const ids = [388];
export const modules = {
  64941: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      passPixelShaderWGSL: () => xT
    });
    var dT = NT(41167);
    const yT = "passPixelShader",
      rT = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input.vUV);}";
    dT.e.ShadersStoreWGSL[yT] || (dT.e.ShadersStoreWGSL[yT] = rT);
    const xT = {
      name: yT,
      shader: rT
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);