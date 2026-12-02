export const id = 705;
export const ids = [705];
export const modules = {
  66047: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      lodPixelShaderWGSL: () => IV
    });
    var tV = PV(43189);
    const pV = "lodPixelShader",
      fV = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_2d<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler);fragmentOutputs.color=textureLoad(textureSampler,vec2u(fragmentInputs.vUV*vec2f(textureSize)),u32(uniforms.lod));if (uniforms.gamma==0) {fragmentOutputs.color=vec4f(pow(fragmentOutputs.color.rgb,vec3f(GammaEncodePowerApprox)),fragmentOutputs.color.a);}}\n";
    tV.d.ShadersStoreWGSL[pV] || (tV.d.ShadersStoreWGSL[pV] = fV);
    const IV = {
      name: pV,
      shader: fV
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);