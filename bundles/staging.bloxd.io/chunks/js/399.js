export const id = 399;
export const ids = [399];
export const modules = {
  66110: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      lod3DPixelShaderWGSL: () => Op
    });
    var Zp = gp(42170);
    const Tp = "lod3DPixelShader",
      zp = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_3d<f32>;uniform lod: f32;uniform slice: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler,0);let textureCoordinates=vec3i(vec2i(fragmentInputs.vUV*vec2f(textureSize.xy)),i32(uniforms.slice));fragmentOutputs.color=textureLoad(textureSampler,textureCoordinates,i32(uniforms.lod));if (uniforms.gamma==0) {fragmentOutputs.color=vec4f(pow(fragmentOutputs.color.rgb,vec3f(GammaEncodePowerApprox)),fragmentOutputs.color.a);}}\n";
    Zp.d.ShadersStoreWGSL[Tp] || (Zp.d.ShadersStoreWGSL[Tp] = zp);
    const Op = {
      name: Tp,
      shader: zp
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);