export const id = 689;
export const ids = [689];
export const modules = {
  65060: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      passPixelShaderWGSL: () => WJ
    });
    var eJ = cJ(41811);
    const sJ = "passPixelShader",
      nJ = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input.vUV);}";
    eJ.c.ShadersStoreWGSL[sJ] || (eJ.c.ShadersStoreWGSL[sJ] = nJ);
    const WJ = {
      name: sJ,
      shader: nJ
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);