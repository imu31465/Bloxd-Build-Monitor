export const id = 387;
export const ids = [387];
export const modules = {
  64935: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      lodPixelShaderWGSL: () => xT
    });
    var dT = NT(41167);
    const yT = "lodPixelShader",
      rT = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_2d<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler);fragmentOutputs.color=textureLoad(textureSampler,vec2u(fragmentInputs.vUV*vec2f(textureSize)),u32(uniforms.lod));if (uniforms.gamma==0) {fragmentOutputs.color=vec4f(pow(fragmentOutputs.color.rgb,vec3f(GammaEncodePowerApprox)),fragmentOutputs.color.a);}}\n";
    dT.e.ShadersStoreWGSL[yT] || (dT.e.ShadersStoreWGSL[yT] = rT);
    const xT = {
      name: yT,
      shader: rT
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);