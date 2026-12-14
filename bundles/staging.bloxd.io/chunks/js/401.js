export const id = 401;
export const ids = [401];
export const modules = {
  66425: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      lodPixelShaderWGSL: () => qY
    });
    var lY = bY(42448);
    const HY = "lodPixelShader",
      vY = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_2d<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler);fragmentOutputs.color=textureLoad(textureSampler,vec2u(fragmentInputs.vUV*vec2f(textureSize)),u32(uniforms.lod));if (uniforms.gamma==0) {fragmentOutputs.color=vec4f(pow(fragmentOutputs.color.rgb,vec3f(GammaEncodePowerApprox)),fragmentOutputs.color.a);}}\n";
    lY.c.ShadersStoreWGSL[HY] || (lY.c.ShadersStoreWGSL[HY] = vY);
    const qY = {
      name: HY,
      shader: vY
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);