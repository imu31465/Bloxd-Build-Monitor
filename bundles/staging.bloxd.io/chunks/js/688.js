export const id = 688;
export const ids = [688];
export const modules = {
  64958: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      lodPixelShaderWGSL: () => AX
    });
    var fX = CX(41826);
    const aX = "lodPixelShader",
      nX = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_2d<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler);fragmentOutputs.color=textureLoad(textureSampler,vec2u(fragmentInputs.vUV*vec2f(textureSize)),u32(uniforms.lod));if (uniforms.gamma==0) {fragmentOutputs.color=vec4f(pow(fragmentOutputs.color.rgb,vec3f(GammaEncodePowerApprox)),fragmentOutputs.color.a);}}\n";
    fX.d.ShadersStoreWGSL[aX] || (fX.d.ShadersStoreWGSL[aX] = nX);
    const AX = {
      name: aX,
      shader: nX
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);