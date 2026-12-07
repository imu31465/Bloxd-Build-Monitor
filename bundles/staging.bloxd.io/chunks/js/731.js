export const id = 731;
export const ids = [731];
export const modules = {
  68235: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      passPixelShaderWGSL: () => Sb
    });
    var Yb = Qb(44028);
    const Vb = "passPixelShader",
      Hb = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input.vUV);}";
    Yb.e.ShadersStoreWGSL[Vb] || (Yb.e.ShadersStoreWGSL[Vb] = Hb);
    const Sb = {
      name: Vb,
      shader: Hb
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);