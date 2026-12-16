export const id = 421;
export const ids = [421];
export const modules = {
  67082: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      passPixelShaderWGSL: () => jw
    });
    var Fw = Uw(42936);
    const Dw = "passPixelShader",
      uw = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input.vUV);}";
    Fw.d.ShadersStoreWGSL[Dw] || (Fw.d.ShadersStoreWGSL[Dw] = uw);
    const jw = {
      name: Dw,
      shader: uw
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);