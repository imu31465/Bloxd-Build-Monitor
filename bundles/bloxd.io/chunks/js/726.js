export const id = 726;
export const ids = [726];
export const modules = {
  68322: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      postprocessVertexShaderWGSL: () => Re
    });
    var le = je(44284);
    const Me = "postprocessVertexShader",
      ae = "attribute position: vec2<f32>;uniform scale: vec2<f32>;varying vUV: vec2<f32>;const madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vUV=(vertexInputs.position*madd+madd)*uniforms.scale;vertexOutputs.position=vec4(vertexInputs.position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    le.d.ShadersStoreWGSL[Me] || (le.d.ShadersStoreWGSL[Me] = ae);
    const Re = {
      name: Me,
      shader: ae
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);