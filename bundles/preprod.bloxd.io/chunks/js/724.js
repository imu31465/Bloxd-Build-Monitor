export const id = 724;
export const ids = [724];
export const modules = {
  67520: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      passPixelShaderWGSL: () => pU
    });
    var tU = FU(43635);
    const aU = "passPixelShader",
      gU = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input.vUV);}";
    tU.b.ShadersStoreWGSL[aU] || (tU.b.ShadersStoreWGSL[aU] = gU);
    const pU = {
      name: aU,
      shader: gU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);