export const id = 385;
export const ids = [385];
export const modules = {
  64923: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      lod3DPixelShaderWGSL: () => xT
    });
    var dT = NT(41167);
    const yT = "lod3DPixelShader",
      rT = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_3d<f32>;uniform lod: f32;uniform slice: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler,0);let textureCoordinates=vec3i(vec2i(fragmentInputs.vUV*vec2f(textureSize.xy)),i32(uniforms.slice));fragmentOutputs.color=textureLoad(textureSampler,textureCoordinates,i32(uniforms.lod));if (uniforms.gamma==0) {fragmentOutputs.color=vec4f(pow(fragmentOutputs.color.rgb,vec3f(GammaEncodePowerApprox)),fragmentOutputs.color.a);}}\n";
    dT.e.ShadersStoreWGSL[yT] || (dT.e.ShadersStoreWGSL[yT] = rT);
    const xT = {
      name: yT,
      shader: rT
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);