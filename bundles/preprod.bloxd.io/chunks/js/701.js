export const id = 701;
export const ids = [701];
export const modules = {
  65893: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      lod3DPixelShaderWGSL: () => WF
    });
    var HF = pF(42669);
    const oF = "lod3DPixelShader",
      vF = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_3d<f32>;uniform lod: f32;uniform slice: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler,0);let textureCoordinates=vec3i(vec2i(fragmentInputs.vUV*vec2f(textureSize.xy)),i32(uniforms.slice));fragmentOutputs.color=textureLoad(textureSampler,textureCoordinates,i32(uniforms.lod));if (uniforms.gamma==0) {fragmentOutputs.color=vec4f(pow(fragmentOutputs.color.rgb,vec3f(GammaEncodePowerApprox)),fragmentOutputs.color.a);}}\n";
    HF.c.ShadersStoreWGSL[oF] || (HF.c.ShadersStoreWGSL[oF] = vF);
    const WF = {
      name: oF,
      shader: vF
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);