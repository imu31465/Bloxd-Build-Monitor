export const id = 417;
export const ids = [417];
export const modules = {
  67283: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      lodPixelShaderWGSL: () => pU
    });
    var nU = eU(43404);
    const FU = "lodPixelShader",
      OU = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_2d<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler);fragmentOutputs.color=textureLoad(textureSampler,vec2u(fragmentInputs.vUV*vec2f(textureSize)),u32(uniforms.lod));if (uniforms.gamma==0) {fragmentOutputs.color=vec4f(pow(fragmentOutputs.color.rgb,vec3f(GammaEncodePowerApprox)),fragmentOutputs.color.a);}}\n";
    nU.e.ShadersStoreWGSL[FU] || (nU.e.ShadersStoreWGSL[FU] = OU);
    const pU = {
      name: FU,
      shader: OU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);