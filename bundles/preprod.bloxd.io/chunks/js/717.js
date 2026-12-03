export const id = 717;
export const ids = [717];
export const modules = {
  67232: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      postprocessVertexShaderWGSL: () => eI
    });
    var WI = sI(43483);
    const QI = "postprocessVertexShader",
      TI = "attribute position: vec2<f32>;uniform scale: vec2<f32>;varying vUV: vec2<f32>;const madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vUV=(vertexInputs.position*madd+madd)*uniforms.scale;vertexOutputs.position=vec4(vertexInputs.position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    WI.d.ShadersStoreWGSL[QI] || (WI.d.ShadersStoreWGSL[QI] = TI);
    const eI = {
      name: QI,
      shader: TI
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);