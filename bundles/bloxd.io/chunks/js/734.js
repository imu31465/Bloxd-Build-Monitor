export const id = 734;
export const ids = [734];
export const modules = {
  68407: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      lod3DPixelShaderWGSL: () => Es
    });
    var us = Gs(44377);
    const ns = "lod3DPixelShader",
      cs = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_3d<f32>;uniform lod: f32;uniform slice: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler,0);let textureCoordinates=vec3i(vec2i(fragmentInputs.vUV*vec2f(textureSize.xy)),i32(uniforms.slice));fragmentOutputs.color=textureLoad(textureSampler,textureCoordinates,i32(uniforms.lod));if (uniforms.gamma==0) {fragmentOutputs.color=vec4f(pow(fragmentOutputs.color.rgb,vec3f(GammaEncodePowerApprox)),fragmentOutputs.color.a);}}\n";
    us.e.ShadersStoreWGSL[ns] || (us.e.ShadersStoreWGSL[ns] = cs);
    const Es = {
      name: ns,
      shader: cs
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);