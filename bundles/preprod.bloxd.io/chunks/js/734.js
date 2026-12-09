export const id = 734;
export const ids = [734];
export const modules = {
  68602: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      lod3DPixelShaderWGSL: () => bt
    });
    var Lt = ht(44701);
    const Rt = "lod3DPixelShader",
      At = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_3d<f32>;uniform lod: f32;uniform slice: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler,0);let textureCoordinates=vec3i(vec2i(fragmentInputs.vUV*vec2f(textureSize.xy)),i32(uniforms.slice));fragmentOutputs.color=textureLoad(textureSampler,textureCoordinates,i32(uniforms.lod));if (uniforms.gamma==0) {fragmentOutputs.color=vec4f(pow(fragmentOutputs.color.rgb,vec3f(GammaEncodePowerApprox)),fragmentOutputs.color.a);}}\n";
    Lt.d.ShadersStoreWGSL[Rt] || (Lt.d.ShadersStoreWGSL[Rt] = At);
    const bt = {
      name: Rt,
      shader: At
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);