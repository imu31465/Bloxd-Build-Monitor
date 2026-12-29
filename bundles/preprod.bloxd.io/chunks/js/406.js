export const id = 406;
export const ids = [406];
export const modules = {
  67224: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      passPixelShaderWGSL: () => wk
    });
    var Xk = Ck(44045);
    const Sk = "passPixelShader",
      Tk = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input.vUV);}";
    Xk.b.ShadersStoreWGSL[Sk] || (Xk.b.ShadersStoreWGSL[Sk] = Tk);
    const wk = {
      name: Sk,
      shader: Tk
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);