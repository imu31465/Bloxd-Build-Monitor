export const id = 732;
export const ids = [732];
export const modules = {
  68430: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      lodPixelShaderWGSL: () => SP
    });
    var AP = RP(44399);
    const fP = "lodPixelShader",
      sP = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_2d<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler);fragmentOutputs.color=textureLoad(textureSampler,vec2u(fragmentInputs.vUV*vec2f(textureSize)),u32(uniforms.lod));if (uniforms.gamma==0) {fragmentOutputs.color=vec4f(pow(fragmentOutputs.color.rgb,vec3f(GammaEncodePowerApprox)),fragmentOutputs.color.a);}}\n";
    AP.c.ShadersStoreWGSL[fP] || (AP.c.ShadersStoreWGSL[fP] = sP);
    const SP = {
      name: fP,
      shader: sP
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);