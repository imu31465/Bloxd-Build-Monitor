export const id = 723;
export const ids = [723];
export const modules = {
  67285: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      lodPixelShaderWGSL: () => eI
    });
    var WI = sI(43483);
    const QI = "lodPixelShader",
      TI = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_2d<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler);fragmentOutputs.color=textureLoad(textureSampler,vec2u(fragmentInputs.vUV*vec2f(textureSize)),u32(uniforms.lod));if (uniforms.gamma==0) {fragmentOutputs.color=vec4f(pow(fragmentOutputs.color.rgb,vec3f(GammaEncodePowerApprox)),fragmentOutputs.color.a);}}\n";
    WI.d.ShadersStoreWGSL[QI] || (WI.d.ShadersStoreWGSL[QI] = TI);
    const eI = {
      name: QI,
      shader: TI
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);