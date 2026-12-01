export const id = 697;
export const ids = [697];
export const modules = {
  65627: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      postprocessVertexShaderWGSL: () => Cr
    });
    var pr = tr(42634);
    const sr = "postprocessVertexShader",
      Kr = "attribute position: vec2<f32>;uniform scale: vec2<f32>;varying vUV: vec2<f32>;const madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vUV=(vertexInputs.position*madd+madd)*uniforms.scale;vertexOutputs.position=vec4(vertexInputs.position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    pr.b.ShadersStoreWGSL[sr] || (pr.b.ShadersStoreWGSL[sr] = Kr);
    const Cr = {
      name: sr,
      shader: Kr
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);