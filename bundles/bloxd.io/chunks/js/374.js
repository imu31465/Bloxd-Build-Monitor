export const id = 374;
export const ids = [374];
export const modules = {
  64936: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      passPixelShaderWGSL: () => nf
    });
    var bf = If(41197);
    const ef = "passPixelShader",
      Lf = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input.vUV);}";
    bf.b.ShadersStoreWGSL[ef] || (bf.b.ShadersStoreWGSL[ef] = Lf);
    const nf = {
      name: ef,
      shader: Lf
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);