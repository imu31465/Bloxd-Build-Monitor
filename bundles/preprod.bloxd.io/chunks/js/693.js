export const id = 693;
export const ids = [693];
export const modules = {
  65243: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      lodPixelShaderWGSL: () => AC
    });
    var oC = lC(42376);
    const aC = "lodPixelShader",
      PC = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_2d<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler);fragmentOutputs.color=textureLoad(textureSampler,vec2u(fragmentInputs.vUV*vec2f(textureSize)),u32(uniforms.lod));if (uniforms.gamma==0) {fragmentOutputs.color=vec4f(pow(fragmentOutputs.color.rgb,vec3f(GammaEncodePowerApprox)),fragmentOutputs.color.a);}}\n";
    oC.d.ShadersStoreWGSL[aC] || (oC.d.ShadersStoreWGSL[aC] = PC);
    const AC = {
      name: aC,
      shader: PC
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);