export const id = 421;
export const ids = [421];
export const modules = {
  66712: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      passPixelShaderWGSL: () => Ye
    });
    var Me = Ne(42965);
    const qe = "passPixelShader",
      ye = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input.vUV);}";
    Me.e.ShadersStoreWGSL[qe] || (Me.e.ShadersStoreWGSL[qe] = ye);
    const Ye = {
      name: qe,
      shader: ye
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);