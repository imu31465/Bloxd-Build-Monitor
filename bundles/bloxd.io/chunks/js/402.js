export const id = 402;
export const ids = [402];
export const modules = {
  66430: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      passPixelShaderWGSL: () => qY
    });
    var lY = bY(42448);
    const HY = "passPixelShader",
      vY = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input.vUV);}";
    lY.c.ShadersStoreWGSL[HY] || (lY.c.ShadersStoreWGSL[HY] = vY);
    const qY = {
      name: HY,
      shader: vY
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);