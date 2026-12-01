export const id = 703;
export const ids = [703];
export const modules = {
  65902: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      lodPixelShaderWGSL: () => WF
    });
    var HF = pF(42669);
    const oF = "lodPixelShader",
      vF = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_2d<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler);fragmentOutputs.color=textureLoad(textureSampler,vec2u(fragmentInputs.vUV*vec2f(textureSize)),u32(uniforms.lod));if (uniforms.gamma==0) {fragmentOutputs.color=vec4f(pow(fragmentOutputs.color.rgb,vec3f(GammaEncodePowerApprox)),fragmentOutputs.color.a);}}\n";
    HF.c.ShadersStoreWGSL[oF] || (HF.c.ShadersStoreWGSL[oF] = vF);
    const WF = {
      name: oF,
      shader: vF
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);