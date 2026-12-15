export const id = 402;
export const ids = [402];
export const modules = {
  65971: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      passPixelShaderWGSL: () => nO
    });
    var kO = EO(42085);
    const LO = "passPixelShader",
      zO = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input.vUV);}";
    kO.e.ShadersStoreWGSL[LO] || (kO.e.ShadersStoreWGSL[LO] = zO);
    const nO = {
      name: LO,
      shader: zO
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);