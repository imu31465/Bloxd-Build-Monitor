export const id = 413;
export const ids = [413];
export const modules = {
  67550: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      postprocessVertexShaderWGSL: () => EI
    });
    var pI = iI(43466);
    const rI = "postprocessVertexShader",
      mI = "attribute position: vec2<f32>;uniform scale: vec2<f32>;varying vUV: vec2<f32>;const madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vUV=(vertexInputs.position*madd+madd)*uniforms.scale;vertexOutputs.position=vec4(vertexInputs.position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    pI.b.ShadersStoreWGSL[rI] || (pI.b.ShadersStoreWGSL[rI] = mI);
    const EI = {
      name: rI,
      shader: mI
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);