export const id = 418;
export const ids = [418];
export const modules = {
  67255: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      passPixelShaderWGSL: () => IO
    });
    var TO = MO(43051);
    const SO = "passPixelShader",
      HO = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input.vUV);}";
    TO.e.ShadersStoreWGSL[SO] || (TO.e.ShadersStoreWGSL[SO] = HO);
    const IO = {
      name: SO,
      shader: HO
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);