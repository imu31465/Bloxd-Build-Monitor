export const id = 402;
export const ids = [402];
export const modules = {
  66126: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      passPixelShaderWGSL: () => Op
    });
    var Zp = gp(42170);
    const Tp = "passPixelShader",
      zp = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input.vUV);}";
    Zp.d.ShadersStoreWGSL[Tp] || (Zp.d.ShadersStoreWGSL[Tp] = zp);
    const Op = {
      name: Tp,
      shader: zp
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);