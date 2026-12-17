export const id = 418;
export const ids = [418];
export const modules = {
  67288: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      passPixelShaderWGSL: () => pU
    });
    var nU = eU(43404);
    const FU = "passPixelShader",
      OU = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input.vUV);}";
    nU.e.ShadersStoreWGSL[FU] || (nU.e.ShadersStoreWGSL[FU] = OU);
    const pU = {
      name: FU,
      shader: OU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);