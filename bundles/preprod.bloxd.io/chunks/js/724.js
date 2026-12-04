export const id = 724;
export const ids = [724];
export const modules = {
  67359: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      passPixelShaderWGSL: () => Ys
    });
    var fs = xs(43583);
    const Bs = "passPixelShader",
      Gs = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input.vUV);}";
    fs.d.ShadersStoreWGSL[Bs] || (fs.d.ShadersStoreWGSL[Bs] = Gs);
    const Ys = {
      name: Bs,
      shader: Gs
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);