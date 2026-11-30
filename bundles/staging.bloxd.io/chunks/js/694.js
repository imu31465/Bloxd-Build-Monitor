export const id = 694;
export const ids = [694];
export const modules = {
  65342: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      passPixelShaderWGSL: () => Ks
    });
    var Ts = fs(42261);
    const ws = "passPixelShader",
      Ds = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input.vUV);}";
    Ts.d.ShadersStoreWGSL[ws] || (Ts.d.ShadersStoreWGSL[ws] = Ds);
    const Ks = {
      name: ws,
      shader: Ds
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);