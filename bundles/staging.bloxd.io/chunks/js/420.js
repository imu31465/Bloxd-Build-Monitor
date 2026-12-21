export const id = 420;
export const ids = [420];
export const modules = {
  66989: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      lodPixelShaderWGSL: () => wk
    });
    var rk = jk(43187);
    const Yk = "lodPixelShader",
      Qk = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_2d<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler);fragmentOutputs.color=textureLoad(textureSampler,vec2u(fragmentInputs.vUV*vec2f(textureSize)),u32(uniforms.lod));if (uniforms.gamma==0) {fragmentOutputs.color=vec4f(pow(fragmentOutputs.color.rgb,vec3f(GammaEncodePowerApprox)),fragmentOutputs.color.a);}}\n";
    rk.e.ShadersStoreWGSL[Yk] || (rk.e.ShadersStoreWGSL[Yk] = Qk);
    const wk = {
      name: Yk,
      shader: Qk
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);