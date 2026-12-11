export const id = 379;
export const ids = [379];
export const modules = {
  64951: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      passPixelShaderWGSL: () => Bx
    });
    var Kx = Hx(41401);
    const rx = "passPixelShader",
      vx = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input.vUV);}";
    Kx.d.ShadersStoreWGSL[rx] || (Kx.d.ShadersStoreWGSL[rx] = vx);
    const Bx = {
      name: rx,
      shader: vx
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);