export const id = 704;
export const ids = [704];
export const modules = {
  65675: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      passPixelShaderWGSL: () => Cr
    });
    var pr = tr(42634);
    const sr = "passPixelShader",
      Kr = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input.vUV);}";
    pr.b.ShadersStoreWGSL[sr] || (pr.b.ShadersStoreWGSL[sr] = Kr);
    const Cr = {
      name: sr,
      shader: Kr
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);