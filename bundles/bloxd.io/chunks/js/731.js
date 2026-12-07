export const id = 731;
export const ids = [731];
export const modules = {
  67813: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      passPixelShaderWGSL: () => bx
    });
    var Zx = gx(43975);
    const Px = "passPixelShader",
      Ux = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input.vUV);}";
    Zx.e.ShadersStoreWGSL[Px] || (Zx.e.ShadersStoreWGSL[Px] = Ux);
    const bx = {
      name: Px,
      shader: Ux
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);