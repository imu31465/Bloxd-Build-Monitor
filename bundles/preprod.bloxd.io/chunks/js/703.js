export const id = 703;
export const ids = [703];
export const modules = {
  66037: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      lod3DPixelShaderWGSL: () => IV
    });
    var tV = PV(43189);
    const pV = "lod3DPixelShader",
      fV = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_3d<f32>;uniform lod: f32;uniform slice: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler,0);let textureCoordinates=vec3i(vec2i(fragmentInputs.vUV*vec2f(textureSize.xy)),i32(uniforms.slice));fragmentOutputs.color=textureLoad(textureSampler,textureCoordinates,i32(uniforms.lod));if (uniforms.gamma==0) {fragmentOutputs.color=vec4f(pow(fragmentOutputs.color.rgb,vec3f(GammaEncodePowerApprox)),fragmentOutputs.color.a);}}\n";
    tV.d.ShadersStoreWGSL[pV] || (tV.d.ShadersStoreWGSL[pV] = fV);
    const IV = {
      name: pV,
      shader: fV
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);