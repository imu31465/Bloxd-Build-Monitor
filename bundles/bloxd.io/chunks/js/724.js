export const id = 724;
export const ids = [724];
export const modules = {
  68189: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      postprocessVertexShaderWGSL: () => Sb
    });
    var Yb = Qb(44028);
    const Vb = "postprocessVertexShader",
      Hb = "attribute position: vec2<f32>;uniform scale: vec2<f32>;varying vUV: vec2<f32>;const madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vUV=(vertexInputs.position*madd+madd)*uniforms.scale;vertexOutputs.position=vec4(vertexInputs.position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    Yb.e.ShadersStoreWGSL[Vb] || (Yb.e.ShadersStoreWGSL[Vb] = Hb);
    const Sb = {
      name: Vb,
      shader: Hb
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);