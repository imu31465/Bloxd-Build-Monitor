export const id = 694;
export const ids = [694];
export const modules = {
  65662: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      passPixelShaderWGSL: () => cx
    });
    var rx = Ox(42569);
    const Kx = "passPixelShader",
      hx = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input.vUV);}";
    rx.d.ShadersStoreWGSL[Kx] || (rx.d.ShadersStoreWGSL[Kx] = hx);
    const cx = {
      name: Kx,
      shader: hx
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);