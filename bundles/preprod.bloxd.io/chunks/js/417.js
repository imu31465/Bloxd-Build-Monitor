export const id = 417;
export const ids = [417];
export const modules = {
  67252: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      lodPixelShaderWGSL: () => IO
    });
    var TO = MO(43051);
    const SO = "lodPixelShader",
      HO = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_2d<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler);fragmentOutputs.color=textureLoad(textureSampler,vec2u(fragmentInputs.vUV*vec2f(textureSize)),u32(uniforms.lod));if (uniforms.gamma==0) {fragmentOutputs.color=vec4f(pow(fragmentOutputs.color.rgb,vec3f(GammaEncodePowerApprox)),fragmentOutputs.color.a);}}\n";
    TO.e.ShadersStoreWGSL[SO] || (TO.e.ShadersStoreWGSL[SO] = HO);
    const IO = {
      name: SO,
      shader: HO
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);