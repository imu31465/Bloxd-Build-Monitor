export const id = 726;
export const ids = [726];
export const modules = {
  68374: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      postprocessVertexShaderWGSL: () => SP
    });
    var AP = RP(44399);
    const fP = "postprocessVertexShader",
      sP = "attribute position: vec2<f32>;uniform scale: vec2<f32>;varying vUV: vec2<f32>;const madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vUV=(vertexInputs.position*madd+madd)*uniforms.scale;vertexOutputs.position=vec4(vertexInputs.position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    AP.c.ShadersStoreWGSL[fP] || (AP.c.ShadersStoreWGSL[fP] = sP);
    const SP = {
      name: fP,
      shader: sP
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);