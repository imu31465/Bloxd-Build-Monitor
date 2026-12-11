export const id = 378;
export const ids = [378];
export const modules = {
  64943: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      lodPixelShaderWGSL: () => Bx
    });
    var Kx = Hx(41401);
    const rx = "lodPixelShader",
      vx = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_2d<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler);fragmentOutputs.color=textureLoad(textureSampler,vec2u(fragmentInputs.vUV*vec2f(textureSize)),u32(uniforms.lod));if (uniforms.gamma==0) {fragmentOutputs.color=vec4f(pow(fragmentOutputs.color.rgb,vec3f(GammaEncodePowerApprox)),fragmentOutputs.color.a);}}\n";
    Kx.d.ShadersStoreWGSL[rx] || (Kx.d.ShadersStoreWGSL[rx] = vx);
    const Bx = {
      name: rx,
      shader: vx
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);