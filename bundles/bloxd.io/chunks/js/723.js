export const id = 723;
export const ids = [723];
export const modules = {
  67345: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      passPixelShaderWGSL: () => Ps
    });
    var ks = ts(43442);
    const os = "passPixelShader",
      Es = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input.vUV);}";
    ks.e.ShadersStoreWGSL[os] || (ks.e.ShadersStoreWGSL[os] = Es);
    const Ps = {
      name: os,
      shader: Es
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);