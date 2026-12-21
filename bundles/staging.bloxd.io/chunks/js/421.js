export const id = 421;
export const ids = [421];
export const modules = {
  66993: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      passPixelShaderWGSL: () => wk
    });
    var rk = jk(43187);
    const Yk = "passPixelShader",
      Qk = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input.vUV);}";
    rk.e.ShadersStoreWGSL[Yk] || (rk.e.ShadersStoreWGSL[Yk] = Qk);
    const wk = {
      name: Yk,
      shader: Qk
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);