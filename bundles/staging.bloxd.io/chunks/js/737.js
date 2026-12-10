export const id = 737;
export const ids = [737];
export const modules = {
  68735: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      passPixelShaderWGSL: () => uN
    });
    var tN = eN(44633);
    const ON = "passPixelShader",
      VN = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input.vUV);}";
    tN.d.ShadersStoreWGSL[ON] || (tN.d.ShadersStoreWGSL[ON] = VN);
    const uN = {
      name: ON,
      shader: VN
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);