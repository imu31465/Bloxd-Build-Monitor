export const id = 414;
export const ids = [414];
export const modules = {
  67119: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      lodPixelShaderWGSL: () => xD
    });
    var kD = FD(43135);
    const sD = "lodPixelShader",
      UD = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_2d<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler);fragmentOutputs.color=textureLoad(textureSampler,vec2u(fragmentInputs.vUV*vec2f(textureSize)),u32(uniforms.lod));if (uniforms.gamma==0) {fragmentOutputs.color=vec4f(pow(fragmentOutputs.color.rgb,vec3f(GammaEncodePowerApprox)),fragmentOutputs.color.a);}}\n";
    kD.b.ShadersStoreWGSL[sD] || (kD.b.ShadersStoreWGSL[sD] = UD);
    const xD = {
      name: sD,
      shader: UD
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);