export const id = 421;
export const ids = [421];
export const modules = {
  67602: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      passPixelShaderWGSL: () => EI
    });
    var pI = iI(43466);
    const rI = "passPixelShader",
      mI = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input.vUV);}";
    pI.b.ShadersStoreWGSL[rI] || (pI.b.ShadersStoreWGSL[rI] = mI);
    const EI = {
      name: rI,
      shader: mI
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);