export const id = 736;
export const ids = [736];
export const modules = {
  68727: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      lodPixelShaderWGSL: () => uN
    });
    var tN = eN(44633);
    const ON = "lodPixelShader",
      VN = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_2d<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler);fragmentOutputs.color=textureLoad(textureSampler,vec2u(fragmentInputs.vUV*vec2f(textureSize)),u32(uniforms.lod));if (uniforms.gamma==0) {fragmentOutputs.color=vec4f(pow(fragmentOutputs.color.rgb,vec3f(GammaEncodePowerApprox)),fragmentOutputs.color.a);}}\n";
    tN.d.ShadersStoreWGSL[ON] || (tN.d.ShadersStoreWGSL[ON] = VN);
    const uN = {
      name: ON,
      shader: VN
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);