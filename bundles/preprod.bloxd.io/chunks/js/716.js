export const id = 716;
export const ids = [716];
export const modules = {
  67192: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      postprocessVertexShaderWGSL: () => uF
    });
    var KF = IF(43316);
    const sF = "postprocessVertexShader",
      AF = "attribute position: vec2<f32>;uniform scale: vec2<f32>;varying vUV: vec2<f32>;const madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vUV=(vertexInputs.position*madd+madd)*uniforms.scale;vertexOutputs.position=vec4(vertexInputs.position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    KF.e.ShadersStoreWGSL[sF] || (KF.e.ShadersStoreWGSL[sF] = AF);
    const uF = {
      name: sF,
      shader: AF
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);