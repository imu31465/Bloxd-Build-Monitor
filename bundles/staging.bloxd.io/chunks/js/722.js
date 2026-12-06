export const id = 722;
export const ids = [722];
export const modules = {
  67343: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      lodPixelShaderWGSL: () => Ps
    });
    var ks = ts(43442);
    const os = "lodPixelShader",
      Es = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_2d<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler);fragmentOutputs.color=textureLoad(textureSampler,vec2u(fragmentInputs.vUV*vec2f(textureSize)),u32(uniforms.lod));if (uniforms.gamma==0) {fragmentOutputs.color=vec4f(pow(fragmentOutputs.color.rgb,vec3f(GammaEncodePowerApprox)),fragmentOutputs.color.a);}}\n";
    ks.e.ShadersStoreWGSL[os] || (ks.e.ShadersStoreWGSL[os] = Es);
    const Ps = {
      name: os,
      shader: Es
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);