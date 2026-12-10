export const id = 373;
export const ids = [373];
export const modules = {
  64744: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      lodPixelShaderWGSL: () => Zr
    });
    var mr = or(41233);
    const xr = "lodPixelShader",
      Vr = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_2d<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler);fragmentOutputs.color=textureLoad(textureSampler,vec2u(fragmentInputs.vUV*vec2f(textureSize)),u32(uniforms.lod));if (uniforms.gamma==0) {fragmentOutputs.color=vec4f(pow(fragmentOutputs.color.rgb,vec3f(GammaEncodePowerApprox)),fragmentOutputs.color.a);}}\n";
    mr.b.ShadersStoreWGSL[xr] || (mr.b.ShadersStoreWGSL[xr] = Vr);
    const Zr = {
      name: xr,
      shader: Vr
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);