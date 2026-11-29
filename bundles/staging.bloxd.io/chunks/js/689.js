export const id = 689;
export const ids = [689];
export const modules = {
  64961: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      passPixelShaderWGSL: () => AX
    });
    var fX = CX(41826);
    const aX = "passPixelShader",
      nX = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input.vUV);}";
    fX.d.ShadersStoreWGSL[aX] || (fX.d.ShadersStoreWGSL[aX] = nX);
    const AX = {
      name: aX,
      shader: nX
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);