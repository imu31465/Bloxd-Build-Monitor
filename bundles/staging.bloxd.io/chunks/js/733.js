export const id = 733;
export const ids = [733];
export const modules = {
  68370: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      passPixelShaderWGSL: () => Re
    });
    var le = je(44284);
    const Me = "passPixelShader",
      ae = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input.vUV);}";
    le.d.ShadersStoreWGSL[Me] || (le.d.ShadersStoreWGSL[Me] = ae);
    const Re = {
      name: Me,
      shader: ae
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);