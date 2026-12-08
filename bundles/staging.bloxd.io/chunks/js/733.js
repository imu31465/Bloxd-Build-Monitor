export const id = 733;
export const ids = [733];
export const modules = {
  68435: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      passPixelShaderWGSL: () => SP
    });
    var AP = RP(44399);
    const fP = "passPixelShader",
      sP = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input.vUV);}";
    AP.c.ShadersStoreWGSL[fP] || (AP.c.ShadersStoreWGSL[fP] = sP);
    const SP = {
      name: fP,
      shader: sP
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);