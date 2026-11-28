export const id = 688;
export const ids = [688];
export const modules = {
  64832: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      lodPixelShaderWGSL: () => Wt
    });
    var dt = bt(41674);
    const qt = "lodPixelShader",
      Kt = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_2d<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler);fragmentOutputs.color=textureLoad(textureSampler,vec2u(fragmentInputs.vUV*vec2f(textureSize)),u32(uniforms.lod));if (uniforms.gamma==0) {fragmentOutputs.color=vec4f(pow(fragmentOutputs.color.rgb,vec3f(GammaEncodePowerApprox)),fragmentOutputs.color.a);}}\n";
    dt.b.ShadersStoreWGSL[qt] || (dt.b.ShadersStoreWGSL[qt] = Kt);
    const Wt = {
      name: qt,
      shader: Kt
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);