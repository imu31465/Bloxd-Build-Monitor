export const id = 405;
export const ids = [405];
export const modules = {
  67220: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      lodPixelShaderWGSL: () => wk
    });
    var Xk = Ck(44045);
    const Sk = "lodPixelShader",
      Tk = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_2d<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler);fragmentOutputs.color=textureLoad(textureSampler,vec2u(fragmentInputs.vUV*vec2f(textureSize)),u32(uniforms.lod));if (uniforms.gamma==0) {fragmentOutputs.color=vec4f(pow(fragmentOutputs.color.rgb,vec3f(GammaEncodePowerApprox)),fragmentOutputs.color.a);}}\n";
    Xk.b.ShadersStoreWGSL[Sk] || (Xk.b.ShadersStoreWGSL[Sk] = Tk);
    const wk = {
      name: Sk,
      shader: Tk
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);