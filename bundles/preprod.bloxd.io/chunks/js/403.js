export const id = 403;
export const ids = [403];
export const modules = {
  67211: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      lod3DPixelShaderWGSL: () => wk
    });
    var Xk = Ck(44045);
    const Sk = "lod3DPixelShader",
      Tk = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_3d<f32>;uniform lod: f32;uniform slice: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler,0);let textureCoordinates=vec3i(vec2i(fragmentInputs.vUV*vec2f(textureSize.xy)),i32(uniforms.slice));fragmentOutputs.color=textureLoad(textureSampler,textureCoordinates,i32(uniforms.lod));if (uniforms.gamma==0) {fragmentOutputs.color=vec4f(pow(fragmentOutputs.color.rgb,vec3f(GammaEncodePowerApprox)),fragmentOutputs.color.a);}}\n";
    Xk.b.ShadersStoreWGSL[Sk] || (Xk.b.ShadersStoreWGSL[Sk] = Tk);
    const wk = {
      name: Sk,
      shader: Tk
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);