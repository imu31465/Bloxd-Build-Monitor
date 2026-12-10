export const id = 737;
export const ids = [737];
export const modules = {
  68421: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      passPixelShaderWGSL: () => Es
    });
    var us = Gs(44377);
    const ns = "passPixelShader",
      cs = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input.vUV);}";
    us.e.ShadersStoreWGSL[ns] || (us.e.ShadersStoreWGSL[ns] = cs);
    const Es = {
      name: ns,
      shader: cs
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);