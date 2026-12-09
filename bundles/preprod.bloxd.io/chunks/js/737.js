export const id = 737;
export const ids = [737];
export const modules = {
  68621: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      passPixelShaderWGSL: () => bt
    });
    var Lt = ht(44701);
    const Rt = "passPixelShader",
      At = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input.vUV);}";
    Lt.d.ShadersStoreWGSL[Rt] || (Lt.d.ShadersStoreWGSL[Rt] = At);
    const bt = {
      name: Rt,
      shader: At
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);