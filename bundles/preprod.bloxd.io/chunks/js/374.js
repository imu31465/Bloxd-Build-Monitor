export const id = 374;
export const ids = [374];
export const modules = {
  64750: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      passPixelShaderWGSL: () => Zr
    });
    var mr = or(41233);
    const xr = "passPixelShader",
      Vr = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input.vUV);}";
    mr.b.ShadersStoreWGSL[xr] || (mr.b.ShadersStoreWGSL[xr] = Vr);
    const Zr = {
      name: xr,
      shader: Vr
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);