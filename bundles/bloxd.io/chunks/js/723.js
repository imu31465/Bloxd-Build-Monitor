export const id = 723;
export const ids = [723];
export const modules = {
  67472: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      passPixelShaderWGSL: () => bs
    });
    var Ps = qs(43379);
    const as = "passPixelShader",
      Ys = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input.vUV);}";
    Ps.e.ShadersStoreWGSL[as] || (Ps.e.ShadersStoreWGSL[as] = Ys);
    const bs = {
      name: as,
      shader: Ys
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);