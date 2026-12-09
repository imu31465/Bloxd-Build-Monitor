export const id = 736;
export const ids = [736];
export const modules = {
  68612: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      lodPixelShaderWGSL: () => bt
    });
    var Lt = ht(44701);
    const Rt = "lodPixelShader",
      At = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_2d<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler);fragmentOutputs.color=textureLoad(textureSampler,vec2u(fragmentInputs.vUV*vec2f(textureSize)),u32(uniforms.lod));if (uniforms.gamma==0) {fragmentOutputs.color=vec4f(pow(fragmentOutputs.color.rgb,vec3f(GammaEncodePowerApprox)),fragmentOutputs.color.a);}}\n";
    Lt.d.ShadersStoreWGSL[Rt] || (Lt.d.ShadersStoreWGSL[Rt] = At);
    const bt = {
      name: Rt,
      shader: At
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);