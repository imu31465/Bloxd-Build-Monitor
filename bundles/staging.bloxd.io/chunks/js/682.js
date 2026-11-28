export const id = 682;
export const ids = [682];
export const modules = {
  64793: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      postprocessVertexShaderWGSL: () => Wt
    });
    var dt = bt(41674);
    const qt = "postprocessVertexShader",
      Kt = "attribute position: vec2<f32>;uniform scale: vec2<f32>;varying vUV: vec2<f32>;const madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vUV=(vertexInputs.position*madd+madd)*uniforms.scale;vertexOutputs.position=vec4(vertexInputs.position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    dt.b.ShadersStoreWGSL[qt] || (dt.b.ShadersStoreWGSL[qt] = Kt);
    const Wt = {
      name: qt,
      shader: Kt
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);