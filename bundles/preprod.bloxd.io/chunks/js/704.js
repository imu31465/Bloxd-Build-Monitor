export const id = 704;
export const ids = [704];
export const modules = {
  65908: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      passPixelShaderWGSL: () => WF
    });
    var HF = pF(42669);
    const oF = "passPixelShader",
      vF = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input.vUV);}";
    HF.c.ShadersStoreWGSL[oF] || (HF.c.ShadersStoreWGSL[oF] = vF);
    const WF = {
      name: oF,
      shader: vF
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);