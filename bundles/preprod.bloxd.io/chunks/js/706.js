export const id = 706;
export const ids = [706];
export const modules = {
  66054: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      passPixelShaderWGSL: () => IV
    });
    var tV = PV(43189);
    const pV = "passPixelShader",
      fV = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input.vUV);}";
    tV.d.ShadersStoreWGSL[pV] || (tV.d.ShadersStoreWGSL[pV] = fV);
    const IV = {
      name: pV,
      shader: fV
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);