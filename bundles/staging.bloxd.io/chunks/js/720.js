export const id = 720;
export const ids = [720];
export const modules = {
  67232: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      lod3DPixelShaderWGSL: () => uF
    });
    var KF = IF(43316);
    const sF = "lod3DPixelShader",
      AF = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_3d<f32>;uniform lod: f32;uniform slice: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler,0);let textureCoordinates=vec3i(vec2i(fragmentInputs.vUV*vec2f(textureSize.xy)),i32(uniforms.slice));fragmentOutputs.color=textureLoad(textureSampler,textureCoordinates,i32(uniforms.lod));if (uniforms.gamma==0) {fragmentOutputs.color=vec4f(pow(fragmentOutputs.color.rgb,vec3f(GammaEncodePowerApprox)),fragmentOutputs.color.a);}}\n";
    KF.e.ShadersStoreWGSL[sF] || (KF.e.ShadersStoreWGSL[sF] = AF);
    const uF = {
      name: sF,
      shader: AF
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);