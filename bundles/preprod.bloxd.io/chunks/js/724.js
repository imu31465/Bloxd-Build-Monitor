export const id = 724;
export const ids = [724];
export const modules = {
  67290: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      passPixelShaderWGSL: () => eI
    });
    var WI = sI(43483);
    const QI = "passPixelShader",
      TI = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input.vUV);}";
    WI.d.ShadersStoreWGSL[QI] || (WI.d.ShadersStoreWGSL[QI] = TI);
    const eI = {
      name: QI,
      shader: TI
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);