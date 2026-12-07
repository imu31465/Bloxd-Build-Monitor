export const id = 728;
export const ids = [728];
export const modules = {
  68224: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      lod3DPixelShaderWGSL: () => Sb
    });
    var Yb = Qb(44028);
    const Vb = "lod3DPixelShader",
      Hb = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_3d<f32>;uniform lod: f32;uniform slice: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler,0);let textureCoordinates=vec3i(vec2i(fragmentInputs.vUV*vec2f(textureSize.xy)),i32(uniforms.slice));fragmentOutputs.color=textureLoad(textureSampler,textureCoordinates,i32(uniforms.lod));if (uniforms.gamma==0) {fragmentOutputs.color=vec4f(pow(fragmentOutputs.color.rgb,vec3f(GammaEncodePowerApprox)),fragmentOutputs.color.a);}}\n";
    Yb.e.ShadersStoreWGSL[Vb] || (Yb.e.ShadersStoreWGSL[Vb] = Hb);
    const Sb = {
      name: Vb,
      shader: Hb
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);