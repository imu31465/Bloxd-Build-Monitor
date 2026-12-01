export const id = 704;
export const ids = [704];
export const modules = {
  66186: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      passPixelShaderWGSL: () => Ne
    });
    var Be = Pe(42872);
    const fe = "passPixelShader",
      Ee = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input.vUV);}";
    Be.d.ShadersStoreWGSL[fe] || (Be.d.ShadersStoreWGSL[fe] = Ee);
    const Ne = {
      name: fe,
      shader: Ee
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);