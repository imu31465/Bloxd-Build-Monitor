export const id = 691;
export const ids = [691];
export const modules = {
  65643: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      lod3DPixelShaderWGSL: () => cx
    });
    var rx = Ox(42569);
    const Kx = "lod3DPixelShader",
      hx = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_3d<f32>;uniform lod: f32;uniform slice: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler,0);let textureCoordinates=vec3i(vec2i(fragmentInputs.vUV*vec2f(textureSize.xy)),i32(uniforms.slice));fragmentOutputs.color=textureLoad(textureSampler,textureCoordinates,i32(uniforms.lod));if (uniforms.gamma==0) {fragmentOutputs.color=vec4f(pow(fragmentOutputs.color.rgb,vec3f(GammaEncodePowerApprox)),fragmentOutputs.color.a);}}\n";
    rx.d.ShadersStoreWGSL[Kx] || (rx.d.ShadersStoreWGSL[Kx] = hx);
    const cx = {
      name: Kx,
      shader: hx
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);