export const id = 691;
export const ids = [691];
export const modules = {
  65232: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      lod3DPixelShaderWGSL: () => AC
    });
    var oC = lC(42376);
    const aC = "lod3DPixelShader",
      PC = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_3d<f32>;uniform lod: f32;uniform slice: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler,0);let textureCoordinates=vec3i(vec2i(fragmentInputs.vUV*vec2f(textureSize.xy)),i32(uniforms.slice));fragmentOutputs.color=textureLoad(textureSampler,textureCoordinates,i32(uniforms.lod));if (uniforms.gamma==0) {fragmentOutputs.color=vec4f(pow(fragmentOutputs.color.rgb,vec3f(GammaEncodePowerApprox)),fragmentOutputs.color.a);}}\n";
    oC.d.ShadersStoreWGSL[aC] || (oC.d.ShadersStoreWGSL[aC] = PC);
    const AC = {
      name: aC,
      shader: PC
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);