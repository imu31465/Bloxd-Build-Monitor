export const id = 401;
export const ids = [401];
export const modules = {
  65966: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      lodPixelShaderWGSL: () => nO
    });
    var kO = EO(42085);
    const LO = "lodPixelShader",
      zO = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_2d<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler);fragmentOutputs.color=textureLoad(textureSampler,vec2u(fragmentInputs.vUV*vec2f(textureSize)),u32(uniforms.lod));if (uniforms.gamma==0) {fragmentOutputs.color=vec4f(pow(fragmentOutputs.color.rgb,vec3f(GammaEncodePowerApprox)),fragmentOutputs.color.a);}}\n";
    kO.e.ShadersStoreWGSL[LO] || (kO.e.ShadersStoreWGSL[LO] = zO);
    const nO = {
      name: LO,
      shader: zO
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);