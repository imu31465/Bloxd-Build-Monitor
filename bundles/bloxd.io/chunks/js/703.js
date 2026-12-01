export const id = 703;
export const ids = [703];
export const modules = {
  66184: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      lodPixelShaderWGSL: () => Ne
    });
    var Be = Pe(42872);
    const fe = "lodPixelShader",
      Ee = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_2d<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler);fragmentOutputs.color=textureLoad(textureSampler,vec2u(fragmentInputs.vUV*vec2f(textureSize)),u32(uniforms.lod));if (uniforms.gamma==0) {fragmentOutputs.color=vec4f(pow(fragmentOutputs.color.rgb,vec3f(GammaEncodePowerApprox)),fragmentOutputs.color.a);}}\n";
    Be.d.ShadersStoreWGSL[fe] || (Be.d.ShadersStoreWGSL[fe] = Ee);
    const Ne = {
      name: fe,
      shader: Ee
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);