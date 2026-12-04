export const id = 722;
export const ids = [722];
export const modules = {
  67249: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      lodPixelShaderWGSL: () => uF
    });
    var KF = IF(43316);
    const sF = "lodPixelShader",
      AF = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_2d<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler);fragmentOutputs.color=textureLoad(textureSampler,vec2u(fragmentInputs.vUV*vec2f(textureSize)),u32(uniforms.lod));if (uniforms.gamma==0) {fragmentOutputs.color=vec4f(pow(fragmentOutputs.color.rgb,vec3f(GammaEncodePowerApprox)),fragmentOutputs.color.a);}}\n";
    KF.e.ShadersStoreWGSL[sF] || (KF.e.ShadersStoreWGSL[sF] = AF);
    const uF = {
      name: sF,
      shader: AF
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);