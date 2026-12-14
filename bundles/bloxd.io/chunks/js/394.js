export const id = 394;
export const ids = [394];
export const modules = {
  66371: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      postprocessVertexShaderWGSL: () => qY
    });
    var lY = bY(42448);
    const HY = "postprocessVertexShader",
      vY = "attribute position: vec2<f32>;uniform scale: vec2<f32>;varying vUV: vec2<f32>;const madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vUV=(vertexInputs.position*madd+madd)*uniforms.scale;vertexOutputs.position=vec4(vertexInputs.position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    lY.c.ShadersStoreWGSL[HY] || (lY.c.ShadersStoreWGSL[HY] = vY);
    const qY = {
      name: HY,
      shader: vY
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);