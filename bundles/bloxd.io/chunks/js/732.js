export const id = 732;
export const ids = [732];
export const modules = {
  68361: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      lodPixelShaderWGSL: () => Re
    });
    var le = je(44284);
    const Me = "lodPixelShader",
      ae = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_2d<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler);fragmentOutputs.color=textureLoad(textureSampler,vec2u(fragmentInputs.vUV*vec2f(textureSize)),u32(uniforms.lod));if (uniforms.gamma==0) {fragmentOutputs.color=vec4f(pow(fragmentOutputs.color.rgb,vec3f(GammaEncodePowerApprox)),fragmentOutputs.color.a);}}\n";
    le.d.ShadersStoreWGSL[Me] || (le.d.ShadersStoreWGSL[Me] = ae);
    const Re = {
      name: Me,
      shader: ae
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);