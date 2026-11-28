export const id = 689;
export const ids = [689];
export const modules = {
  64838: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      passPixelShaderWGSL: () => Wt
    });
    var dt = bt(41674);
    const qt = "passPixelShader",
      Kt = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input.vUV);}";
    dt.b.ShadersStoreWGSL[qt] || (dt.b.ShadersStoreWGSL[qt] = Kt);
    const Wt = {
      name: qt,
      shader: Kt
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);