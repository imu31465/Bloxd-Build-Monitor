export const id = 420;
export const ids = [420];
export const modules = {
  67080: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      lodPixelShaderWGSL: () => jw
    });
    var Fw = Uw(42936);
    const Dw = "lodPixelShader",
      uw = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_2d<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler);fragmentOutputs.color=textureLoad(textureSampler,vec2u(fragmentInputs.vUV*vec2f(textureSize)),u32(uniforms.lod));if (uniforms.gamma==0) {fragmentOutputs.color=vec4f(pow(fragmentOutputs.color.rgb,vec3f(GammaEncodePowerApprox)),fragmentOutputs.color.a);}}\n";
    Fw.d.ShadersStoreWGSL[Dw] || (Fw.d.ShadersStoreWGSL[Dw] = uw);
    const jw = {
      name: Dw,
      shader: uw
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);