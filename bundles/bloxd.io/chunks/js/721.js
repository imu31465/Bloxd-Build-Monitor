export const id = 721;
export const ids = [721];
export const modules = {
  67500: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      lod3DPixelShaderWGSL: () => pU
    });
    var tU = FU(43635);
    const aU = "lod3DPixelShader",
      gU = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_3d<f32>;uniform lod: f32;uniform slice: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler,0);let textureCoordinates=vec3i(vec2i(fragmentInputs.vUV*vec2f(textureSize.xy)),i32(uniforms.slice));fragmentOutputs.color=textureLoad(textureSampler,textureCoordinates,i32(uniforms.lod));if (uniforms.gamma==0) {fragmentOutputs.color=vec4f(pow(fragmentOutputs.color.rgb,vec3f(GammaEncodePowerApprox)),fragmentOutputs.color.a);}}\n";
    tU.b.ShadersStoreWGSL[aU] || (tU.b.ShadersStoreWGSL[aU] = gU);
    const pU = {
      name: aU,
      shader: gU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);