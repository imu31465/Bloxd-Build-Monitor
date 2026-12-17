export const id = 415;
export const ids = [415];
export const modules = {
  67238: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      lod3DPixelShaderWGSL: () => IO
    });
    var TO = MO(43051);
    const SO = "lod3DPixelShader",
      HO = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_3d<f32>;uniform lod: f32;uniform slice: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler,0);let textureCoordinates=vec3i(vec2i(fragmentInputs.vUV*vec2f(textureSize.xy)),i32(uniforms.slice));fragmentOutputs.color=textureLoad(textureSampler,textureCoordinates,i32(uniforms.lod));if (uniforms.gamma==0) {fragmentOutputs.color=vec4f(pow(fragmentOutputs.color.rgb,vec3f(GammaEncodePowerApprox)),fragmentOutputs.color.a);}}\n";
    TO.e.ShadersStoreWGSL[SO] || (TO.e.ShadersStoreWGSL[SO] = HO);
    const IO = {
      name: SO,
      shader: HO
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);