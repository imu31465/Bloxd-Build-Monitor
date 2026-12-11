export const id = 376;
export const ids = [376];
export const modules = {
  64930: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      lod3DPixelShaderWGSL: () => Bx
    });
    var Kx = Hx(41401);
    const rx = "lod3DPixelShader",
      vx = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_3d<f32>;uniform lod: f32;uniform slice: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler,0);let textureCoordinates=vec3i(vec2i(fragmentInputs.vUV*vec2f(textureSize.xy)),i32(uniforms.slice));fragmentOutputs.color=textureLoad(textureSampler,textureCoordinates,i32(uniforms.lod));if (uniforms.gamma==0) {fragmentOutputs.color=vec4f(pow(fragmentOutputs.color.rgb,vec3f(GammaEncodePowerApprox)),fragmentOutputs.color.a);}}\n";
    Kx.d.ShadersStoreWGSL[rx] || (Kx.d.ShadersStoreWGSL[rx] = vx);
    const Bx = {
      name: rx,
      shader: vx
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);